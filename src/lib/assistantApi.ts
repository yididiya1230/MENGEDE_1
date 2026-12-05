/* ------------------------------------------------------------------ */
/*  Typed helpers for the free Mengede assistant                       */
/*  All routes work without an API key. When the network is down,      */
/*  the app falls back to short, translated safety guidance.           */
/* ------------------------------------------------------------------ */

import {
  AGENCY_PROMPT,
  asLang,
  buildChatMessages,
  dramaPrompt,
  extractJsonObject,
  langName,
  toPlainText,
  type AssistantLang,
} from "./aiPrompts";
import {
  completeWithFallback,
  pollinationsComplete,
  sameOriginPost,
} from "./freeAi";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ChatResponse {
  reply: string;
  offline?: boolean;
}

export interface DramaResponse {
  transcript: string;
  offline?: boolean;
}

export type RiskLevel = "LOW" | "MEDIUM" | "HIGH" | "UNKNOWN";

export interface AgencyAnalysis {
  riskLevel: RiskLevel;
  summary: string;
  redFlags: string[];
  safeSteps: string[];
  questionsToAsk: string[];
  offline?: boolean;
}

export interface AgencyInput {
  name: string;
  country: string;
  jobType: string;
  fees: string;
  promises: string;
}

/* ------------------------------------------------------------------ */
/*  Chat                                                               */
/* ------------------------------------------------------------------ */

export async function chat(
  messages: ChatMessage[],
  lang: string,
): Promise<ChatResponse> {
  const language = asLang(lang);
  const lastMessage = messages[messages.length - 1]?.content?.trim() ?? "";
  if (!lastMessage) return { reply: offlineReply(language), offline: true };

  const history = messages.slice(0, -1).map((message) => ({
    role: message.role,
    content: message.content,
  }));

  try {
    const { text } = await completeWithFallback(
      "/api/assistant/chat",
      { message: lastMessage, history, lang: language },
      buildChatMessages(lastMessage, history, language),
    );
    return { reply: text };
  } catch {
    return { reply: offlineReply(language), offline: true };
  }
}

/* ------------------------------------------------------------------ */
/*  Radio drama (text only; the browser reads it aloud)                */
/* ------------------------------------------------------------------ */

export async function drama(
  topic: string,
  lang: string,
): Promise<DramaResponse> {
  const language = asLang(lang);
  const safeTopic = ["agency", "passport", "help"].includes(topic)
    ? topic
    : "agency";

  const proxy = await sameOriginPost<{ transcript?: unknown }>(
    "/api/assistant/drama",
    { topic: safeTopic, lang: language },
  );
  if (proxy && typeof proxy.transcript === "string" && proxy.transcript.trim()) {
    return { transcript: toPlainText(proxy.transcript) };
  }

  try {
    const text = await pollinationsComplete(
      [
        {
          role: "system",
          content:
            "You are a careful, hopeful radio-drama writer for a safety education app. Use plain text only.",
        },
        { role: "user", content: dramaPrompt(safeTopic, language) },
      ],
      { temperature: 0.6, maxTokens: 500 },
    );
    return { transcript: text };
  } catch {
    return { transcript: offlineDrama(language), offline: true };
  }
}

/* ------------------------------------------------------------------ */
/*  Offer pattern check                                                */
/* ------------------------------------------------------------------ */

