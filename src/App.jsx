import { useState, useCallback } from "react";

const ca1Questions = [
  { q: "Babangida created which two parties?", options: ["SDP & NRC", "UPN & NPP", "NCNC & AG", "NPC & NEPU"], answer: 0, explain: "Babangida created SDP (Social Democratic Party) and NRC (National Republican Convention) for the Third Republic transition." },
  { q: "What event in 1995 led to Nigeria's international isolation during Abacha's rule?", options: ["June 12 protests", "Execution of Ken Saro-Wiwa", "Arrest of Abiola", "Coup attempt"], answer: 1, explain: "Ken Saro-Wiwa, activist and writer, was executed by the Abacha regime in November 1995, causing global outrage and Nigeria's suspension from the Commonwealth." },
  { q: "Who conducted the 1998 electoral process for the Fourth Republic?", options: ["INEC under Justice Ephraim Akpata", "NEC under Babangida", "NEPC under Abacha", "Federal Government"], answer: 0, explain: "INEC (Independent National Electoral Commission) under Justice Ephraim Akpata organized the transition elections that brought in the Fourth Republic." },
  { q: "How many political parties were registered for the 2003 elections?", options: ["25", "30", "35", "40"], answer: 0, explain: "25 political parties were registered for the 2003 general elections." },
  { q: "Who were the first set of Nigerian newspaper publishers?", options: ["Hausa elites", "Yoruba chiefs", "Liberated African émigrés", "British administrators"], answer: 2, explain: "The earliest Nigerian newspaper publishers were Liberated African émigrés — freed slaves who returned to West Africa and brought printing knowledge." },
  { q: "When did sectional undercurrents first appear in the Nigerian press?", options: ["1922", "1923", "1930", "1940"], answer: 1, explain: "1923 saw the first clear sectional/ethnic undercurrents in the Nigerian press, linked to emerging political party activity." },
  { q: "How many legislative council seats were allocated for Lagos in 1923?", options: ["One", "Two", "Three", "Four"], answer: 2, explain: "Under the 1922 Clifford Constitution, Lagos was allocated three elective seats in the Legislative Council." },
  { q: "Who founded the West African Pilot in 1937?", options: ["Herbert Macaulay", "Obafemi Awolowo", "Dr. Nnamdi Azikiwe", "Anthony Enahoro"], answer: 2, explain: "Dr. Nnamdi Azikiwe (Zik) founded the West African Pilot in 1937 as a nationalist newspaper advocating for independence." },
  { q: "The Nigerian Tribune was founded by _____", options: ["Herbert Macaulay", "Obafemi Awolowo", "Dr. Nnamdi Azikiwe", "Anthony Enahoro"], answer: 1, explain: "The Nigerian Tribune (1949) was founded by Obafemi Awolowo, not Azikiwe. Azikiwe founded the West African Pilot (1937)." },
  { q: "Which NCNC leaders were mentioned as top figures?", options: ["Azikiwe and Awolowo", "Macaulay and Azikiwe", "Balewa and Awolowo", "Enahoro and Azikiwe"], answer: 1, explain: "Herbert Macaulay and Nnamdi Azikiwe were the key founders and top figures of the NCNC (1944)." },
  { q: "What action enhanced NCNC's popularity in 1945?", options: ["Publishing new newspapers", "Holding Lagos rally", "Forming a coalition with A.G.", "Supporting general strike"], answer: 3, explain: "NCNC's support for the 1945 General Strike greatly boosted its popularity among Nigerian workers and the public." },
  { q: "What was the effect of the 1945 Lagos municipal elections?", options: ["Reduced ethnic rivalry", "Intensified ethnic antipathy", "Merged political parties", "Dissolved NCNC"], answer: 1, explain: "The 1945 Lagos municipal elections intensified ethnic antipathy rather than fostering unity." },
  { q: "Which three regions were created from 1948 to 1954?", options: ["North, South, Central", "North, East, West", "East, West, Mid-West", "Lagos, Kano, Ibadan"], answer: 1, explain: "The three main regions created were North, East, and West — the foundation of Nigeria's federal structure." },
  { q: "_______ declared in 1947 that 'Nigeria is not a nation'?", options: ["Dr. Nnamdi Azikiwe", "Anthony Enahoro", "Obafemi Awolowo", "Herbert Macaulay"], answer: 2, explain: "Obafemi Awolowo made the famous declaration that 'Nigeria is not a nation. It is a mere geographical expression.' in 1947." },
  { q: "When was the Zikist Movement inaugurated?", options: ["1944", "1945", "1946", "1948"], answer: 2, explain: "The Zikist Movement was inaugurated in 1946 as a radical nationalist youth movement inspired by Azikiwe's ideology." },
  { q: "_______ and ______ was the twin-goal of Nigerian nationalism?", options: ["Option 1 and political rivalry", "Self-government and regional autonomy", "Independence and national unity", "Ethnic dominance and colonial collaboration"], answer: 2, explain: "The twin goals of Nigerian nationalism were Independence from Britain and National Unity among Nigeria's diverse peoples." },
  { q: "What alliance was formed to prevent NCNC from forming central government in 1954?", options: ["NCNC + NEPU", "AG + NPC", "AG + NCNC", "NPC + NEPU"], answer: 1, explain: "The Action Group (AG) and Northern People's Congress (NPC) formed an alliance to prevent NCNC from dominating the central government." },
  { q: "When did Western and Eastern regions gain full internal self-government?", options: ["1954", "1955", "1957", "1959"], answer: 2, explain: "Western and Eastern regions gained full internal self-government in 1957. The North followed in 1959." },
  { q: "When did Nigeria witness its first military coup?", options: ["29 July, 1966", "15 January, 1966", "1 January, 1966", "27 May, 1967"], answer: 1, explain: "Nigeria's first military coup occurred on January 15, 1966, led by Major Chukwuma Kaduna Nzeogwu." },
  { q: "Who became Nigeria's first military Head of State?", options: ["Yakubu Gowon", "Murtala Muhammed", "Johnson Aguiyi-Ironsi", "Olusegun Obasanjo"], answer: 2, explain: "General Johnson Aguiyi-Ironsi became Nigeria's first military Head of State after the January 15, 1966 coup." },
  { q: "Who led the Biafran forces after Ojukwu fled to Abidjan?", options: ["Yakubu Gowon", "Philip Effiong", "Murtala Muhammed", "Obafemi Awolowo"], answer: 1, explain: "Brigadier Philip Effiong took command after Ojukwu fled and formally surrendered to Gowon on January 15, 1970." },
  { q: "Which decree did Aguiyi-Ironsi promulgate in May 1966?", options: ["Unification Decree 24", "State Creation Decree", "Electoral Decree 19", "Military Administration Decree"], answer: 0, explain: "Aguiyi-Ironsi promulgated the Unification Decree 24 in May 1966, abolishing the federal structure — a major trigger for the counter-coup." },
  { q: "When did the counter-coup against Ironsi occur?", options: ["29 July, 1966", "15 January, 1966", "1 August, 1966", "27 May, 1967"], answer: 0, explain: "The counter-coup against Aguiyi-Ironsi occurred on July 29, 1966, led by Northern officers including T.Y. Danjuma." },
  { q: "Who led the second military coup?", options: ["Johnson Aguiyi-Ironsi", "Yakubu Gowon", "Murtala Muhammed, T.Y. Danjuma, Martin Adamu", "Obafemi Awolowo"], answer: 2, explain: "The July 29, 1966 counter-coup was led by a group including Murtala Muhammed, T.Y. Danjuma, and Martin Adamu." },
  { q: "When did Yakubu Gowon become Head of State?", options: ["29 July, 1966", "1 August, 1966", "15 January, 1966", "27 May, 1967"], answer: 0, explain: "Yakubu Gowon became Head of State on July 29, 1966, following the counter-coup against Ironsi." },
  { q: "Where was the first military meeting held outside Nigeria?", options: ["Accra, Ghana", "Lagos, Nigeria", "Abidjan, Ivory Coast", "Nairobi, Kenya"], answer: 0, explain: "The Aburi Accord meeting was held in Accra, Ghana in January 1967 — the first major military meeting held outside Nigeria." },
  { q: "When did Gowon create twelve states?", options: ["15 January, 1966", "27 May, 1967", "1 August, 1966", "6 July, 1967"], answer: 1, explain: "Gowon created 12 states on May 27, 1967, just before the Civil War began, to undercut Biafra's claim to represent all Eastern peoples." },
  { q: "When did the Nigerian Civil War begin?", options: ["6 July, 1967", "27 May, 1967", "30 May, 1967", "15 January, 1966"], answer: 2, explain: "The Civil War began on July 6, 1967. Biafra declared independence on May 30, 1967." },
  { q: "Who accepted Biafra's surrender in 1970?", options: ["Philip Effiong", "Olusegun Obasanjo", "Yakubu Gowon", "Obafemi Awolowo"], answer: 2, explain: "Yakubu Gowon, as Head of State and Commander-in-Chief, accepted Biafra's formal surrender on January 15, 1970." },
  { q: "What major reform did Murtala Muhammed introduce?", options: ["Civil service purge", "Structural Adjustment Programme", "Universal Primary Education", "National Youth Service Corps"], answer: 0, explain: "Murtala Muhammed is known for a sweeping civil service purge, dismissing thousands of corrupt or inefficient public servants." },
  { q: "How many states were created by Murtala Muhammed in February 1976?", options: ["12", "19", "21", "7"], answer: 3, explain: "Murtala Muhammed created 7 new states in February 1976, bringing the total from 12 to 19 states." },
  { q: "Who was the head of the Interim National Government set up on 26th August, 1993?", options: ["Chief Ernest Shonekan", "General Sani Abacha", "General Abdusalam Abubakar", "General Yakubu Gowon"], answer: 0, explain: "Chief Ernest Shonekan headed the Interim National Government (ING) after Babangida's resignation on August 26, 1993." },
  { q: "The acronym INEC stands for", options: ["Independent Nigerian Electoral Commission", "International Nigerian Election Council", "Independent National Electoral Commission", "Independent Nigerian Election Corporation"], answer: 2, explain: "INEC = Independent National Electoral Commission, Nigeria's electoral management body." },
  { q: "Chief Olusegun Obasanjo became the Civilian President of Nigeria on the platform of which party?", options: ["Peoples Redemption Party", "Peoples Democratic Party", "Action Congress of Nigeria", "Action Group"], answer: 1, explain: "Obasanjo won the 1999 presidential election on the platform of the Peoples Democratic Party (PDP)." },
  { q: "Bronze casting was peculiar to which culture in Pre-colonial Nigeria?", options: ["Ife", "Benin", "Nok", "Ijebu"], answer: 1, explain: "The Benin Kingdom was most famous for its advanced bronze casting tradition, producing the world-renowned Benin Bronzes." },
  { q: "Which of the following is NOT part of the layered systems found in Pre and early modern Nigerian market systems?", options: ["Regional Fairs", "Local Daily Stalls", "Long-distance redistribution trade", "International Commerce"], answer: 3, explain: "International Commerce was NOT part of the traditional layered market system. The layers were Local Daily Stalls, Regional Fairs, and Long-distance redistribution trade." },
  { q: "Which of the following is NOT part of informal financial arrangements in indigenous Nigerian market systems?", options: ["Loan schemes", "Merchant credit", "Forward Contracts", "Rotational savings"], answer: 3, explain: "Rotational savings (esusu/ajo) IS an indigenous arrangement. Forward Contracts were NOT part of traditional informal financial systems." },
  { q: "Which ethnic group adopted the four-days periodic market system?", options: ["Igbo", "Yoruba", "Hausa", "Nupe"], answer: 1, explain: "The Yoruba adopted the four-day periodic market system tied to their four-day week (Ojo Ose, etc.)." },
  { q: "The macro policy shocks of the 1980s affected local markets and traders in what way?", options: ["Exposed them to international market", "Changed price structures and exposed local producers to cheaper products", "Led to extension of credit facilities", "Led to abolition of indigenous market systems"], answer: 1, explain: "SAP and related shocks changed price structures and flooded local markets with cheaper imported products, hurting local producers." },
  { q: "Which of the following was NOT adopted by local market institutions in reacting to macro policy interventions?", options: ["Cooperative purchasing", "Shared warehousing", "Price monitoring", "Monopolization of trade output"], answer: 3, explain: "Monopolization of trade output was NOT a coping strategy. Local markets instead used cooperative purchasing, shared warehousing, and price monitoring." },
];

