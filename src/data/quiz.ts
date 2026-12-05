import type { Tri } from "../strings";

export type QuizQuestion = {
  id: string;
  lessonId: string;
  question: Tri;
  choices: Tri[];
  correctIndex: number;
  explanation: Tri;
};

type Options = [Tri, Tri, Tri, Tri];

const choice = (en: string, am: string, om: string): Tri => ({ en, am, om });

function q(
  id: string,
  lessonId: string,
  question: Tri,
  choices: Options,
  correctIndex: number,
  explanation: Tri,
): QuizQuestion {
  return { id, lessonId, question, choices, correctIndex, explanation };
}

export const quizQuestions: QuizQuestion[] = [
  q(
    "q1",
    "contracts",
    choice(
      "An agency hands you a contract in a language you cannot read. What is the right next step?",
      "ኤጀንሲ ማንበብ የማይችሉት ቋንቋ ውል ሰጠዎ። ትክክለኛው ቀጣይ እርምጃ ምንድን ነው?",
      "Ejensiin waliigaltee afaan dubbisuu hin dandeenyeen siif kenne. Tarkaanfiin sirrii itti aanu maali?",
    ),
    [
      choice("Sign now, translate it later at home", "አሁን ፈርሙ፣ በኋላ ቤት ደርሰው ይተርጉሙት", "Amma mallatteessi, booda mana keessa hiiki"),
      choice("Ask for a translation in a language you read before signing", "ከመፈረምዎ በፊት በሚያነቡት ቋንቋ ትርጉም ይጠይቁ", "Osoo hin mallatteessin dura afaan dubbistuun hiikkaa gaafadhu"),
      choice("Sign only if the fee is small", "ክፍያው ትንሽ ከሆነ ብቻ ፈርሙ", "Kaffaltiin xiqqaa yoo ta'e qofa mallatteessi"),
      choice("Refuse the contract but pay the agency fee", "ውሉን እምቢ በሉ ግን የኤጀንሲ ክፍያ ይክፈሉ", "Waliigaltee didi garuu kaffaltii ejensii kaffali"),
    ],
    1,
    choice(
      "Anything you sign without reading is a promise you did not knowingly make. Ask for the contract in English, Amharic or Afaan Oromo and keep a copy.",
      "ሳታነቡ የሚፈርሙት ማንኛውም ነገር በእውቀት ያልገቡት ቃል ነው። ውሉን በአማርኛ፣ በእንግሊዝኛ ወይም በኦሮሚኛ ጠይቀው ቅጂ ያስቀምጡ።",
      "Wanti osoo hin dubbisin mallatteessu waadaa beekumsaan hin kennine dha. Waliigaltee Amaariffaan, Ingiliffaan ykn Afaan Oromootiin gaafadhuutii koppii qabadhu.",
    ),
  ),
  q(
    "q2",
    "coercion",
    choice(
      "Your employer keeps your passport “for safekeeping”. How should you read that?",
      "ቀጣሪዎ ፓስፖርትዎን “ለደህንነት” ያስቀመጠዋል። እንዴት መረዳት አለብዎ?",
      "Qacarri kee paaspoortii kee \"eegumsaaf\" qabateera. Akkamitti hubachuu qabda?",
    ),
    [
      choice("Normal practice for every foreign worker", "ለሁሉም የውጭ ሠራተኛ የተለመደ ነው", "Hojjetaa alaa hundaaf idilee dha"),
      choice("A control tactic that is not lawful", "ሕጋዊ ያልሆነ የቁጥጥር ዘዴ ነው", "Mala to'annoo seeraan ala ta'e dha"),
      choice("A legal requirement in every country", "በሁሉም ሀገር ሕጋዊ መስፈርት ነው", "Biyya hunda keessatti dirqama seeraa dha"),
      choice("Helpful, because passports get lost", "ጠቃሚ ነው፣ ፓስፖርት ስለሚጠፋ", "Faayidaa qaba, paaspoortiin waan badu"),
    ],
    1,
    choice(
      "Your passport is your identity and your way home. Handing it to an employer removes your ability to leave — that is control, and it is not lawful anywhere.",
      "ፓስፖርትዎ ማንነትዎና ወደ ቤትዎ የመመለሻ መንገድዎ ነው። ለቀጣሪ ማስረከብ የመውጣት ችሎታዎን ይወስዳል — ይህ ቁጥጥር ነው፣ በየትኛውም ቦታ ሕጋዊ አይደለም።",
      "Paaspoortiin kee eenyummaa kee fi karaa gara manaatti deebi'uu keeti. Qacaraaf kennuun dandeettii ba'uu kee si irraa fudhata — to'annoo kanadha, bakka kamiyyuu seera qabeessa miti.",
    ),
  ),
  q(
    "q3",
    "agencies",
    choice(
      "Which detail best shows that an agency is actually registered?",
      "ኤጀንሲ በትክክል መመዝገቡን በተሻለ የሚያሳየው የትኛው ነው?",
      "Ejensiin dhugaan galmeeffame ta'uu isaa caalaa kan agarsiisu kami?",
    ),
    [
      choice("It has thousands of followers on Telegram", "በቴሌግራም ሺዎች ተከታዮች አሉት", "Telegraam irratti kumaatamaan hordoftoota qaba"),
      choice("It shows a licence number you can verify with the labour office", "በሠራተኛ ቢሮ ማረጋገጥ የሚችሉት የፍቃድ ቁጥር ያሳያል", "Lakkoofsa hayyamaa waajjira hojjetaan mirkaneessuu dandeessu agarsiisa"),
      choice("A relative of your friend works there", "የጓደኛዎ ዘመድ እዚያ ይሠራል", "Firri hiriyaa kee achitti hojjeta"),
      choice("It promised the highest salary in the market", "በገበያው ከፍተኛውን ደመወዝ ቃል ገብቷል", "Mindaa gabaa irra caalu waadaa gale"),
    ],
    1,
    choice(
      "Followers and promises cost nothing. A licence number can be checked against the Ministry of Labour and Skills list, and that is the only detail that carries real weight.",
      "ተከታዮችና ቃል ገብቶ ምንም አያስከፍልም። የፍቃድ ቁጥር ግን ከሠራተኛና ክህሎት ሚኒስቴር ዝርዝር ጋር ማመሳከር ይችላል፤ እውነተኛ ክብደት ያለው ያ ብቻ ነው።",
      "Hordoftoonni fi waadaan homaa hin kaffalan. Lakkoofsa hayyamaa garuu tarree Ministeera Hojjetaa fi Dandeettii waliin madaalchuu dandeessa; ulfina dhugaa qabu kanuma qofa.",
    ),
  ),
  q(
    "q4",
    "contracts",
    choice(
      "Which payment clause should worry you most?",
      "የትኛው የክፍያ አንቀጽ በጣም ማስጨነቅ አለበት?",
      "Kutaan kaffaltii kami caalaa si sodaachisuu qaba?",
    ),
    [
      choice("A receipted fee for a medical check", "ለሕክምና ምርመራ በደረሰኝ የተከፈለ ክፍያ", "Kaffaltii qorannoo fayyaa nagahee qabu"),
      choice("An unlimited “salary deduction” with no end date", "የመጨረሻ ቀን የሌለው ያልተገደበ “የደመወዝ ቅናሽ”", "Hir'isa mindaa daangaa fi guyyaa dhumaa hin qabne"),
      choice("A documented visa cost", "በሰነድ የተደገፈ የቪዛ ወጪ", "Baasii viizaa sanadaan deggerame"),
      choice("A transport ticket you keep in your hand", "በእጅዎ የሚያዙት የጉዞ ትኬት", "Tiikkeettii geejjibaa harkaa kee qabattu"),
    ],
    1,
    choice(
      "An open-ended deduction can absorb your whole salary and keep you working to repay it. That is debt bondage. Every deduction must have a fixed amount and a fixed end.",
      "ገደብ የሌለው ቅናሽ መላ ደመወዝዎን ይውሰድና ለመክፈል እንዲሠሩ ያደርግዎታል። ያ የዕዳ ባርነት ነው። ሁሉም ቅናሽ ቋሚ መጠንና ቋሚ መጨረሻ ሊኖረው ይገባል።",
      "Hir'isni daangaa hin qabne mindaa kee guutuu fudhachuu fi kaffaluuf hojjechiisuu danda'a. Sun liqii garbummaa dha. Hir'isni hundi hanga murtaa'ee fi dhumaa murtaa'ee qabaachuu qaba.",
    ),
  ),
  q(
    "q5",
    "trafficking",
    choice(
      "Trafficking is defined mainly by which combination?",
      "የሰው ዝውውር በዋናነት በየትኛው ጥምረት ይገለጻል?",
      "Daldalli namaa caalaatti walitti makamuu kamnaniin ibsama?",
    ),
    [
      choice("Crossing a border", "ድንበር ማቋረጥ", "Daangaa darbuu"),
      choice("Deception plus control for the purpose of exploitation", "ለብዝበዛ ዓላማ ማታለልና መቆጣጠር", "Kaayyoo itti fayyadamaaf gowwoomsa fi to'annoo"),
      choice("Working inside a private house", "በግል ቤት ውስጥ መሥራት", "Mana dhuunfaa keessatti hojjechuu"),
      choice("Earning a low wage", "ዝቅተኛ ደመወዝ ማግኘት", "Mindaa gadii argachuu"),
    ],
    1,
    choice(
      "Trafficking does not require a border. It is deception or coercion, followed by control, for the purpose of exploiting someone's labour. A domestic job inside one country can still be trafficking.",
      "የሰው ዝውውር ድንበር አያስፈልገውም። ማታለል ወይም ማስገደድ፣ ቀጥሎም ቁጥጥር — የሰውን ጉልበት ለመበዝበዝ። በአንድ ሀገር ውስጥ የቤት ሥራም የሰው ዝውውር ሊሆን ይችላል።",
      "Daldalli namaa daangaa hin barbaadu. Gowwoomsa ykn dirqama, sana booda to'annoo, humna namaa itti fayyadamuuf. Hojii manaa biyya tokkootti keessattis daldala namaa ta'uu danda'a.",
    ),
  ),
  q(
    "q6",
    "rights",
    choice(
      "Before you travel, which document must you always hold yourself?",
      "ከመጓዝዎ በፊት ሁልጊዜ በእጅዎ ሊኖር የሚገባው ሰነድ የትኛው ነው?",
      "Osoo hin imalin dura sanadni yeroo hunda harkaa kee qabamuu qabu kami?",
    ),
    [
      choice("A copy of the contract you can read, plus your passport", "ማንበብ የሚችሉት የውል ቅጂ እና ፓስፖርትዎ", "Koppii waliigaltee dubbisuu dandeessu, paaspoortii kee waliin"),
      choice("A loan from the broker", "ከደላላው የተወሰደ ብድር", "Liqii daldalaa irraa fudhatame"),
      choice("Only the employer's private address", "የቀጣሪው የግል አድራሻ ብቻ", "Teessoo dhuunfaa qacarrii qofa"),
      choice("A verbal promise that everything is fine", "ሁሉም ጥሩ ነው የሚል የአፍ ቃል", "Wanti hundi gaarii dha jedhu waadaa afaanii"),
    ],
    0,
    choice(
      "Your own copy of a readable contract and your own passport are the two things that let you prove your terms and leave if you must. Neither should ever be held by someone else.",
      "ማንበብ የሚችሉት የውል ቅጂና የራስዎ ፓስፖርት ውልዎን ማረጋገጥና አስፈልጎ ከሆነ መውጣት የሚያስችሉዎት ሁለቱ ነገሮች ናቸው። ሁለቱም በሌላ ሰው እጅ መሆን የለባቸውም።",
      "Koppiin waliigaltee dubbisuu dandeessu fi paaspoortiin kee mataa kee wantoota lamaan haalawwan kee mirkaneessuu fi yoo barbaachisaa ta'e ba'uu si dandeessisan. Lameenuu harka nama biraa keessa hin ta'in.",
    ),
  ),
  q(
    "q7",
    "coercion",
    choice(
      "You have not had a day off in five weeks. What does that tell you?",
      "ለአምስት ሳምንታት የእረፍት ቀን አላገኙም። ይህ ምን ይነግርዎታል?",
      "Torban shaniif guyyaa boqonnaa hin argatin. Kun maal sitti hima?",
    ),
    [
      choice("It is expected in domestic work", "በቤት ሥራ የተለመደ ነው", "Hojii manaa keessatti idilee dha"),
      choice("It is a warning sign of exploitation", "የብዝበዛ ማስጠንቀቂያ ምልክት ነው", "Mallattoo akeekkachiisa itti fayyadamaa dha"),
      choice("It means your employer trusts you", "ቀጣሪዎ እንደሚያምንዎት ማለት ነው", "Qacarri kee si amana jechuu dha"),
      choice("It is a reason to work even harder", "የበለጠ መሥራት ምክንያት ነው", "Caalaatti hojjechuuf sababa dha"),
    ],
    1,
    choice(
      "Rest days are a legal right in every labour law that applies to migrant workers. Weeks without rest is the kind of small control that grows into full isolation.",
      "የእረፍት ቀናት በስደተኛ ሠራተኞች ላይ በሚሠራ ሁሉም የሠራተኛ ሕግ ሕጋዊ መብት ናቸው። ያለ እረፍት ሳምንታት ማሳለፍ ወደ ሙሉ መገለል የሚያድግ ትንሽ ቁጥጥር ነው።",
      "Guyyaan boqonnaa seera hojjetaa hojjettoota miseensa biyya alaatti raawwatu hunda keessatti mirga seeraa dha. Torbanoota boqonnaa malee dabarsuun to'annoo xiqqaa gara adda ba'uu guutuu guddatu dha.",
    ),
  ),
  q(
    "q8",
    "help",
    choice(
      "You are in danger inside Ethiopia. Which first action fits best?",
      "በኢትዮጵያ ውስጥ አደጋ ላይ ነዎት። የትኛው የመጀመሪያ እርምጃ ይስማማል?",
      "Itoophiyaa keessatti balaa keessa jirta. Tarkaanfiin jalqabaa kami caalaa sirraa?",
    ),
    [
      choice("Post on social media and wait", "በማህበራዊ ሚዲያ ላይ ለጥፈው ይጠብቁ", "Miidiyaa hawaasaa irratti maxxansiitii eegi"),
      choice("Call 991, the women and children's hotline", "991 — የሴቶችና ሕፃናት መስመር — ይደውሉ", "991 — bilbila dubartootaa fi daa'immanii — bilbili"),
      choice("Hand your phone to the broker", "ስልክዎን ለደላላው ይስጡ", "Bilbila kee daldalaaf kenni"),
      choice("Borrow money and leave quietly", "ገንዘብ ተውሰዱና በጸጥታ ውጡ", "Maallaqa liqii fudhadhuutii cal jedhiitii ba'i"),
    ],
    1,
    choice(
      "991 is the national hotline for women and children in danger, and it is free. A public post can alert the person controlling you — call a line that can act first.",
      "991 አደጋ ላይ ለሚገኙ ሴቶችና ሕፃናት የሀገር አቀፍ መስመር ነው፣ ነፃም ነው። በይፋ ማለፍ ሊቆጣጠርዎት የሚችለውን ሰው ሊያስጠነቅቅ ይችላል — እርምጃ መውሰድ የሚችለውን መስመር መጀመሪያ ይደውሉ።",
      "991 bilbila biyyaalessa dubartootaa fi daa'immanii balaa keessa jiraniif, bilisaadha. Maxxansiin ifa ta'e nama si to'atu akeekkachiisuu danda'a — dura bilbila tarkaanfii fudhachuu danda'u bilbili.",
    ),
  ),
  q(
    "q9",
    "agencies",
    choice(
      "A broker wants 15,000 birr cash for a “visa file”, with no receipt. Best next step?",
      "ደላላ “ለቪዛ ፋይል” 15,000 ብር ጥሬ ገንዘብ ይፈልጋል፤ ደረሰኝ የለም። ምርጡ ቀጣይ እርምጃ?",
      "Daldalaan \"faayilii viizaa\" jedhee birrii 15,000 maallaqa harkaa barbaada, nagahee malee. Tarkaanfii itti aanu gaariin?",
    ),
    [
      choice("Pay, because visas always cost money", "ይክፈሉ፣ ቪዛ ሁልጊዜ ገንዘብ ያስከፍላል", "Kaffali, viizaan yeroo hunda maallaqa waan gaafatu"),
      choice("Ask for a receipt and a verifiable licence, or walk away", "ደረሰኝና ማረጋገጥ የሚቻል ፍቃድ ጠይቀው ወይም ይራቁ", "Nagahee fi hayyama mirkanaa'uu danda'u gaafadhu, yookaan deemii ba'i"),
      choice("Pay half now and half later", "ግማሹን አሁን ግማሹን በኋላ ይክፈሉ", "Walakkaa amma, walakkaa booda kaffali"),
      choice("Send the money through a friend", "ገንዘቡን በጓደኛ በኩል ይላኩ", "Maallaqa hiriyaan ergi"),
    ],
    1,
    choice(
      "Cash without a receipt cannot be traced or refunded, and it is the most common way money is lost. A registered agency issues a receipt and can show a licence number.",
      "ያለ ደረሰኝ ጥሬ ገንዘብ መከታተልም መመለስም አይቻልም፤ ገንዘብ የሚጠፋበት በጣም የተለመደ መንገድም ነው። የተመዘገበ ኤጀንሲ ደረሰኝ ይሰጣል፣ የፍቃድ ቁጥርም ያሳያል።",
      "Maallaqni harkaa nagahee malee hordofamuu fi deebi'uu hin danda'u; karaan maallaqni itti badu baay'ee idilee kanuma. Ejensiin galmeeffame nagahee kenna, lakkoofsa hayyamaas agarsiisa.",
    ),
  ),
  q(
    "q10",
    "help",
    choice(
      "What makes a report to an official office stronger?",
      "ለይፋዊ ቢሮ የሚደረግ ሪፖርት ምን ያጠነክረዋል?",
      "Gabaasni waajjira seera qabeessaaf dhiyaatu maal cimsuu?",
    ),
    [
      choice("One very long message", "አንድ በጣም ረጅም መልእክት", "Ergaa dheeraa tokko"),
      choice("Names, dates, documents, receipts and screenshots kept in order", "በሥርዓት የተያዙ ስሞች፣ ቀኖች፣ ሰነዶች፣ ደረሰኞችና ስክሪንሾቶች", "Maqaa, guyyaa, sanada, nagahee fi suuraa bilbilaa tartiibaan qabaman"),
      choice("Waiting a year so you are sure", "እርግጠኛ ለመሆን አንድ ዓመት መጠበቅ", "Mirkaneessuuf waggaa tokko eeguu"),
      choice("Deleting the messages afterwards", "ከዚያ መልእክቶቹን ማጥፋት", "Sana booda ergaa haquu"),
    ],
    1,
    choice(
      "Offices act on specifics. A short, dated timeline with the agency name, contract, receipts and messages gives an officer something they can use the same day.",
      "ቢሮዎች በተጨባጭ መረጃ ላይ እርምጃ ይወስዳሉ። የኤጀንሲው ስም፣ ውል፣ ደረሰኞችና መልእክቶች ያሉበት አጭርና ቀን ያለው ዝርዝር ባለሥልጣኑ በዚያው ቀን ሊጠቀምበት የሚችል ነገር ይሰጣል።",
      "Waajjiroonni waan qabatamaa irratti tarkaanfii fudhatu. Tartiiba gabaabaa guyyaa qabu maqaa ejensii, waliigaltee, nagahee fi ergaa waliin qondaala sana guyyaa sana fayyadamuu danda'u kennna.",
    ),
  ),
];

export const QUIZ_LENGTH = quizQuestions.length;