export async function analyzeAgency(
  input: AgencyInput,
  lang: string,
): Promise<AgencyAnalysis> {
  const language = asLang(lang);
  const offer = [
    "Agency name: " + (input.name || "not given"),
    "Destination country: " + (input.country || "not given"),
    "Job type: " + (input.jobType || "not given"),
    "Fees requested from the worker: " + (input.fees || "not given"),
    "Promises and offer details: " + (input.promises || "not given"),
  ].join("\n");

  const proxy = await sameOriginPost<Record<string, unknown>>(
    "/api/agency/analyze",
    { ...input, lang: language },
  );
  const fromProxy = normalizeAnalysis(proxy);
  if (fromProxy) return fromProxy;

  try {
    const text = await pollinationsComplete(
      [
        {
          role: "system",
          content: `${AGENCY_PROMPT} Requested language: ${langName(language)}.`,
        },
        {
          role: "user",
          content: `A woman in Ethiopia was given this offer. Check it for warning patterns.\n${offer}`,
        },
      ],
      { json: true, temperature: 0.25, maxTokens: 800 },
    );
    const parsed = normalizeAnalysis(extractJsonObject(text));
    if (parsed) return parsed;
  } catch {
    /* fall through to the local checklist */
  }

  return offlineAnalysis(input, language);
}

const RISK_LEVELS: RiskLevel[] = ["LOW", "MEDIUM", "HIGH", "UNKNOWN"];

function normalizeAnalysis(raw: unknown): AgencyAnalysis | null {
  if (!raw || typeof raw !== "object") return null;
  const value = raw as Record<string, unknown>;
  const summary = typeof value.summary === "string" ? toPlainText(value.summary) : "";
  if (!summary) return null;

  const riskLevel = RISK_LEVELS.includes(value.riskLevel as RiskLevel)
    ? (value.riskLevel as RiskLevel)
    : "UNKNOWN";

  return {
    riskLevel,
    summary,
    redFlags: cleanList(value.redFlags),
    safeSteps: cleanList(value.safeSteps),
    questionsToAsk: cleanList(value.questionsToAsk),
  };
}

function cleanList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => toPlainText(item))
    .filter(Boolean)
    .slice(0, 5);
}

/* ------------------------------------------------------------------ */
/*  Offline guidance                                                   */
/* ------------------------------------------------------------------ */

const OFFLINE_CHAT: Record<AssistantLang, string> = {
  en: [
    "I cannot reach the free AI service right now, so here is an offline safety guide.",
    "• Do not pay a fee or hand over your passport before you have a written contract you can read and keep.",
    "• Ask for the agency licence details and check them with the nearest government labour office.",
    "• Tell a trusted person where you are going and keep your own copies of every document.",
    "If you are in immediate danger, contact local emergency services or go to the nearest police station or hospital. Please do not type names, ID numbers, addresses, or other personal details into this chat.",
  ].join("\n"),
  am: [
    "አሁን ነፃው የ AI አገልግሎት ላይ መድረስ አልቻልኩም፤ ስለዚህ ይህ ከመስመር ውጭ የደህንነት መመሪያ ነው።",
    "• የሚያነቡትና የሚያስቀምጡት የጽሑፍ ውል ከመኖሩ በፊት ክፍያ አይክፈሉ፤ ፓስፖርትዎንም አይስጡ።",
    "• የኤጀንሲውን የፍቃድ መረጃ ጠይቀው በአቅራቢያዎ በሚገኝ የመንግስት የሠራተኛ ቢሮ ያረጋግጡ።",
    "• የሚሄዱበትን ቦታ ለሚታመን ሰው ይንገሩ፤ የሁሉንም ሰነዶች ቅጂ ለራስዎ ያስቀምጡ።",
    "ወዲያውኑ አደጋ ላይ ካሉ፣ የአካባቢውን የአደጋ ጊዜ አገልግሎት ያግኙ ወይም ወደ ቅርብ ፖሊስ ጣቢያ ወይም ሆስፒታል ይሂዱ። እባክዎ በዚህ ውይይት ውስጥ ስሞችን፣ የመታወቂያ ቁጥሮችን፣ አድራሻዎችን ወይም ሌላ የግል መረጃ አይጻፉ።",
  ].join("\n"),
  om: [
    "Amma tajaajila AI bilisaatti bira gahuu hin dandeenye; kanaaf qajeelfama nageenyaa toora alaa kun.",
    "• Waliigaltee barreeffamaa dubbisuu fi qabachuu dandeessu osoo hin qabaatin kaffaltii hin kaffalin, paaspoortii kees hin kennin.",
    "• Odeeffannoo hayyama ejensii gaafadhu; waajjira hojjetaa mootummaa dhihoo jiruun mirkaneessi.",
    "• Bakka deemtu nama amanamaa tokkootti himi; koppii sanada hunda ofii keetiif qabadhu.",
    "Yoo balaa hatattamaa keessa jirtu, tajaajila hatattamaa naannoo keessanii qunnamaa ykn gara buufata poolisii ykn hospitaala dhihoo deemaa. Maaloo maqaa, lakkoofsa eenyummaa, teessoo ykn odeeffannoo dhuunfaa biraa asitti hin barreessin.",
  ].join("\n"),
  ti: [
    "I cannot reach the free AI service right now, so here is an offline safety guide.",
    "• Do not pay a fee or hand over your passport before you have a written contract you can read and keep.",
    "• Ask for the agency licence details and check them with the nearest government labour office.",
    "• Tell a trusted person where you are going and keep your own copies of every document.",
    "If you are in immediate danger, contact local emergency services or go to the nearest police station or hospital.",
  ].join("\n"),
};