const ca2Questions = [
  { q: "The reconstruction of the human past is classified into which two main periods?", options: ["Modern and Ancient", "Prehistory and History", "Stone and Iron Ages", "Medieval and Renaissance"], answer: 1, explain: "Human past = Prehistory (before writing) and History (after writing)." },
  { q: "Which of the following marks the beginning of recorded history?", options: ["Use of metals", "Appearance of agriculture", "Invention of writing", "Domestication of animals"], answer: 2, explain: "Recorded/written history begins with the invention of writing, around 3100 BC in Mesopotamia." },
  { q: "Which of the following tools was first made by early humans?", options: ["Iron spear", "Bronze dagger", "Stone implement", "Wooden arrow"], answer: 2, explain: "Stone implements were the earliest tools made by humans." },
  { q: "The stage of human evolution believed to have mastered fire is known as?", options: ["Homo sapiens", "Homo erectus", "Australopithecus", "Neanderthal"], answer: 1, explain: "Homo erectus is credited with mastering fire, about 1 million years ago." },
  { q: "The earliest humans to live in Africa were known as", options: ["Cro-Magnons", "Homo habilis", "Australopithecines", "Neanderthals"], answer: 2, explain: "Australopithecines like Lucy are among the earliest known humans in Africa." },
  { q: "The first agricultural revolution began during period?", options: ["Bronze Age", "Neolithic Age", "Iron Age", "Paleolithic Age"], answer: 1, explain: "The Neolithic Age saw the first agricultural revolution." },
  { q: "The first metal widely used by humans was", options: ["Gold", "Bronze", "Iron", "Copper"], answer: 3, explain: "Copper was the first metal widely used by humans." },
  { q: "The transition from stone to metal tools marked the beginning of", options: ["Agricultural Age", "Civilization", "Religious revolution", "Industrial era"], answer: 1, explain: "The transition from stone to metal tools marks the beginning of civilization." },
  { q: "The Egyptian writing system is called", options: ["Cuneiform", "Hieroglyphics", "Pictographs", "Runic script"], answer: 1, explain: "Egyptian writing = Hieroglyphics." },
  { q: "The fall of Meroe was largely due to", options: ["Famine", "Overpopulation", "Roman invasion", "Decline in trade and invasion"], answer: 3, explain: "Meroe Kush fell due to decline in trade routes and invasions, particularly from the Axumite Kingdom." },
  { q: "NOA stands for", options: ["National Occupation Agency", "Nigerian Orientation Agency", "National Orientation Agency", "National Orientation Administration"], answer: 2, explain: "NOA = National Orientation Agency." },
  { q: "Which Decree established the Petroleum Trust Fund?", options: ["Decree No. 4", "Decree No. 25 of 1994", "Decree No. 30 of 1995", "Decree No. 4 of 1984"], answer: 1, explain: "The PTF was established by Decree No. 25 of 1994 under the Abacha regime." },
  { q: "Which was NOT part of the mandates of the Petroleum Trust Fund?", options: ["Road and Road Transportation", "Education", "Health", "Foreign Direct Investment"], answer: 3, explain: "Foreign Direct Investment was NOT a PTF mandate." },
  { q: "The first Chairman of the Petroleum Trust Fund was", options: ["Major Gen. Muhammadu Buhari", "Murtala Mohammed", "Lt. Colonel Yakubu Gowon", "Lt. Col. Ojukwu"], answer: 0, explain: "Major General Muhammadu Buhari was the first Chairman of the PTF." },
  { q: "The June 12th, 1993 General elections was conducted under whose regime?", options: ["General Ibrahim Babangida", "Major Gen. Aguiyi Ironsi", "General Sani Abacha", "Gen. Abdusalam Abubakar"], answer: 0, explain: "The June 12, 1993 election was conducted under General Ibrahim Babangida, who later annulled it." },
  { q: "The winner of the June 12th 1993 elections was from which political party?", options: ["Peoples Democratic Party", "Social Democratic Party", "Peoples Redemption Party", "All Nigerian Peoples Party"], answer: 1, explain: "MKO Abiola won under the Social Democratic Party (SDP)." },
  { q: "NADECO stands for", options: ["National Democratic Coalition", "National Development Cooperation", "National Defence Corporation", "National Development Coalition"], answer: 0, explain: "NADECO = National Democratic Coalition." },
  { q: "When did General Ibrahim Babangida resign his position as Head of State?", options: ["June, 1993", "August, 1993", "October, 1993", "September, 1993"], answer: 1, explain: "Babangida stepped down in August 1993, handing over to the ING under Shonekan." },
  { q: "Nigeria's fourth Republic started from", options: ["1999", "1979", "1966", "1984"], answer: 0, explain: "The Fourth Republic began on May 29, 1999." },
  { q: "What does EFCC stand for", options: ["Emergency Financial Crimes Commission", "Education and Finance Committee", "Economic and Financial Crimes Commission", "Economic and Fraudulent Crimes Commission"], answer: 2, explain: "EFCC = Economic and Financial Crimes Commission." },
  { q: "EFCC was established in whose administration", options: ["President Olusegun Obasanjo", "President Goodluck Jonathan", "President Yaradua", "President Muhammadu Buhari"], answer: 0, explain: "The EFCC was established in 2003 under President Olusegun Obasanjo's administration." },
  { q: "The Electoral Reform Committee by President Yaradua was headed by", options: ["Justice Mohammed Uwais", "Justice Idris Kutigi", "Justice Mohammed Adoke", "Justice Gani Fawehinmi"], answer: 0, explain: "The Uwais Committee was headed by Justice Mohammed Uwais under President Yaradua." },
  { q: "Which of the following was NOT prioritized by President Muhammadu Buhari's administration?", options: ["Anti-corruption", "Economic Diversification", "Security Sector Reform", "Wealth creation"], answer: 3, explain: "Buhari's key priorities were Security, Anti-corruption, and Economic Diversification. Wealth creation was NOT a priority." },
  { q: "Which is NOT among the challenges to democratic growth in Nigeria?", options: ["Electoral violence and irregularities", "Ethno-religious Tensions", "High level of morality", "Political corruption and godfatherism"], answer: 2, explain: "High level of morality is NOT a challenge; it would be a benefit." },
  { q: "NEEDS stands for", options: ["National Economic Empowerment and Development Strategy", "National Emergency and Economic Dependency Structure", "Nigerian Education and Employment Development Strategy", "National Employment and Education Development Strategy"], answer: 0, explain: "NEEDS = National Economic Empowerment and Development Strategy." },
  { q: "When did the Federal Government officially designate June 12th as Democracy Day in Nigeria?", options: ["2018", "2017", "2015", "2019"], answer: 3, explain: "President Buhari officially declared June 12 as Democracy Day in 2019." },
  { q: "Which government Agency is tasked with the preservation of Nigeria's tangible and intangible heritage?", options: ["National Commission for Museums and Monuments", "Ministry of Culture and Tourism", "National Orientation Agency", "National Art Theatre"], answer: 0, explain: "NCMM preserves Nigeria's cultural heritage." },
  { q: "Which Nigerian festival is recognized as a UNESCO World Heritage Event?", options: ["Sango Festival", "Oloojo Festival", "Osun Osogbo Festival", "Egungun Festival"], answer: 2, explain: "The Osun-Osogbo Sacred Grove and its festival is UNESCO World Heritage." },
  { q: "CSOs means", options: ["Civil Strategy Orientation", "Civil Society Organizations", "Criminal and similar offence", "Chief Security Officers"], answer: 1, explain: "CSOs = Civil Society Organizations." },
  { q: "The Jos crisis in Plateau state largely stems from", options: ["Fight for sovereignty", "Ethno-religious and political tensions between Indigenous groups and Fulani Herders", "Fight for National cake", "Secessionist struggle"], answer: 1, explain: "The Jos crisis is rooted in ethno-religious and political tensions between indigenous Plateau communities and Fulani herders." },
  { q: "Farmers-Herders clash usually emanate from", options: ["Conflict over control of land and water resources", "Conflict over constitutional rights", "Conflicts over oil resources", "Conflict over political relationship"], answer: 0, explain: "Farmer-herder conflicts are fundamentally about land and water grazing routes vs farmland." },
  { q: "Gender Studies is an offshoot of Women Studies of the", options: ["1960s", "1970s", "1980s", "1990s"], answer: 1, explain: "Gender Studies emerged from Women's Studies in the 1970s." },
  { q: "Gender Studies has NOT gained attention in which field?", options: ["Sociology", "Anthropology", "Communication Arts", "Natural Sciences"], answer: 3, explain: "Natural Sciences has been the least receptive to Gender Studies." },
  { q: "_____ is a function or role which a male or female assumes because of their basic psychological or anatomical differences.", options: ["Gender", "Sex", "Sex roles", "Gender Roles"], answer: 1, explain: "This describes Sex roles, based on biological/anatomical differences." },
  { q: "A set of behaviours socially defined as appropriate for one's sex is", options: ["Sex roles", "Gender roles", "Gender duties", "Gender Responsibilities"], answer: 1, explain: "Behaviours that are socially defined as appropriate are Gender roles." },
  { q: "_____ is the lens through which an individual perceives reality", options: ["Culture", "Memory", "Identity", "Heritage"], answer: 0, explain: "Culture is described as the lens through which individuals perceive reality." },
  { q: "_____ is a person's sexual orientation, preferences and benefits accorded to males and females.", options: ["Sexism", "Gender", "Sex", "Sexuality"], answer: 3, explain: "Sexuality refers to sexual orientation, preferences, and the benefits/rights accorded based on sex." },
  { q: "_____ is the fairness in representation, participation and benefits afforded to males and females.", options: ["Gender Equality", "Feminism", "Gender Equity", "Sexual freedom"], answer: 2, explain: "Gender Equity means fairness in representation and participation based on needs." },
  { q: "_____ is a social system that privileges men over women.", options: ["Patriarchy", "Matriarchy", "Male chauvinism", "Alpha Male syndrome"], answer: 0, explain: "Patriarchy is the social system where men hold primary power and privilege over women." },
  { q: "_____ is a systematic way in which social structures harm or disadvantage individuals.", options: ["Gender-Based Violence", "Structural Violence", "Communal Violence", "Inter-communal conflict"], answer: 1, explain: "Structural violence is harm caused by social structures and institutions." },
];

