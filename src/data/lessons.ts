import { Buildings, FileText, FirstAid, Lifebuoy, ShieldCheck, Warning } from "@phosphor-icons/react";
import type { Tri } from "../strings";

export type LessonIcon = React.ComponentType<{
  size?: number;
  weight?: "thin" | "light" | "regular" | "bold" | "fill" | "duotone";
  className?: string;
  "aria-hidden"?: boolean;
}>;

export type Lesson = {
  id: string;
  icon: LessonIcon;
  title: Tri;
  summary: Tri;
  explanation: Tri;
  keyPoints: Tri[];
  example: Tri;
  reminder: Tri;
  relatedIds: string[];
};

export const lessons: Lesson[] = [
  {
    id: "rights",
    icon: ShieldCheck,
    title: {
      en: "Your rights as a worker",
      am: "እንደ ሠራተኛ ያለዎት መብቶች",
      om: "Mirga kee akka hojjetaa",
    },
    summary: {
      en: "What any employer owes you, at home or abroad.",
      am: "በአገር ውስጥም በውጭም ቀጣሪ ሊሰጥዎ የሚገባው።",
      om: "Wanti qacarri idilee siif qabaachuu qabu, biyya keessattis ta'e alatti.",
    },
    explanation: {
      en: "Every worker has rights that exist before anything is signed: a written contract, the wage you agreed to, limits on working hours, rest days, and a safe place to work. In Ethiopia, overseas employment is arranged through agencies licensed by the Ministry of Labour and Skills, and a licensed agency must register your contract. Abroad, your protection depends on the destination country's labour law — but holding your passport, trapping you in debt and confining you are never lawful.",
      am: "ማንኛውም ሠራተኛ ከመፈረሙ በፊት የሚኖሩ መብቶች አሉት፦ የጽሑፍ ውል፣ የተስማሙበት ደመወዝ፣ የሥራ ሰዓት ገደብ፣ የእረፍት ቀናት እና ደህንነቱ የተጠበቀ የሥራ ቦታ። በኢትዮጵያ ወደ ውጭ ሥራ የሚዘዋወረው በሠራተኛና ክህሎት ሚኒስቴር ፈቃድ ባላቸው ኤጀንሲዎች ነው፤ ፈቃድ ያለው ኤጀንሲ ውሉን ማስመዝገብ አለበት። በውጭ ሀገር ጥበቃዎ በዚያ ሀገር የሠራተኛ ሕግ ላይ የተመሠረተ ነው — ነገር ግን ፓስፖርትዎን መያዝ፣ በዕዳ ማጥመድና መዝጋት በፍጹም ሕጋዊ አይደለም።",
      om: "Hojjetaan kamiyyuu mirga osoo homaa hin mallatteessin dura jiru qaba: waliigaltee barreeffamaa, mindaa waliigalame, daangaa sa'aatii hojii, guyyaa boqonnaa fi bakka hojii nagaa. Itoophiyaa keessatti hojii biyya alaa ejensiiwwan Ministeera Hojjetaa fi Dandeettii hayyama qaban keessitii qindeeffama; ejensiin hayyama qabu waliigaltee kee galmeessuu qaba. Biyya alaa keessatti eegumsaan kee seera hojjetaa biyya sanaa irratti hundaa'a — garuu paaspoortii kee qabachuu, liqii keessa si seensuu fi si cufuu gonkumaa seera qabeessa miti.",
    },
    keyPoints: [
      {
        en: "Get the offer in writing, in a language you can actually read.",
        am: "ቅርቦቱን በሚያነቡት ቋንቋ በጽሑፍ ይጠይቁ።",
        om: "Dhiyeessii barreeffamaan, afaan dubbisuu dandeessuun gaafadhu.",
      },
      {
        en: "Your passport and ID belong to you — nobody may keep them.",
        am: "ፓስፖርትዎና መታወቂያዎ የእርስዎ ናቸው — ማንም ሊያያዘው አይገባም።",
        om: "Paaspoortiin fi eenyummeessaan kee kan keeti — namni kamiyyuu qabachuu hin qabu.",
      },
      {
        en: "You may change your mind before you travel, even after signing.",
        am: "ከመጓዝዎ በፊት፣ ከመፈረም በኋላም እንኳ ሐሳብዎን መቀየር ይችላሉ።",
        om: "Osoo hin imalin dura, mallatteeffanii booda illee yaada kee jijjiiruu dandeessa.",
      },
      {
        en: "Ask which office registered the contract, and keep the receipt.",
        am: "ውሉ የተመዘገበው በየትኛው ቢሮ እንደሆነ ይጠይቁ፣ ደረሰኙንም ያስቀምጡ።",
        om: "Waliigalteen sun waajjira kamiittin galmeeffame gaafadhu, nagahee sanaas qabadhu.",
      },
    ],
    example: {
      en: "Hanna is offered housekeeping work abroad. Before signing she asks for the contract in Amharic and sees the salary is lower than the broker promised out loud. She asks for it to be corrected — and it is, before she signs.",
      am: "ሃና በውጭ ሀገር የቤት ሥራ ተቀርቦላታል። ከመፈረሟ በፊት ውሉን በአማርኛ ጠይቃ ደመወዙ ደላላው በአፍ ከገባው ያነሰ መሆኑን አየች። እንዲስተካከል ጠይቃለች — ከመፈረሟም በፊት ተስተካክሏል።",
      om: "Hannaadhaaf biyya alaa keessatti hojii manaa dhiyaateera. Osoo hin mallatteessin dura waliigaltee Amaariffaan gaafattee mindaan inni daldalaan afaaniin waadaa gale caalaa gadi aanaa ta'uu argite. Akka sirreeffamu gaafatte — osoo hin mallatteessin dura sirreeffame.",
    },
    reminder: {
      en: "If someone says the contract must be signed today or the job is gone, that pressure is the warning.",
      am: "አንድ ሰው ውሉ ዛሬ መፈረም አለበት አለበለዚያ ሥራው ይጠፋል ካለዎ፣ ያ ጫና ራሱ ማስጠንቀቂያ ነው።",
      om: "Namni tokko waliigalteen har'a mallatteeffamuu qaba yoo kanaa hojii sun bada jedhe, dirqamni sun mataan isaa akeekkachiisa.",
    },
    relatedIds: ["contracts", "agencies"],
  },
  {
    id: "agencies",
    icon: Buildings,
    title: {
      en: "Agencies and licences",
      am: "ኤጀንሲዎችና ፍቃዶች",
      om: "Ejensiiwwan fi hayyama",
    },
    summary: {
      en: "How to tell a licensed agency from a broker.",
      am: "ፈቃድ ያለውን ኤጀንሲ ከደላላ እንዴት መለየት እንደሚቻል።",
      om: "Ejensii hayyama qabu daldalaa irraa akkamitti adda baasna.",
    },
    explanation: {
      en: "A legitimate recruitment agency holds a licence, shows it when asked, has an office you can walk into, and gives a receipt for every payment. Brokers who work informally — at bus stations, on Telegram, through a relative of a friend — cannot be checked, cannot be held responsible, and often disappear once money changes hands.",
      am: "ትክክለኛ የሥራ ስምሪት ኤጀንሲ ፍቃድ አለው፣ ሲጠየቅ ያሳያል፣ ሊጎበኙት የሚችሉ ቢሮ አለው፣ ለሁሉም ክፍያ ደረሰኝ ይሰጣል። በአውቶቡስ ጣቢያ፣ በቴሌግራም ወይም በጓደኛ ዘመድ አማካኝነት የሚሠሩ ደላላዎች ሊመረመሩ አይችሉም፣ ተጠያቂም አይደሉም፣ ገንዘብ ከተከፈለም በኋላ ይጠፋሉ።",
      om: "Ejensiin qindeessaa hojii dhugaan hayyama qaba, yeroo gaafatamu agarsiisa, waajjira daawwachuu dandeessu qaba, kaffaltii hundaaf nagahee kenna. Daldaltoonni dirree irratti hojjetan — buufata konkolaataa, Telegraam, ykn firmaan hiriyaa — mirkanaa'uu hin danda'an, itti gaafatamummaa hin qaban, yeroo maallaqni kennames ni badaa.",
    },
    keyPoints: [
      {
        en: "Ask for the licence number and photograph it.",
        am: "የፍቃድ ቁጥሩን ጠይቀው ፎቶ ያንሱ።",
        om: "Lakkoofsa hayyamaa gaafadhuutii suuraa kaasi.",
      },
      {
        en: "Pay only against an official receipt — never cash in a car.",
        am: "ይክፈሉት ይፋዊ ደረሰኝ ሲኖር ብቻ ነው — በመኪና ውስጥ ጥሬ ገንዘብ አይስጡ።",
        om: "Nagahee seera qabeessa qofaaf kaffali — maallaqa harkaa konkolaataa keessatti hin kennin.",
      },
      {
        en: "A real agency lets you read the contract before you pay anything.",
        am: "እውነተኛ ኤጀንሲ ምንም ከመክፈልዎ በፊት ውሉን እንዲያነቡ ይፈቅዳል።",
        om: "Ejensiin dhugaan osoo homaa hin kaffalin dura waliigaltee akka dubbistu hayyama.",
      },
      {
        en: "Anyone who refuses to put promises in writing is a risk.",
        am: "ቃል በጽሑፍ ለማስቀመጥ የሚከለክል ማንኛውም ሰው አደጋ ነው።",
        om: "Namni waadaa barreeffamaan galmeessuuf didu kamiyyuu balaa dha.",
      },
    ],
    example: {
      en: "A broker in Bishoftu asks Selam for 15,000 birr in cash “for the visa file”, with no receipt and no office. She asks for a licence number instead. He stops answering her calls.",
      am: "በቢሾፍቱ አንድ ደላላ ሰላምን “ለቪዛ ፋይል” 15,000 ብር ጥሬ ገንዘብ ጠየቃት፤ ደረሰኝም ቢሮም የለም። እሷ ግን የፍቃድ ቁጥር ጠየቀች። ከዚያ በኋላ ጥሪዋን መመለስ አቆመ።",
      om: "Daldalaan Bishooftuu keessaa tokko Salaamaaf \"faayilii viizaa\" jedhee birrii 15,000 maallaqa harkaa gaafate, nagahee fi waajjira malee. Isheen garuu lakkoofsa hayyamaa gaafatte. Sana booda bilbila ishee deebisuu dhiise.",
    },
    reminder: {
      en: "Compare the agency name and licence number with the Ministry of Labour and Skills list before any payment.",
      am: "ከማንኛውም ክፍያ በፊት የኤጀንሲውን ስምና የፍቃድ ቁጥር ከሠራተኛና ክህሎት ሚኒስቴር ዝርዝር ጋር ያመሳክሩ።",
      om: "Kaffaltii kamiyyuu dura maqaa ejensii fi lakkoofsa hayyamaa tarree Ministeera Hojjetaa fi Dandeettii waliin madaalchi.",
    },
    relatedIds: ["contracts", "trafficking"],
  },
  {
    id: "contracts",
    icon: FileText,
    title: {
      en: "Read the contract",
      am: "ውሉን ያንብቡ",
      om: "Waliigaltee dubbisi",
    },
    summary: {
      en: "The clauses that decide what your daily life looks like.",
      am: "የዕለት ተዕለት ሕይወትዎን የሚወስኑ አንቀጾች።",
      om: "Kutaan jireenya guyyaa kee muru.",
    },
    explanation: {
      en: "A contract is not a formality — it is the document a court or an embassy will read if something goes wrong. Look for the wage and how often it is paid, working hours and rest days, what housing is provided and who pays for it, what happens if you become ill or pregnant, how you can end the job, and every deduction taken from your salary.",
      am: "ውል ሥርዓት ብቻ አይደለም — ችግር ሲፈጠር ፍርድ ቤት ወይም ኤምባሲ የሚያነበው ሰነድ ነው። ደመወዙና የሚከፈልበት ጊዜ፣ የሥራ ሰዓትና የእረፍት ቀናት፣ የሚሰጥ መኖሪያና ማን እንደሚከፍል፣ ሲታመሙ ወይም ሲፀንሱ የሚሆነው፣ ሥራውን እንዴት ማቋረጥ እንደሚችሉ እና ከደመወዝዎ የሚቀነስ ሁሉ ይመልከቱ።",
      om: "Waliigalteen sirna qofa miti — yeroo rakkoon mudatu mana murtii ykn embaasii dubbisu sanaduma. Mindaa fi yeroo kaffalamu, sa'aatii hojii fi guyyaa boqonnaa, jireenya dhiyaatu fi eenyu kaffalu, yeroo dhukkubsatte ykn ulfa taate maal ta'a, hojii akkamitti dhaabuu dandeessa, fi mindaa kee irraa hir'ifamu hunda ilaali.",
    },
    keyPoints: [
      {
        en: "Wage, hours, rest days and housing: all in writing.",
        am: "ደመወዝ፣ ሰዓት፣ የእረፍት ቀናትና መኖሪያ፦ ሁሉም በጽሑፍ።",
        om: "Mindaa, sa'aatii, guyyaa boqonnaa fi jireenya: hundi barreeffamaan.",
      },
      {
        en: "Deductions must be named and limited — never open-ended.",
        am: "ቅናሾች በስምና በገደብ መገለጽ አለባቸው — ገደብ የሌላቸው መሆን የለባቸውም።",
        om: "Hir'isni maqaa fi daangaa qabaachuu qaba — daangaa malee hin ta'in.",
      },
      {
        en: "Never sign a blank page, and never sign what you cannot read.",
        am: "ባዶ ገጽ አይፈርሙ፤ ማንበብ የማይችሉትንም አይፈርሙ።",
        om: "Fuula duwwaa hin mallatteessin; wanta dubbisuu hin dandeenye hin mallatteessin.",
      },
      {
        en: "Keep your own copy, photographed on your phone.",
        am: "የራስዎን ቅጂ በስልክዎ ፎቶ አድርገው ያስቀምጡ።",
        om: "Koppii kee bilbila keetti suuraa kaasii qabadhu.",
      },
    ],
    example: {
      en: "Fatuma's contract lets the employer “retain” 30% of her salary for “training costs” with no end date. She asks for a fixed amount and a final month, and the employer removes the clause.",
      am: "የፋጡማ ውል ቀጣሪው “ለልምምድ ወጪ” ከደመወዟ 30% “እንዲያዝ” ይፈቅዳል፤ የመጨረሻ ቀንም የለውም። ቋሚ መጠንና የመጨረሻ ወር ጠየቀች፤ ቀጣሪውም አንቀጹን አስወገደ።",
      om: "Waliigalteen Faatuumaa qacarri \"baasii leenjii\" jedhee mindaa ishee irraa 30% \"qabachuu\" akka danda'u, guyyaa dhumaa malee hayyama. Isheen hanga murtaa'ee fi ji'a dhumaa gaafatte; qacarriis kutaas sana haqe.",
    },
    reminder: {
      en: "If a clause is explained only verbally, it does not exist on paper — and paper is what counts later.",
      am: "አንድ አንቀጽ በአፍ ብቻ ከተብራራ፣ በወረቀት ላይ የለም — በኋላ የሚቆጠረው ወረቀቱ ነው።",
      om: "Kutaan tokko afaaniin qofa yoo ibsame, waraqaa irratti hin jiru — booda kan lakkaa'amu waraqaa dha.",
    },
    relatedIds: ["rights", "coercion"],
  },
  {
    id: "coercion",
    icon: Warning,
    title: {
      en: "Coercion and exploitation",
      am: "ጫናና ብዝበዛ",
      om: "Dirqama fi itti fayyadama",
    },
    summary: {
      en: "How control starts, and the earliest signs.",
      am: "ቁጥጥር እንዴት እንደሚጀምርና የመጀመሪያዎቹ ምልክቶች።",
      om: "To'annoon akkamitti jalqaba, mallattoowwan jalqabaa.",
    },
    explanation: {
      en: "Exploitation rarely begins with violence. It begins with small controls: your passport is “kept safe”, your phone is “for work only”, your pay is late, then deducted, then withheld. Isolation follows — no visitors, no days off, no language lessons. By then leaving feels impossible, which is why the earliest sign matters most.",
      am: "ብዝበዛ ብዙውን ጊዜ በሁከት አይጀምርም። በትናንሽ ቁጥጥሮች ይጀምራል፦ ፓስፖርትዎ “በደህንነት ይያዛል”፣ ስልክዎ “ለሥራ ብቻ” ነው፣ ደመወዝዎ ይዘገያል፣ ከዚያ ይቀነሳል፣ ከዚያ ይታገዳል። ቀጥሎ መገለል ይመጣል — ጎብኚ የለም፣ የእረፍት ቀን የለም፣ የቋንቋ ትምህርት የለም። በዚያን ጊዜ መውጣት የማይቻል ይመስላል፤ ስለዚህ የመጀመሪያው ምልክት በጣም ወሳኝ ነው።",
      om: "Itti fayyadamni yeroo baay'ee jeeqaan hin jalqabu. To'annoo xiqqaadhaan jalqaba: paaspoortiin kee \"nagaan qabama\", bilbilni kee \"hojii qofaaf\", mindaan kee tura, sana booda hir'ifama, sana booda dhorkama. Itti aansuun adda ba'uun dhufa — daawwataan hin jiru, guyyaan boqonnaa hin jiru, barumsi afaanii hin jiru. Yeroo sanaa ba'uun hin danda'amu fakkaata; kanaaf mallattoon jalqabaa caalaa barbaachisa.",
    },
    keyPoints: [
      {
        en: "No day off for weeks is not normal, in any country.",
        am: "ለሳምንታት የእረፍት ቀን አለመኖር፣ በየትኛውም ሀገር፣ መደበኛ አይደለም።",
        om: "Torbanootaaf guyyaan boqonnaa dhabuun, biyya kamiyyuu keessatti, idilee miti.",
      },
      {
        en: "Passport, phone or wages held “for safekeeping” is control.",
        am: "ፓስፖርት፣ ስልክ ወይም ደመወዝ “ለደህንነት” መያዙ ቁጥጥር ነው።",
        om: "Paaspoortii, bilbila ykn mindaa \"eegumsaaf\" qabachuun to'annoo dha.",
      },
      {
        en: "A debt that grows every month is a trap, not a favour.",
        am: "በየወሩ የሚያድግ ዕዳ ወጥመድ ነው፣ ሞገስ አይደለም።",
        om: "Liqiin ji'a ji'aan guddatu kiyyoo dha, tola miti.",
      },
      {
        en: "Telling one person you trust where you are is protection.",
        am: "እምነት የሚጣልበትን አንድ ሰው ያሉበትን ማሳወቅ ጥበቃ ነው።",
        om: "Nama tokko amanamuu bakka jirtu beeksisuun eegumsa dha.",
      },
    ],
    example: {
      en: "Two months into a domestic job abroad, Meron's passport is “with the office” and her phone was taken “to be repaired”. She asks a neighbour to call her sister — the first outside contact in weeks.",
      am: "በውጭ ሀገር የቤት ሥራ ከሁለት ወር በኋላ የመሮን ፓስፖርት “በቢሮው ውስጥ” ሲሆን ስልኳ “ለጥገና” ተወስዷል። ጎረቤቷ እኅቷን እንድትደውል ጠየቀች — ከሳምንታት በኋላ የመጀመሪያው የውጭ ግንኙነት።",
      om: "Biyya alaa keessatti hojii manaa ji'a lama booda, paaspoortiin Maroon \"waajjira keessa\" jira, bilbilni ishees \"qorannoof\" fudhatameera. Ollaa ishee akka obboleettii ishee bilbilu gaafatte — torbanoota booda qunnamtii alaa jalqabaa.",
    },
    reminder: {
      en: "Write the address where you live on a card and keep it in your shoe, not only in your phone.",
      am: "የሚኖሩበትን አድራሻ በካርድ ላይ ጽፈው በጫማዎ ውስጥ ያስቀምጡ፣ በስልክዎ ብቻ አይደለም።",
      om: "Teessoo jireenya kee kaardii irratti barreessiitii kophee kee keessa kaa'i, bilbila kee keessa qofa miti.",
    },
    relatedIds: ["trafficking", "help"],
  },
  {
    id: "trafficking",
    icon: FirstAid,
    title: {
      en: "Trafficking awareness",
      am: "የሰው ዝውውር ግንዛቤ",
      om: "Hubannoo daldala namaa",
    },
    summary: {
      en: "Deception, movement and control — the pattern.",
      am: "ማታለል፣ ማንቀሳቀስና መቆጣጠር — ምሳሌው።",
      om: "Gowwoomsa, sochoosuu fi to'annoo — akkaataa isaa.",
    },
    explanation: {
      en: "Trafficking is not only kidnapping. It is any situation where a person is moved through deception and then controlled through force, threats, debt or documents in order to be exploited. The offer can look ordinary: a job, a marriage, a scholarship. What makes it trafficking is the lie plus the control.",
      am: "የሰው ዝውውር ጠለፋ ብቻ አይደለም። አንድ ሰው በማታለል ከተንቀሳቀሰ በኋላ ለብዝበዛ በኃይል፣ በማስፈራሪያ፣ በዕዳ ወይም በሰነድ ከተቆጣጠረ ያ ነው። ቅርቦቱ መደበኛ ሊመስል ይችላል፦ ሥራ፣ ጋብቻ፣ የትምህርት ዕድል። የሰው ዝውውር የሚያደርገው ውሸቱና ቁጥጥሩ ነው።",
      om: "Daldalli namaa butoota qofa miti. Namni gowwoomsaan sochoofee booda humnaan, doorsisaan, liqiin ykn sanadootaan itti fayyadamamuuf to'atame kamiiyyuu isa. Dhiyeessiin idilee fakkaachuu danda'a: hojii, gaa'ela, carraa barnootaa. Daldala namaa kan taasisu sobuu fi to'annoo isaati.",
    },
    keyPoints: [
      {
        en: "A false promise about the job or wage is the first lie.",
        am: "ስለ ሥራው ወይም ስለ ደመወዙ የተሰጠ ውሸታም ቃል የመጀመሪያው ውሸት ነው።",
        om: "Waadaan sobaa hojii ykn mindaa irratti kennames soba jalqabaa dha.",
      },
      {
        en: "Being told you now owe the cost of your own travel is debt bondage.",
        am: "የጉዞዎን ወጪ አሁን እንደሚያስከፍሉዎት መነገር የዕዳ ባርነት ነው።",
        om: "Baasii imalaa kee amma kaffaluu qabda jedhamuun liqii garbummaa dha.",
      },
      {
        en: "Threats against your family are intimidation, and they are illegal.",
        am: "በቤተሰብዎ ላይ ማስፈራሪያ ማስፈራራት ነው፣ ሕገወጥም ነው።",
        om: "Maatii kee irratti doorsisuun sodaachisuu fi seeraan ala ta'a.",
      },
      {
        en: "You can ask for help even if you agreed to travel.",
        am: "ለመጓዝ ብትስማሙም እርዳታ መጠየቅ ይችላሉ።",
        om: "Imaluuf yoo waliigalte illee gargaarsa gaafachuu dandeessa.",
      },
    ],
    example: {
      en: "A woman is told she will wait tables in Nairobi. On arrival she is told she will work in a private house instead, with no salary until a “transport debt” is paid off.",
      am: "አንዲት ሴት በናይሮቢ በምግብ ቤት እንደምትሠራ ተነገራት። ስትደርስ ግን “የትራንስፖርት ዕዳ” እስኪከፈል ደመወዝ ሳይኖር በግል ቤት እንድትሠራ ተነገራት።",
      om: "Dubartiin tokko Nayiroobii keessatti tajaajila nyaataa hojjechuu akka qabdu himameef. Yeroo geeffamte garuu \"liqii geejjibaa\" hin kaffalamne jedhamee mindaa malee mana dhuunfaa keessatti akka hojjetu himameef.",
    },
    reminder: {
      en: "Nobody can consent to their own exploitation. A signature does not make control lawful.",
      am: "ማንም ሰው ራሱን ለብዝበዛ አሳልፎ መስጠት አይችልም። ፊርማ ቁጥጥርን ሕጋዊ አያደርግም።",
      om: "Namni kamiyyuu of itti fayyadamuu irratti walii hin galin. Mallattoon to'annoo seera qabeessa hin taasifnu.",
    },
    relatedIds: ["coercion", "help"],
  },
  {
    id: "help",
    icon: Lifebuoy,
    title: {
      en: "Seeking trusted help",
      am: "የታመነ ድጋፍ መፈለግ",
      om: "Gargaarsa amanamaa barbaaduu",
    },
    summary: {
      en: "Who to call, and how to prepare before you call.",
      am: "ለማን መደወል እንደሚቻልና ከደወሉ በፊት እንዴት እንደሚዘጋጁ።",
      om: "Eenyu bilbiluu fi osoo hin bilbilin dura akkamitti qophaa'uu.",
    },
    explanation: {
      en: "Help works better when you arrive prepared: your name, where you are, the agency's name, the contract, and exactly what you need. In Ethiopia, regional labour and social affairs offices, the police women and children's units, and licensed shelters can act. Abroad, your embassy is your legal link home, and a community group can help you reach it.",
      am: "እርዳታ የተዘጋጁ ሆነው ሲደርሱ በተሻለ ይሠራል፦ ስምዎ፣ ያሉበት ቦታ፣ የኤጀንሲው ስም፣ ውሉና በትክክል የሚያስፈልግዎት ነገር ይዘጋጁ። በኢትዮጵያ የክልል ሠራተኛና ማህበራዊ ጉዳይ ቢሮዎች፣ የፖሊስ ሴቶችና ሕፃናት ጉዳይ ክፍሎች እና ፈቃድ ያላቸው መጠለያዎች እርምጃ መውሰድ ይችላሉ። በውጭ ሀገር ኤምባሲዎ ወደ አገርዎ የሚያገናኝ ሕጋዊ መንገድዎ ነው፤ የማህበረሰብ ቡድን እንዲደርሱበት ሊረዳዎ ይችላል።",
      om: "Gargaarsi yeroo qophaa'aniin geessan caalaa hojjeta: maqaa kee, bakka jirtu, maqaa ejensii, waliigaltee fi wanta barbaachisu. Itoophiyaa keessatti waajjirri hojjetaa fi dhimma hawaasummaa naannoo, kutaan dubartootaa fi daa'immanii poolisii, akkasumas da'annoowwan hayyama qaban tarkaanfii fudhachuu danda'u. Biyya alaa keessatti embaasiin kee karaa seeraa gara biyya keetii ti; gareen hawaasaas akka bira gahu si gargaaruu danda'a.",
    },
    keyPoints: [
      {
        en: "Write down where you are and who holds your documents.",
        am: "ያሉበትን ቦታና ሰነዶችዎን የያዘውን ሰው ይጻፉ።",
        om: "Bakka jirtu fi eenyu sanadoota kee qabate barreessi.",
      },
      {
        en: "In danger in Ethiopia, call 991, the women and children's hotline.",
        am: "በኢትዮጵያ አደጋ ላይ ከሆኑ 991 — የሴቶችና ሕፃናት መስመር — ይደውሉ።",
        om: "Itoophiyaa keessatti balaa keessa yoo jirtu 991 — bilbila dubartootaa fi daa'immanii — bilbili.",
      },
      {
        en: "Keep names, dates, receipts and screenshots in one folder.",
        am: "ስሞችን፣ ቀኖችን፣ ደረሰኞችንና ስክሪንሾቶችን በአንድ ቦታ ያስቀምጡ።",
        om: "Maqaa, guyyaa, nagahee fi suuraa bilbilaa bakka tokkotti kaa'i.",
      },
      {
        en: "Ask a trusted person to come with you when you report.",
        am: "ሪፖርት ሲያደርጉ እምነት የሚጣልበት ሰው አብሮዎ እንዲመጣ ይጠይቁ።",
        om: "Yeroo gabaasaa nama amanamuu akka si waliin dhufu gaafadhu.",
      },
    ],
    example: {
      en: "Before travelling, Bezawit photographs her contract, saves her agency's licence number, the regional labour office contact and her sister's number — then shares the folder with one friend.",
      am: "ቤዛዊት ከመጓዟ በፊት ውሏን ፎቶ አደረገች፣ የኤጀንሲዋን ፍቃድ ቁጥር፣ የክልል ሠራተኛ ቢሮ እውቂያና የእኅቷን ቁጥር አስቀመጠች — ከዚያ ፎልደሩን ለአንድ ጓደኛዋ አጋራች።",
      om: "Bezaawit osoo hin imalin dura waliigaltee ishee suuraa kaastee, lakkoofsa hayyama ejensii ishee, qunnamtii waajjira hojjetaa naannoo fi lakkoofsa obboleettii ishee olkaatee — sana booda faayilii sana hiriyaa tokkoof qoodde.",
    },
    reminder: {
      en: "You never have to pay anyone to be believed. Official help is free.",
      am: "እንዲታመኑ ለማንም መክፈል አያስፈልግዎትም። ይፋዊ እርዳታ ነፃ ነው።",
      om: "Akka amanamtuuf nama kamiyyuuf kaffaluu hin qabdu. Gargaarsi seera qabeessa bilisaa dha.",
    },
    relatedIds: ["coercion", "rights"],
  },
];

export function getLesson(id: string | null | undefined): Lesson | undefined {
  if (!id) return undefined;
  return lessons.find((lesson) => lesson.id === id);
}