export function offlineReply(lang: AssistantLang): string {
  return OFFLINE_CHAT[lang] ?? OFFLINE_CHAT.en;
}

const OFFLINE_DRAMA: Record<AssistantLang, string> = {
  en: [
    "Narrator: Selam receives a job offer from an agency she has never visited.",
    "Selam: The agent says I must pay 20,000 birr today or lose the job.",
    "Aster: Before you pay, ask for the licence number and a contract you can read.",
    "Selam: He says the contract will come after I arrive.",
    "Aster: That is a warning sign. A real offer does not hide its terms.",
    "Narrator: Selam writes down every promise and asks a labour office to check the agency.",
    "Narrator: She keeps her passport and tells her sister where she is going.",
    "Narrator: One practical step: never pay for a job before you have a written contract you can keep.",
  ].join("\n"),
  am: [
    "አተራሪ፦ ሰላም ከዚህ በፊት ስትተዋወቀው ከማታውቀው ኤጀንሲ የሥራ ዕድል ተቀበለች።",
    "ሰላም፦ ወኪሉ ዛሬ 20,000 ብር ካልከፈልኩ ሥራውን እንደምጣ ይናገራል።",
    "አስቴር፦ ከመክፈልሽ በፊት የፍቃድ ቁጥሩንና ማንበብ የምትችይውን ውል ጠይቂ።",
    "ሰላም፦ ውሉ እኔ ከደረስኩ በኋላ ይመጣል ይላል።",
    "አስቴር፦ ያ የማስጠንቀቂያ ምልክት ነው። እውነተኛ ዕድል ቃሉን አይደብቅም።",
    "አተራሪ፦ ሰላም የተገባውን ሁሉ ጽፋ የሠራተኛ ቢሮ ኤጀንሲውን እንዲያረጋግጥ ጠየቀች።",
    "አተራሪ፦ ፓስፖርቷን ራሷ ይዛ ለእህቷም የምትሄድበትን ቦታ ነገረች።",
    "አተራሪ፦ አንድ ተጨባጭ እርምጃ፦ ማስቀመጥ የምትችይው የጽሑፍ ውል ከመኖሩ በፊት ለሥራ አትክፈይ።",
  ].join("\n"),
  om: [
    "Narrator: Selam ergaa hojii ejensii duraan hin beekne irraa argatte.",
    "Selam: Bakichi akka jedhu, har'a 20,000 qarshii yoo kaffalle malee hojii kana hin argadhu.",
    "Aster: Osoo hin kaffalin dura lakkoofsa hayyamaa fi waliigaltee dubbisuu dandeessu gaafadhu.",
    "Selam: Waliigalteen erga an geeffame booda dhufa jedha.",
    "Aster: Kun mallattoo akeekkachiisaa ti. Carraan dhugaan haala isaa hin dhoksu.",
    "Narrator: Selam waadaa hundumaa barreessitee waajjira hojjetaa ejensii akka mirkaneessu gaafatte.",
    "Narrator: Paaspoortii ofii ishee qabattee obboleettii isheetti bakka deemtu himte.",
    "Narrator: Tarkaanfii qabatamaa tokko: waliigaltee barreeffamaa qabachuu dandeessu osoo hin qabaatin hojii tokkoof hin kaffalin.",
  ].join("\n"),
  ti: [
    "Narrator: Selam receives a job offer from an agency she has never visited.",
    "Selam: The agent says I must pay 20,000 birr today or lose the job.",
    "Aster: Before you pay, ask for the licence number and a contract you can read.",
    "Selam: He says the contract will come after I arrive.",
    "Aster: That is a warning sign. A real offer does not hide its terms.",
    "Narrator: Selam writes down every promise and asks a labour office to check the agency.",
    "Narrator: She keeps her passport and tells her sister where she is going.",
    "Narrator: One practical step: never pay for a job before you have a written contract you can keep.",
  ].join("\n"),
};