const allQuestions = [...ca1Questions.map(q => ({ ...q, source: "CA1" })), ...ca2Questions.map(q => ({ ...q, source: "CA2" }))];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function App() {
  const [mode, setMode] = useState("home");
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [filter, setFilter] = useState("all");
  const [wrongOnly, setWrongOnly] = useState([]);
  const [showReviewIndex, setShowReviewIndex] = useState(0);

  const startQuiz = useCallback((filterType) => {
    let pool = allQuestions;
    if (filterType === "ca1") pool = ca1Questions.map(q => ({ ...q, source: "CA1" }));
    if (filterType === "ca2") pool = ca2Questions.map(q => ({ ...q, source: "CA2" }));
    if (filterType === "wrong" && wrongOnly.length > 0) pool = wrongOnly;
    setFilter(filterType);
    setQuestions(shuffle(pool));
    setCurrent(0);
    setSelected(null);
    setConfirmed(false);
    setAnswers([]);
    setMode("quiz");
  }, [wrongOnly]);

  const handleSelect = (idx) => {
    if (!confirmed) setSelected(idx);
  };

  const handleConfirm = () => {
    if (selected === null) return;
    const correct = selected === questions[current].answer;
    setAnswers(prev => [...prev, { q: questions[current], selected, correct }]);
    setConfirmed(true);
  };

  const handleNext = () => {
    if (current + 1 >= questions.length) {
      const wrong = answers.filter(a => !a.correct).map(a => a.q);
      setWrongOnly(wrong);
      setMode("results");
    } else {
      setCurrent(c => c + 1);
      setSelected(null);
      setConfirmed(false);
    }
  };

  const score = answers.filter(a => a.correct).length;
  const total = answers.length;
  const pct = total > 0 ? Math.round((score / questions.length) * 100) : 0;
  const q = questions[current];
  const progress = questions.length > 0 ? (current / questions.length) * 100 : 0;

  const styles = {
    bg: {
      minHeight: "100vh",
      background: "#0a0f1e",
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "center",
      padding: "24px 16px",
      fontFamily: "Georgia, serif",
    },
    card: {
      width: "100%",
      maxWidth: 560,
      background: "#0f172a",
      border: "1px solid #1e293b",
      borderRadius: 16,
      padding: "28px 24px",
      boxShadow: "0 0 60px rgba(59,130,246,0.08)",
    },
    badge: {
      display: "inline-block",
      background: "#1e293b",
      color: "#64748b",
      fontSize: 11,
      fontFamily: "Courier New, monospace",
      letterSpacing: "0.1em",
      padding: "3px 10px",
      borderRadius: 6,
      marginBottom: 16,
      textTransform: "uppercase",
    },
    title: {
      color: "#f1f5f9",
      fontSize: 32,
      fontWeight: 700,
      margin: "0 0 8px 0",
      lineHeight: 1.2,
    },
    accent: { color: "#f59e0b" },
    sub: {
      color: "#64748b",
      fontSize: 14,
      margin: "0 0 28px 0",
      fontFamily: "sans-serif",
    },
    btnGroup: { display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 },
    btnPrimary: {
      background: "#f59e0b",
      color: "#0a0f1e",
      border: "none",
      borderRadius: 10,
      padding: "14px 20px",
      fontSize: 15,
      fontWeight: 700,
      cursor: "pointer",
      fontFamily: "sans-serif",
    },
    btnSecondary: {
      background: "transparent",
      color: "#94a3b8",
      border: "1px solid #334155",
      borderRadius: 10,
      padding: "12px 20px",
      fontSize: 14,
      cursor: "pointer",
      fontFamily: "sans-serif",
    },
    btnWrong: {
      background: "transparent",
      color: "#f87171",
      border: "1px solid #7f1d1d",
      borderRadius: 10,
      padding: "12px 20px",
      fontSize: 14,
      cursor: "pointer",
      fontFamily: "sans-serif",
    },
    btnQuit: {
      background: "transparent",
      color: "#475569",
      border: "1px solid #1e293b",
      borderRadius: 10,
      padding: "12px 16px",
      fontSize: 15,
      cursor: "pointer",
    },
    tipBox: {
      background: "#0c1931",
      border: "1px solid #1e3a5f",
      borderRadius: 10,
      padding: "14px 16px",
      color: "#7dd3fc",
      fontSize: 13,
      lineHeight: 1.6,
      fontFamily: "sans-serif",
    },
    sourcePill: {
      display: "inline-block",
      background: "#1e293b",
      color: "#94a3b8",
      fontSize: 11,
      fontFamily: "Courier New, monospace",
      padding: "3px 10px",
      borderRadius: 20,
      letterSpacing: "0.05em",
    },
    progressBar: {
      height: 3,
      background: "#1e293b",
      borderRadius: 99,
      marginBottom: 24,
      overflow: "hidden",
    },
    progressFill: {
      height: "100%",
      background: "#f59e0b",
      borderRadius: 99,
      transition: "width 0.4s ease",
    },
    qText: {
      color: "#e2e8f0",
      fontSize: 16,
      lineHeight: 1.7,
      marginBottom: 20,
      fontFamily: "sans-serif",
    },
    option: {
      border: "1px solid #334155",
      borderRadius: 10,
      padding: "12px 16px",
      marginBottom: 8,
      fontSize: 14,
      lineHeight: 1.5,
      transition: "all 0.15s",
      fontFamily: "sans-serif",
      userSelect: "none",
    },
    explainBox: {
      background: "#0c1931",
      border: "1px solid #1e3a5f",
      borderRadius: 10,
      padding: "14px 16px",
      color: "#93c5fd",
      fontSize: 13,
      lineHeight: 1.7,
      marginTop: 4,
      fontFamily: "sans-serif",
    },
    scoreCircle: { textAlign: "center", margin: "16px 0 8px" },
    scoreNum: { color: "#f59e0b", fontSize: 64, fontWeight: 700, lineHeight: 1 },
    scoreDen: { color: "#475569", fontSize: 28 },
    pctBar: {
      height: 8,
      background: "#1e293b",
      borderRadius: 99,
      overflow: "hidden",
      margin: "12px 0 6px",
    },
    pctFill: { height: "100%", borderRadius: 99, transition: "width 0.6s ease" },
    pctLabel: {
      color: "#64748b",
      fontSize: 14,
      textAlign: "center",
      fontFamily: "sans-serif",
      marginBottom: 24,
    },
  };

  if (mode === "home") {
    return (
      <div style={styles.bg}>
        <div style={styles.card}>
          <div style={styles.badge}>GST 112</div>
          <h1 style={styles.title}>
            Exam Prep<br />
            <span style={styles.accent}>Quiz Mode</span>
          </h1>
          <p style={styles.sub}>80 questions · CA1 + CA2 · Nigerian History, Politics & Social Studies</p>
          <div style={styles.btnGroup}>
            <button style={styles.btnPrimary} onClick={() => startQuiz("all")}>All 80 Questions</button>
            <button style={styles.btnSecondary} onClick={() => startQuiz("ca1")}>CA1 Only 40 Qs</button>
            <button style={styles.btnSecondary} onClick={() => startQuiz("ca2")}>CA2 Only 40 Qs</button>
            {wrongOnly.length > 0 && <button style={styles.btnWrong} onClick={() => startQuiz("wrong")}>Retry Wrong {wrongOnly.length} Qs</button>}
          </div>
          <div style={styles.tipBox}>
            <strong>Exam tip:</strong> Focus on abbreviations NADECO, NEEDS, EFCC, NOA, INEC, key dates, and the gender terms — these are high-frequency question areas.
          </div>
          <div
  style={{
    marginTop: 18,
    padding: "14px 16px",
    borderRadius: 14,
    border: "1px solid #1e3a5f",
    background: "linear-gradient(180deg, #0c1931 0%, #0b1220 100%)",
    fontFamily: "sans-serif",
  }}
>
  <div style={{ textAlign: "center", marginBottom: 12 }}>
    <div style={{ color: "#e2e8f0", fontSize: 14, fontWeight: 700 }}>
      Join our study community
    </div>
    <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 4 }}>
      Follow for more Study materials and updates
    </div>
  </div>

  <div
    style={{
      display: "flex",
      justifyContent: "center",
      gap: 12,
      flexWrap: "wrap",
    }}
  >
    <a
      href="https://t.me/psychchzz"
      target="_blank"
      rel="noreferrer"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "10px 14px",
        borderRadius: 12,
        border: "1px solid #1e3a5f",
        background: "#0f172a",
        color: "#7dd3fc",
        textDecoration: "none",
        fontSize: 14,
        fontWeight: 600,
      }}
    >
      <span style={{ fontSize: 16 }}>✈️</span>
      Telegram
    </a>

    <a
      href="https://x.com/@MadaraWeb3Ghost"
      target="_blank"
      rel="noreferrer"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "10px 14px",
        borderRadius: 12,
        border: "1px solid #1e3a5f",
        background: "#0f172a",
        color: "#93c5fd",
        textDecoration: "none",
        fontSize: 14,
        fontWeight: 600,
      }}
    >
      <span style={{ fontSize: 16 }}>𝕏</span>
      X
    </a>
  </div>
