/**
 * Tigrinya (ትግርኛ) overlay for all UI chrome strings.
 * Keys not present here fall back to English via the existing i18n logic.
 */
export const TI: Record<string, string> = {
  /* agency — tabs + AI risk check */
  "agency.tabs.label": "ናይ ኤጀንሲ መረጋገጺ ኣማራጺታት",
  "agency.tab.directory": "ናይ ኣብነት ዝርዝር",
  "agency.tab.ai": "ናይ AI ሓደጋ መርመራ",
  "agency.ai.title": "ዝተዋሃበኪ ውዕል ግለጺ",
  "agency.ai.lede":
    "ሓጋዚ እቲ ኣብዚ ትጽሕፍዮ ጥራይ እዩ ዘንብብ፣ ድሕሪኡ ምስ ፍሉጣት ምልክታት ምትላል ቅጥሪ ይወዳድር። መግለጺኺ ንሓደ መርመራ ጥራይ ናብ ኣገልግሎት AI ይለኣኽ፤ ቅዳሕ ኣይንሕዝን።",
  "agency.ai.name": "ስም ኤጀንሲ",
  "agency.ai.namePh": "ኣብነት፦ Bright Horizon Recruitment",
  "agency.ai.country": "ዓዲ ትኸድኦ",
  "agency.ai.countryPh": "ኣብነት፦ ስዑዲ ዓረብ፣ ኩዌት፣ UAE",
  "agency.ai.jobType": "ዓይነት ስራሕ",
  "agency.ai.jobTypePh": "ኣብነት፦ ኣገልጋሊት ገዛ፣ ጽሬት፣ ተኸናኻይቲ",
  "agency.ai.fees": "ዝተሓተተ ክፍሊት",
  "agency.ai.feesPh": "ኣብነት፦ ቅድሚ ጉዕዞ 5,000 ብር",
  "agency.ai.promises": "ዝተገበረ መብጽዓ ወይ ዝርዝር ውዕል",
  "agency.ai.promisesPh":
    "ነቲ ውዕል ብቓልኪ ጽሓፊ፦ ደመወዝ፣ ሰዓት ስራሕ፣ ውዕል፣ ቪዛ፣ ፓስፖርትኪ መን ይሕዞ…",
  "agency.ai.submit": "ብ AI መርምር",
  "agency.ai.analyzing": "እቲ ውዕል ይምርመር ኣሎ…",
  "agency.ai.nameRequired": "በጃኺ መጀመርታ ስም ኤጀንሲ ኣእትዊ።",
  "agency.ai.disclaimer":
    "ናይ AI መምርሒ ትምህርታዊ ጥራይ እዩ። ኣብ ዝጸሓፍክዮ ጥራይ ዝተመርኮሰ እዩ፤ ወግዓዊ መረጋገጺ ወይ ፍርዲ ሕጊ ኣይኮነን።",
  "agency.ai.risk.LOW": "ትሑታት ምልክታት ሓደጋ",
  "agency.ai.risk.MEDIUM": "ጥንቃቐ የድሊ",
  "agency.ai.risk.HIGH": "ከቢድ መምልክታት ሓደጋ",
  "agency.ai.risk.UNKNOWN": "እኹል ሓበሬታ የለን",
  "agency.ai.summary": "ሓጋዚ ዝተዓዘቦ",
  "agency.ai.redFlags": "ብቁም ነገር ክትወስደን ዘለኪ ምልክታት",
  "agency.ai.safeSteps": "ዝተሓለዉ ዝቕጽሉ ስጉምትታት",
  "agency.ai.questions": "ናብ ኤጀንሲ ትሕተትዮ ሕቶታት",
  "agency.ai.listen": "ጥረተኛ ስምዒ",
  "agency.ai.stop": "ድምጺ ኣቁም",
  "agency.ai.offline.title": "ናይ AI መርመራ ሕጂ ካብ መስመር ወጻኢ እዩ",
  "agency.ai.offline.body":
    "ሓጋዚ ንምርመራ ውዕል ምትእስሳር የድልዮ። ኣስታውሶ ናይ ኣብነት ዝርዝር ክትደልዊ ትኽእሊ፤ እዞም ዝተረጋገጹ ኣገልግሎታት እውን ሓደራ ይርከቡ።",
  "agency.ai.offline.cta": "ናይ ኣብነት ዝርዝር ክፈቲ",
  "agency.ai.error": "እቲ መርመራ ክውዳእ ኣይከኣለን። በጃኺ ደጊምኪ ፈትኒ።",
  "agency.ai.resultNote":
    "ትምህርታዊ መምርሒ ጥራይ። ንዝተመዝገበ ዝርዝር ናይ ኣብነት ዝርዝር ተጠቐሚ፤ ንሓቀኛ ሓገዝ ከኣ ኣብ ታሕቲ ዘለዉ ዝተረጋገጹ ኣገልግሎታት።",
  /* brand */
  "brand.tagline": "ብደሓን ንምርካብ ፍልጠት ቅድሚ ሓደጋ። ግንዛበ ቅድሚ ጉድኣት።",

  /* common */
  "common.skip": "ናብ ቀንዲ ትሕዝቶ ዝለል",
  "common.language": "ቋንቋ",
  "common.menu": "ዝርዝር",
  "common.learnMore": "ትምህርቲ ክፈት",
  "common.important": "ኣገዳሲ",
  "common.source": "መንጭው",
  "common.sampleData": "ንኣብነት ዝቐረበ ዳታ",

  /* nav */
  "nav.home": "ገዛ",
  "nav.learn": "ትምህርቲ",
  "nav.agency": "ኤጀንሲ ምርግጋጽ",
  "nav.quiz": "ፈተና",
  "nav.support": "ደገፍ",
  "nav.about": "ብዛዕባና",
  "nav.privacy": "ውልቃውነት",

  /* home */
  "home.eyebrow": "ንኣገልግሎት ደሓን ኣብ ኢትዮጵያ ዝደልያ ኣደታት ዝቐረበ ትምህርቲ",
  "home.h1": "ፍልጠት ቅድሚ ሓደጋ። ግንዛበ ቅድሚ ጉድኣት።",
  "home.lede":
    "ሰላማዊ፣ ውልቃዊ መምርሒ ንኣደታት ኣብ ከባቢኦም ወይ ኣብ ወጻኢ ስራሕ ንምድላይ። ኣካውንት ኣየድልን፣ ውልቃዊ ሓበሬታ ኣየድልን። ንጹር ሓበሬታ ጥራይ።",
  "home.cta.learn": "ብትምህርቲ ጀምር",
  "home.cta.check": "ኤጀንሲ ኣረጋግጽ",
  "home.heroAlt":
    "ኣብ ብርሃን ጸሓይ ኣብ ቢስ ስቴሽን ዝጸንሐት ንእሽቶ ቦርሳ ሒዛ ዘላ ጓል ኣንስተይቲ",
  "home.modules.kicker": "ኣርባዕተ መንገዲ",
  "home.modules.title": "ኣብዚ እንታይ ክትገብር ትኽእል",
  "home.modules.lede":
    "ኩሉ ክፋል በይኑ ደው ይብል። ሕቶኻ ዘሎዎ ቦታ ጀምር፣ ዕጉዝ ነገር ሒዝካ ውጻእ።",
  "home.card.learn.title": "መሰረታት ተማሃር",
  "home.card.learn.body":
    "ሽዱሽተ ሓጸርቲ ትምህርትታት ብዛዕባ መሰላት፣ ውዕላት፣ ኤጀንሲታት፣ ግደፍ፣ ስግለትን ሓገዝ ኣበይ ከም ዝርከብን።",
  "home.card.agency.title": "ኤጀንሲ ኣረጋግጽ",
  "home.card.agency.body":
    "ኣብ ናይ ኣብነት ዝርዝርና ድለ፣ ናይ ኩነታት ቺፕ ኣንብብ፣ ናይ መንግስቲ መጠንቀቕታ ማለት እንታይ ምዃኑ ተረዳእ።",
  "home.card.quiz.title": "ፍርድኻ ፈትን",
  "home.card.quiz.body":
    "ዓሰርተ ሕቶታት ብቅልጡፍ መብርሂ፣ ሓደገኛ ኩነታት ቅድሚ ምብጻሑ ክትላመድ ትኽእል።",
  "home.card.support.title": "ዝተኣመነ ሓገዝ ድለ",
  "home.card.support.body":
    "ሽዱሽተ ናይ ሓገዝ መራኸቢ፣ ተረጋጊጹ ወይ ከም ዘይተረጋገጸ ብንጹር ዝተመልከተ፣ ቁጽሪ ስልኪ ዘለዎም።",
  "home.protect.kicker": "ብዲዛይን",
  "home.protect.title": "መንገደ ከመይ ይከላኸለልኪ",
  "home.protect.1.title": "ናጻ፣ ኩሉ ግዜ",
  "home.protect.1.body":
    "ወሃብ የለን፣ ምዝገባ የለን፣ ፕሪሚየም የለን። እቶም ትምህርትታት ምሉእ ፍርያት እዮም።",
  "home.protect.2.title": "ምዝገባ የለን",
  "home.protect.2.body":
    "ዝፍጠር የለን፣ ዝኣትዎ የለን። ገጽ ክፈትን ኣንብብን።",
  "home.protect.3.title": "ብዛዕባኺ ዝኾነ ኣይቕመጥን",
  "home.protect.3.body":
    "ምርጫ ቋንቋኺ ጥራይ እዩ ኣብ መሳርሒኺ ዝቕመጥ። ስም የለን፣ ታሪኽ የለን፣ ምክትታል የለን።",

  /* learn */
  "learn.title": "መሰረታት ተማሃር",
  "learn.sub":
    "ሽዱሽተ ሓጸርቲ ትምህርትታት። ሕጂ ሓደ ኣንብብ፣ ዘድልየኪ ግዜ ተመለሲ — ግዜ ኣይተደረትን፣ ዝቕመጥ የለን።",
  "learn.index": "ትምህርትታት",
  "learn.keyPoints": "ቀንዲ ነጥብታት",
  "learn.example": "ንኣብነት",
  "learn.exampleNote": "ንልምምድ ዝተጻሕፈ ሓሶት ኩነታት።",
  "learn.reminder": "ናይ ደሕንነት መዘኻኸሪ",
  "learn.related": "ዝቕጽል ኣንብብ",
  "learn.choose": "ትምህርቲ ምረጽ",
  "learn.minutes": "5 ደቒቕ ንባብ",
  "learn.back": "ኩሎም ትምህርትታት",
  "learn.disclaimer":
    "እዞም ትምህርትታት ሓፈሻዊ ትምህርቲ እዮም፣ ሕጋዊ ምኽሪ ኣይኮኑን። ንናትኪ ኩነታት ምስ ሰብ መዚ ስራሕ ወይ ዝተኣመነ ናይ ሓገዝ ኣገልግሎት ተዘራረቢ።",

  /* agency */
  "agency.title": "ኤጀንሲ ምርግጋጽ",
  "agency.sub":
    "ኣብ ናይ ኣብነት ዝርዝርና ስም ኤጀንሲ ወይ ከተማ ድለ፣ ይርከብ ድዩ፣ ናይ መንግስቲ መጠንቀቕታ ኣለዎ ድዩ ንምርኣይ።",
  "agency.placeholder": "ስም ኤጀንሲ ወይ ከተማ",
  "agency.search": "ድለ",
  "agency.clear": "ድለይ ኣጽሪ",
  "agency.showAll": "ኩሎም ናይ ኣብነት ኤጀንሲታት ኣርኢ",
  "agency.count": "ኤጀንሲታት ኣብ ናይ ኣብነት ዝርዝር",
  "agency.status.listed": "ዝተሓብረ",
  "agency.status.warning": "ናይ መንግስቲ መጠንቀቕታ",
  "agency.status.notfound": "ኣይተረኽበን",
  "agency.city": "ከተማ",
  "agency.destination": "ርሕቀት",
  "agency.updated": "last updated",
  "agency.disclaimer":
    "ናይ ኣብነት ዳታ — ናይ መንግስቲ ምዝገባ ኣይኮነን። ዘይርከብ ኤጀንሲ ውሳነ ደሕንነት ኣይኮነን፣ ዝተሓብረ ኤጀንሲ ዋሕስ ኣይኮነን።",

  /* quiz */
  "quiz.title": "ናይ ደሕንነት ፈተና",
  "quiz.sub":
    "ዓሰርተ ሕቶታት። ነፍሲ ወከፍ መልሲ ብሓጺር መብርሂ ይመጽእ፣ ጌጋ እኳ እንተኾነ የስምረኪ።",
  "quiz.questionLabel": "ሕቶ",
  "quiz.correct": "ትኽክል",
  "quiz.incorrect": "ኣይኮነን",
  "quiz.correctAnswer": "ትኽክለኛ መልሲ",
  "quiz.next": "ዝቕጽል ሕቶ",
  "quiz.finish": "ነጥበይ ርኣይ",
  "quiz.restart": "ደጊምካ ጀምር",
  "quiz.score": "ነጥብኺ",
  "quiz.result.high":
    "ድልዱል ትንበያ። ምልክታት መጠንቀቕታ ክትገልጺ ትኽእል ኢኺ — ሓቀኛ ዕድል ምስ መጸ እዞም ሕቶታት ዘክሪ።",
  "quiz.result.mid":
    "ጽቡቕ ጅማሮ። ነቶም ኣብ ታሕቲ ዘለዉ ትምህርትታት ዳግም ኣንብቢ — ነቶም ዝረኸብካዮም ዘጸገሙ ኩነታት ብትኽክል ይሽፍኑ።",
  "quiz.result.low":
    "ደጊምካ ምርኣይ ይግባእ። እዞም ኩነታት ከም ንቡር ክስምዑ ተገይሮም — ስለዚ እዮም ዝሰርሑ። ብዝተመኸሩ ትምህርትታት ጀምር።",
  "quiz.recommend": "ዝምከሩ ትምህርትታት",
  "quiz.noMisses": "ዝጠፍአ የለን — ኩሉ መልሲ ትኽክል ነይሩ።",

  /* support */
  "support.title": "መምርሒ ሓገዝ",
  "support.sub":
    "ናይ ኣብነት ዝርዝር እቲ ዘሎ ዝግባእ ዓይነታት ሓገዝ። ነፍሲ ወከፍ እታወ ክሳብ ስሙ ዝተጠቕሰ ገምጋም ምስ ሓቀኛ ምንጪ ክረጋገጽ ድማ «ኣይተረጋገጸን» ተብሎ ተምልኪቱ ኣሎ — ክሳብ ሕጂ ዋላ ሓደ ቁጽሪ ተሌፎን ኣይተሓተመን።",
  "support.verified": "ተረጋጊጹ",
  "support.unverified": "ኣይተረጋገጸን",
  "support.service": "ኣገልግሎት",
  "support.assistance": "ሓገዝ",
  "support.contact": "መራኸቢ",
  "support.location": "ቦታ",
  "support.verifiedOn": "ተፈቲሹ",
  "support.unverifiedNote":
    "ዝርዝር መራኸቢ ክሳብ ሕጂ ኣይተሓተመን። እዚ እታወ ቅድሚ ምጥቃምካ ናይ መንግስቲ መስመራት ኣረጋግጽ።",
  "support.disclaimer":
    "ናይ ኣብነት ዝርዝር ብዘይ ህያው ቁጽሪ መራኸቢ። ስማትን ኣገልግሎታትን ንኣብነት እዮም፤ ነፍሲ ወከፍ እታወ ቅድሚ ምጥቃሙ ብሰብ ክረጋገጽ ኣለዎ።",

  /* about */
  "about.title": "ብዛዕባ መንገደ",
  "about.lede":
    "መንገደ — ብአማርኛ \"ናተይ መንገዲ\" — ንሓደ ምኽንያት እዩ ዘሎ፦ ኣደታት ኢትዮጵያ ቅድሚ ምጉዓዝ፣ ምኽፋል ወይ ምፍራም ሰላማዊ ስራሕ እንታይ ከም ዝመስል ፍልጠት ክህልወን ይግባእ።",
  "about.audience.title": "ንመን እዩ",
  "about.audience.body":
    "ካብ 18-35 ዓመት ዝዕድሚአን ኣደታት ኣብ ኣዲስ ኣበባ፣ ኦሮሚያ፣ ኣምሓራ፣ ሲዳማ ን ደቡብ ዞባታት ንስራሕ ንምጉዓዝ ዝተዳለዋ።",

  /* privacy */
  "privacy.title": "ውልቃውነት",
  "privacy.lede": "መንገደ ብዛዕባኺ ውሑድ ንምፍላጥ ተሰሪሑ።",
  "privacy.1.title": "ኣካውንት የለን",
  "privacy.2.title": "ታሪኽ ተረፍ-መተር የለን",
  "privacy.3.title": "ምርጫ ቋንቋኺ ኣብ መሳርሒኺ ጥራይ",
  "privacy.4.title": "ትንተና የለን፣ ምክትታል የለን፣ መዘዋወሪ የለን",

  /* footer */
  "footer.blurb":
    "ንኣደታት ኣብ ኢትዮጵያ ስራሕ ንዝደልያ ናጻ፣ ውልቃዊ ናይ ትምህርቲ ኣብነት።",
  "footer.explore": "ኣስተውዕል",
  "footer.project": "ፕሮጀክት",
  "footer.disclaimer":
    "ንትምህርቲ ዝቐረበ ኣብነት። ናይ ኣብነት ዳታ ጥራይ — ናይ መንግስቲ ምዝገባ ኣይኮነን፣ ሕጋዊ ምኽሪ ኣይኮነን።",

  /* assistant */
  "assistant.open": "በርሃን ረዳኢ",
  "assistant.close": "ረዳኢ ዕጸው",
  "assistant.chat": "ዕላል",
  "assistant.drama": "ሬድዮ ድራማ",
  "assistant.placeholder": "ሕቶኺ ኣእቱ...",
  "assistant.send": "ስደ",
  "assistant.mic": "ድምጺ መልእኽቲ ቅዳሕ",
  "assistant.stop": "ደው",
  "assistant.play": "ኣዳምጽ",
  "assistant.thinking": "በርሃን ይሓስብ ኣሎ...",
  "assistant.offline":
    "ናይ AI ረዳኢ ኣብዚ ሰዓት ኣይርከብን። ብኡንባኡ ሓጺር ናይ ወጻኢ መስመር ደሕንነት መምርሒ ተጠቐም፦",
  "assistant.offlineNote":
    "ናይ AI ኣገልግሎት ሕጂ ተጠሚቑ ወይ ኣይርከብን። ስለዚ እዚ ብናይ AI መልሲ ኣብ ክንድኡ ሓጺር ናይ ወጻኢ መስመር ደሕንነት መምርሒ እዩ። እቲ ናጻ ኣገልግሎት ኣብ መንጎ ሕቶታት ክሳብ ሓደ ደቒቕ ዕረፍቲ ይሓትት።",
  "assistant.topic.agency": "ናይ ሓሶት ኤጀንሲ ዕድል",
  "assistant.topic.passport": "ፓስፖርት ምንጫው",
  "assistant.topic.help": "ሰላማዊ ሓገዝ ምድላይ",
  "assistant.generate": "ድራማ ፍጠር",
  "assistant.generating": "ድራማ ይጽሓፍ ኣሎ...",
  "assistant.transcript": "ጽሑፍ",
  "assistant.voice": "ድምጺ",
  "assistant.speed": "ፍጥነት",
  "assistant.pitch": "ቁመት ድምጺ",


};