function offlineDrama(lang: AssistantLang): string {
  return OFFLINE_DRAMA[lang] ?? OFFLINE_DRAMA.en;
}

function offlineAnalysis(input: AgencyInput, lang: AssistantLang): AgencyAnalysis {
  const text = [input.fees, input.promises].join(" ").toLowerCase();
  const flags: string[] = [];

  if (input.fees.trim() || /fee|fees|pay|payment|deposit|birr|money/.test(text)) {
    flags.push(
      lang === "am"
        ? "ከሥራው በፊት ከሠራተኛው ክፍያ እንዲከፈል ተጠይቋል።"
        : lang === "om"
          ? "Osoo hojii hin jalqabin dura hojjetaa irraa kaffaltiin gaafatameera."
          : "A fee is requested from the worker before the job starts.",
    );
  }
  if (/passport|document|keep|hold|confiscat/.test(text)) {
    flags.push(
      lang === "am"
        ? "ፓስፖርት ወይም ሰነድ እንደሚያዝ በውሉ ውስጥ ተጠቅሷል።"
        : lang === "om"
          ? "Paaspoortiin ykn sanadni qabamee akka turetii ibsameera."
          : "The offer mentions holding your passport or documents.",
    );
  }
  if (/no contract|later|after arrival|verbal|trust me/.test(text)) {
    flags.push(
      lang === "am"
        ? "ከመጓዝ በፊት የሚነበብ የጽሑፍ ውል አለመኖሩ ተጠቅሷል።"
        : lang === "om"
          ? "Waliigalteen barreeffamaan osoo hin imalin dura jiraachuu dhabuun ibsameera."
          : "There is no written contract you can read before travelling.",
    );
  }
  if (/tourist|visit visa|visit|umrah|on arrival/.test(text)) {
    flags.push(
      lang === "am"
        ? "በቱሪስት ወይም በጉብኝት ቪዛ ለመጓዝ ሊመከር ይችላል።"
        : lang === "om"
          ? "Viizaa daawwannaa ykn turistii fayyadamuun dhiyaachuu danda'a."
          : "The offer may use a tourist or visit visa instead of a work visa.",
    );
  }
  if (/secret|don't tell|do not tell|family|private/.test(text)) {
    flags.push(
      lang === "am"
        ? "ስለ ሥራው ለቤተሰብ ወይም ለሌሎች እንዳይነገር ምስጢራዊነት ተጠይቋል።"
        : lang === "om"
          ? "Waa'ee hojii maatii ykn namoota biraatti akka hin himne icciitiin gaafatameera."
          : "The offer asks for secrecy from family or other people.",
    );
  }
  if (/today|now|urgent|immediately|last chance|only/.test(text)) {
    flags.push(
      lang === "am"
        ? "ያለ ጊዜ ማስገደድ ወይም የመጨረሻ ዕድል የሚል ጫና አለ።"
        : lang === "om"
          ? "Ariifachiisuun ykn carraa dhumaa jechuun dirqama uumeera."
          : "There is pressure to decide immediately or lose a last chance.",
    );
  }

  if (flags.length === 0) {
    flags.push(
      lang === "am"
        ? "ከገጽታው የሚታወቅ ግልጽ የማስጠንቀቂያ ምልክት አልተገኘም፤ ይህ ማለት ግን ቅጥሩ ደህንነቱ የተጠበቀ ነው ማለት አይደለም።"
        : lang === "om"
          ? "Mallattoon akeekkachiisaa ifaan hin argamne; garuu kun carraan sun nagaa dha jechuu miti."
          : "No obvious warning pattern was found in what you typed. That does not mean the offer is safe.",
    );
  }

  return {
    riskLevel: "UNKNOWN",
    summary:
      lang === "am"
        ? "ይህ ከመስመር ውጭ የተሠራ የማረጋገጫ ዝርዝር ነው፤ የ AI ትንተና አይደለም። የቀረበው መረጃ ለይፋዊ ማረጋገጫ በቂ አይደለም።"
        : lang === "om"
          ? "Kun tarreeffama mirkaneessaa toora alaa ti, xiinxala AI miti. Odeeffannoon kenname mirkaneessa idileef gaha hin ta'u."
          : "This is an offline pattern checklist, not an AI analysis. The details you shared are not enough for an official check.",
    redFlags: flags.slice(0, 5),
    safeSteps:
      lang === "am"
        ? [
            "የኤጀንሲውን የፍቃድ ቁጥርና ማንነት በመንግስት የሠራተኛ ቢሮ ያረጋግጡ።",
            "በሚያነቡት ቋንቋ የጽሑፍ ውል ከመፈረምዎ በፊት ጠይቀው ቅጂ ያስቀምጡ።",
            "ፓስፖርትዎንና ሰነዶችዎን ራስዎ ይያዙ፤ ወደ ሌላ ሰው አይስጡ።",
            "የመጓዝ እቅድዎን ለሚታመን ሰው ያጋሩ።",
          ]
        : lang === "om"
          ? [
              "Lakkoofsa hayyamaa fi eenyummaa ejensii waajjira hojjetaa mootummaa keessatti mirkaneessi.",
              "Waliigaltee barreeffamaa afaan dubbisuu dandeessuun mallatteessuu kee dura gaafadhu; koppii qabadhu.",
              "Paaspoortii fi sanada kee ofii kee qabadhu; nama biraatti hin kennin.",
              "Karoora imalaa kee nama amanamaa tokkootti himi.",
            ]
          : [
              "Ask for the agency licence number and check it with a government labour office.",
              "Ask for a written contract in a language you read before you sign, and keep a copy.",
              "Keep your passport and documents yourself; do not give them to another person.",
              "Tell a trusted person about your travel plan.",
            ],
    questionsToAsk:
      lang === "am"
        ? [
            "የፍቃድ ቁጥርዎ ስንድ ነው?",
            "ውሉን ከመፈረሜ በፊት ወደ ቤት ይዤ ማንበብ እችላለሁ?",
            "በየትኛው ቪዛ ነው የምጓዘው?",
            "ምን ክፍያዎች አሉ፤ ማን ይከፍላል?",
          ]
        : lang === "om"
          ? [
              "Lakkoofsi hayyama keessan maalii?",
              "Osoo hin mallatteessin waliigaltee manaatti fudhadhee dubbisuu danda'aa?",
              "Viizaa kamtiin imala?",
              "Kaffaltiin maal jira, eenyu kaffala?",
            ]
          : [
              "What is your licence number?",
              "Can I take the contract home to read before I sign?",
              "Which visa will I travel on?",
              "What fees are charged, and who pays them?",
            ],
    offline: true,
  };
}