</div>
        </div>
      </div>
    );
  }

  if (mode === "results") {
    const grade = pct >= 75 ? "Excellent!" : pct >= 55 ? "Getting there!" : "Keep drilling!";
    return (
      <div style={styles.bg}>
        <div style={styles.card}>
          <div style={styles.badge}>Results</div>
          <h2 style={styles.title}>{grade}</h2>
          <div style={styles.scoreCircle}>
            <span style={styles.scoreNum}>{score}</span><span style={styles.scoreDen}>/{questions.length}</span>
          </div>
          <div style={styles.pctBar}>
            <div style={{ ...styles.pctFill, width: `${pct}%`, background: pct >= 75 ? "#22c55e" : pct >= 55 ? "#f59e0b" : "#ef4444" }} />
          </div>
          <p style={styles.pctLabel}>{pct}% correct</p>
          <div style={styles.btnGroup}>
            <button style={styles.btnPrimary} onClick={() => setMode("home")}>Home</button>
            <button style={styles.btnSecondary} onClick={() => startQuiz(filter)}>Retry Same Set</button>
            {wrongOnly.length > 0 && <button style={styles.btnWrong} onClick={() => startQuiz("wrong")}>Drill Wrong {wrongOnly.length}</button>}
            <button style={{ ...styles.btnSecondary, borderColor: "#a78bfa", color: "#a78bfa" }} onClick={() => { setShowReviewIndex(0); setMode("review"); }}>Review Answers</button>
          </div>
        </div>
      </div>
    );
  }

  if (mode === "review") {
    const item = answers[showReviewIndex];
    return (
      <div style={styles.bg}>
        <div style={styles.card}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={styles.badge}>Review</div>
            <span style={{ color: "#94a3b8", fontSize: 13 }}>{showReviewIndex + 1} / {answers.length}</span>
          </div>
          <div style={{ ...styles.sourcePill, background: item.correct ? "#14532d" : "#450a0a", color: item.correct ? "#86efac" : "#fca5a5" }}>
            {item.correct ? "Correct" : "Wrong"} · {item.q.source}
          </div>
          <p style={styles.qText}>{item.q.q}</p>
          <div>
            {item.q.options.map((opt, i) => {
              let bg = "transparent";
              let border = "#334155";
              let color = "#94a3b8";
              if (i === item.q.answer) {
                bg = "#14532d";
                border = "#22c55e";
                color = "#86efac";
              } else if (i === item.selected && !item.correct) {
                bg = "#450a0a";
                border = "#ef4444";
                color = "#fca5a5";
              }
              return (
                <div key={i} style={{ ...styles.option, background: bg, borderColor: border, color: color }}>
                  <span style={{ marginRight: 10, opacity: 0.5 }}>{["A", "B", "C", "D"][i]}.</span>{opt}
                </div>
              );
            })}
          </div>
          <div style={styles.explainBox}><strong>Explanation:</strong> {item.q.explain}</div>
          <div style={{ ...styles.btnGroup, marginTop: 14 }}>
            <button style={styles.btnSecondary} onClick={() => setShowReviewIndex(i => Math.max(0, i - 1))} disabled={showReviewIndex === 0}>Prev</button>
            {showReviewIndex < answers.length - 1 ? (
              <button style={styles.btnPrimary} onClick={() => setShowReviewIndex(i => i + 1)}>Next</button>
            ) : null}
            <button style={styles.btnPrimary} onClick={() => setMode("results")}>Back to Results</button>
          </div>
        </div>
      </div>
    );
  }

  if (!q) return null;

  return (
    <div style={styles.bg}>
      <div style={styles.card}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <div style={styles.sourcePill}>{q.source}</div>
          <span style={{ color: "#94a3b8", fontSize: 13 }}>{current + 1} / {questions.length}</span>
        </div>
        <div style={styles.progressBar}>
          <div style={{ ...styles.progressFill, width: `${progress}%` }} />
        </div>
        <p style={styles.qText}>{q.q}</p>
        <div style={{ marginBottom: 20 }}>
          {q.options.map((opt, i) => {
            let bg = "transparent";
            let border = "#334155";
            let color = "#cbd5e1";
            if (selected === i && !confirmed) {
              bg = "#1e3a5f";
              border = "#3b82f6";
              color = "#93c5fd";
            }
            if (confirmed) {
              if (i === q.answer) {
                bg = "#14532d";
                border = "#22c55e";
                color = "#86efac";
              } else if (i === selected && selected !== q.answer) {
                bg = "#450a0a";
                border = "#ef4444";
                color = "#fca5a5";
              }
            }
            return (
              <div
                key={i}
                style={{ ...styles.option, background: bg, borderColor: border, color, cursor: confirmed ? "default" : "pointer" }}
                onClick={() => handleSelect(i)}
              >
                <span style={{ marginRight: 10, opacity: 0.5 }}>{["A", "B", "C", "D"][i]}.</span>{opt}
              </div>
            );
          })}
        </div>
        {confirmed && (
          <div style={styles.explainBox}>
            <strong>{selected === q.answer ? "Correct!" : "Wrong."}</strong> {q.explain}
          </div>
        )}
        <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
          {!confirmed ? (
            <button style={{ ...styles.btnPrimary, flex: 1, opacity: selected === null ? 0.4 : 1 }} onClick={handleConfirm} disabled={selected === null}>
              Confirm Answer
            </button>
          ) : (
            <button style={styles.btnPrimary} onClick={handleNext}>
              {current + 1 === questions.length ? "See Results" : "Next"}
            </button>
          )}
          <button style={styles.btnQuit} onClick={() => setMode("home")}>Quit</button>
        </div>
      </div>
    </div>
  );
}