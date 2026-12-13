// ignou-data.js — Complete IGNOU Syllabus, PYQs, Cheat Sheets & Mock Tests Database
const SESSIONS_24_26 = (code) => [
  { session: "June 2026", url: `https://www.ignou.ac.in/viewFile/ldd/qpjune2026/${code}.pdf` },
  { session: "Dec 2025",  url: `https://www.ignou.ac.in/viewFile/ldd/qpdec2025/${code}.pdf` },
  { session: "June 2025", url: `https://www.ignou.ac.in/viewFile/ldd/qpjune2025/${code}.pdf` },
  { session: "Dec 2024",  url: `https://www.ignou.ac.in/viewFile/ldd/downloads/${code}.pdf` }
];

const SESSIONS_ALL = (code, school) => [
  ...SESSIONS_24_26(code),
  { session: "June 2024", url: `https://webservices.ignou.ac.in/pre-question/Question%20Paper%20June%202024/${school}/${code}.pdf` },
  { session: "Dec 2023",  url: `https://webservices.ignou.ac.in/Pre-Question/Question%20Paper%20December%202023/${school}/${code}.pdf` },
  { session: "June 2023", url: `https://webservices.ignou.ac.in/pre-question/Question%20Paper%20June%202023/${school}/${code}.pdf` },
  { session: "Dec 2022",  url: `https://webservices.ignou.ac.in/pre-question/Question%20Paper%20December%202022/${school}/${code}.pdf` },
  { session: "June 2022", url: `https://webservices.ignou.ac.in/pre-question/Question%20Paper%20June%202022/${school}/${code}.pdf` }
];

const SESSIONS_22_26_NO_23 = (code, school) => [
  ...SESSIONS_24_26(code),
  { session: "Dec 2022",  url: `https://webservices.ignou.ac.in/pre-question/Question%20Paper%20December%202022/${school}/${code}.pdf` },
  { session: "June 2022", url: `https://webservices.ignou.ac.in/pre-question/Question%20Paper%20June%202022/${school}/${code}.pdf` }
];

const SUBJECTS = [
  // ==================== COMPULSORY / AECC / SEC / LANGUAGE ====================
  {
    code: "BEVAE-181", name: "Environmental Studies (AECC)", courses: ["BAG", "BCOMG", "BSCG"], pattern: "MCQ / OMR (50 Marks)",
    paidUrl: "https://topmate.io/examvault/2428756", paidLabel: "Buy Solved Master Pack (100 MCQs + Cheat Sheets) — ₹79",
    pyqs: SESSIONS_ALL("BEVAE-181", "SOH/BDP"),
    cheatsheet: [
      { title: "Aquatic Organisms (9/9 Exams)", body: "Neuston = air-water interface (unattached). Periphyton = attached to plant stems. Benthos = bottom of water mass." },
      { title: "Sludge Gas & Sulphur (6/9 Exams)", body: "Sludge gas = largely Methane. Main Sulphur reservoir = Soil & Sediments (Sedimentary cycle)." },
      { title: "Conventional vs Non-Conventional", body: "Atomic Energy & Fossil Fuels = Conventional. Solar, Wind, Biomass & Geothermal = Non-conventional." },
      { title: "In-Situ vs Ex-Situ Conservation", body: "In-situ = National Parks & Sanctuaries. Ex-situ = Seed Bank ('genetic insurance'), Zoos, Botanical Gardens." },
      { title: "Waste Treatment Methods", body: "Conditioning = Physical. Digestion, Composting & Lagooning = Biological. Nuclear waste = Underground disposal." },
      { title: "Indian Constitution & Environment", body: "Added in 1976 via 42nd Amendment Act under Article 48A and Article 51A." }
    ],
    mock: [
      { q: "Unattached aquatic organisms which live at the air-water interface are known as:", opts: ["Periphyton", "Plankton", "Neuston", "Nekton"], ans: 2, exp: "Neuston live at the air-water interface." },
      { q: "'Sludge gas' largely consists of:", opts: ["Carbon dioxide", "Sulphur dioxide", "Hydrogen sulphide", "Methane"], ans: 3, exp: "Anaerobic digestion of sewage sludge produces Methane." },
      { q: "Which one of the following is a conventional source of energy?", opts: ["Wind energy", "Atomic energy", "Solar energy", "Geothermal energy"], ans: 1, exp: "IGNOU classifies Atomic energy and Fossil fuels as conventional." },
      { q: "Biodiversity hotspots are regions of high:", opts: ["Productivity", "Endemism", "Alien species", "Uniform climate"], ans: 1, exp: "Hotspots are defined by high endemism." },
      { q: "Which one of the following is a physical treatment of hazardous waste?", opts: ["Conditioning", "Digestion", "Composting", "Lagooning"], ans: 0, exp: "Conditioning is physical; the other three are biological." },
      { q: "The main reservoir of sulphur in the biosphere is present in:", opts: ["Atmosphere", "Soil and sediments", "Volcanic eruptions", "Organisms"], ans: 1, exp: "Sulphur cycle is a sedimentary cycle (soil and sediments)." },
      { q: "The provision for environmental protection in our Constitution was made in:", opts: ["1972", "1974", "1976", "1986"], ans: 2, exp: "Added in 1976 via the 42nd Amendment Act (Art. 48A & 51A)." },
      { q: "Which ex-situ conservation method provides 'genetic insurance'?", opts: ["Tissue culture", "Seed bank", "Translocation", "Cloning"], ans: 1, exp: "Seed banks preserve genetic diversity off-site." },
      { q: "Using English-only material for non-English communities represents:", opts: ["Geographical inequity", "Social inequity", "Procedural inequity", "Economic inequity"], ans: 2, exp: "Language/access barriers are Procedural Inequity." },
      { q: "Invasive species in India which causes skin allergies is:", opts: ["Water hyacinth", "Sweet pea", "Congress weed", "Mesquite"], ans: 2, exp: "Congress weed (Parthenium) causes skin allergies." }
    ]
  },
  {
    code: "BEGAE-182", name: "English Communication Skills", courses: ["BAG", "BCOMG", "BSCG"], pattern: "Descriptive (50 Marks)",
    pyqs: SESSIONS_ALL("BEGAE-182", "SOH/BDP"),
    cheatsheet: [
      { title: "7 Cs of Communication", body: "Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous." },
      { title: "Non-Verbal Terms", body: "Kinesics (body language), Proxemics (space), Paralanguage (tone/pitch), Chronemics (time)." }
    ],
    mock: [
      { q: "Study of body language and gestures in communication is called:", opts: ["Proxemics", "Kinesics", "Semantics", "Chronemics"], ans: 1, exp: "Kinesics refers to body language and gestures." }
    ]
  },
  {
    code: "BHDAE-182", name: "Hindi Bhasha Aur Sampreshan", courses: ["BAG", "BCOMG", "BSCG"], pattern: "Descriptive (50 Marks)",
    pyqs: SESSIONS_ALL("BHDAE-182", "SOH/BDP"),
    cheatsheet: [
      { title: "Sampreshan ke Prakar", body: "Maukhik (Verbal), Likhit (Written), and Amaukhik (Non-verbal)." }
    ],
    mock: [
      { q: "In communication, 'Pratipushti' refers to:", opts: ["Channel", "Feedback", "Encoding", "Noise"], ans: 1, exp: "Pratipushti means Feedback." }
    ]
  },
  {
    code: "BEGLA-135", name: "English in Daily Life", courses: ["BAG", "BCOMG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_ALL("BEGLA-135", "SOH/BDP"),
    cheatsheet: [{ title: "Grammar & Composition", body: "Focus on reading comprehension, phrasal verbs, active/passive voice, and formal dialogues." }],
    mock: [{ q: "Which tense describes habitual actions or universal truths?", opts: ["Simple Present", "Present Continuous", "Past Perfect", "Future Continuous"], ans: 0, exp: "Simple Present tense is used for habits and general truths." }]
  },
  {
    code: "BEGLA-136", name: "English at the Workplace", courses: ["BAG", "BCOMG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_ALL("BEGLA-136", "SOH/BDP"),
    cheatsheet: [{ title: "Workplace Formats", body: "Cover letters, chronological vs functional CVs, formal memos, and meeting minutes." }],
    mock: [{ q: "A concise summary of a job applicant's education and work history is called:", opts: ["Memo", "Curriculum Vitae (CV)", "Agenda", "Circular"], ans: 1, exp: "A CV summarizes qualifications and professional experience." }]
  },
  {
    code: "BHDLA-135", name: "Hindi Bhasha: Vividh Prayog", courses: ["BAG", "BCOMG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_ALL("BHDLA-135", "SOH/BDP"),
    cheatsheet: [{ title: "Prayojanmulak Hindi", body: "Karyalayi Hindi (official correspondence), tippan (noting), and prarupan (drafting)." }],
    mock: [{ q: "Official noting on a government file in Hindi is called:", opts: ["Prarupan", "Tippan", "Anuvad", "Sankshepan"], ans: 1, exp: "Tippan refers to official file noting." }]
  },
  {
    code: "BHDLA-136", name: "Hindi Bhasha: Lekhan Kaushal", courses: ["BAG", "BCOMG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_ALL("BHDLA-136", "SOH/BDP"),
    cheatsheet: [{ title: "Lekhan Kaushal", body: "Nibandh (essay), patrachar (letter writing), samvad lekhan, and patrakarita." }],
    mock: [{ q: "Precis writing in Hindi is known as:", opts: ["Pallavan", "Sankshepan", "Tippan", "Bhashantar"], ans: 1, exp: "Sankshepan means precis or summary writing." }]
  },
  {
    code: "BEGG-171", name: "Media and Communication Skills", courses: ["BAG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("BEGG-171"),
    cheatsheet: [{ title: "Mass Media Pillars", body: "Print, Radio, Television, Cinema, and New/Digital Media scripting formats." }],
    mock: [{ q: "The inverted pyramid style is most commonly used in:", opts: ["Poetry", "News Reporting", "Radio Drama", "Screenplays"], ans: 1, exp: "News articles place the most vital facts (5Ws & 1H) in the lead paragraph." }]
  },
  {
    code: "BEGG-172", name: "Language and Linguistics", courses: ["BAG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("BEGG-172"),
    cheatsheet: [{ title: "Core Branches", body: "Phonetics (speech sounds), Phonology, Morphology (word structure), Syntax, Semantics." }],
    mock: [{ q: "The smallest unit of meaning in a language is a:", opts: ["Phoneme", "Morpheme", "Syllable", "Clause"], ans: 1, exp: "A morpheme is the smallest meaningful grammatical unit." }]
  },
  {
    code: "BANS-183", name: "Tourism Anthropology", courses: ["BAG"], pattern: "Descriptive (50 Marks)",
    pyqs: SESSIONS_24_26("BANS-183"),
    cheatsheet: [{ title: "Anthropology of Tourism", body: "Host-guest interaction, cultural commodification, heritage conservation, and ecotourism." }],
    mock: [{ q: "Tourism focused on responsible travel to natural areas conserving the environment is:", opts: ["Mass Tourism", "Ecotourism", "Medical Tourism", "Dark Tourism"], ans: 1, exp: "Ecotourism prioritizes conservation and local community welfare." }]
  },
  {
    code: "BANS-184", name: "Public Health and Epidemiology", courses: ["BAG"], pattern: "Descriptive (50 Marks)",
    pyqs: SESSIONS_24_26("BANS-184"),
    cheatsheet: [{ title: "Epidemiological Triad", body: "Agent + Host + Environment; Epidemic vs Endemic vs Pandemic." }],
    mock: [{ q: "A disease constantly present within a specific geographic population is called:", opts: ["Pandemic", "Endemic", "Sporadic", "Outbreak"], ans: 1, exp: "Endemic refers to constant baseline presence in a region." }]
  },
  {
    code: "BPCS-185", name: "Developing Emotional Competence", courses: ["BAG"], pattern: "Descriptive (50 Marks)",
    pyqs: SESSIONS_24_26("BPCS-185"),
    cheatsheet: [{ title: "Daniel Goleman's 5 EQ Pillars", body: "Self-awareness, Self-regulation, Motivation, Empathy, and Social Skills." }],
    mock: [{ q: "Who popularized the concept of Emotional Intelligence (EQ)?", opts: ["Sigmund Freud", "Daniel Goleman", "B.F. Skinner", "Carl Jung"], ans: 1, exp: "Daniel Goleman popularized Emotional Intelligence in 1995." }]
  },
  {
    code: "BPCS-186", name: "Managing Stress", courses: ["BAG"], pattern: "Descriptive (50 Marks)",
    pyqs: SESSIONS_24_26("BPCS-186"),
    cheatsheet: [{ title: "Hans Selye's GAS Model", body: "Alarm Reaction → Resistance Stage → Exhaustion Stage; Eustress vs Distress." }],
    mock: [{ q: "Positive stress that motivates performance is called:", opts: ["Distress", "Eustress", "Burnout", "Trauma"], ans: 1, exp: "Eustress is beneficial, motivating stress." }]
  },

  // ==================== BA / BAG CORE ====================
  {
    code: "BPSC-131", name: "Introduction to Political Theory", courses: ["BAG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_22_26_NO_23("BPSC-131", "SOSS/BDP"),
    cheatsheet: [{ title: "Isaiah Berlin", body: "Negative Liberty (freedom from interference) vs Positive Liberty (self-mastery)." }],
    mock: [{ q: "Who authored 'A Theory of Justice' (1971)?", opts: ["Isaiah Berlin", "John Rawls", "Karl Marx", "Robert Nozick"], ans: 1, exp: "John Rawls." }]
  },
  {
    code: "BPSC-132", name: "Indian Government and Politics", courses: ["BAG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_22_26_NO_23("BPSC-132", "SOSS/BDP"),
    cheatsheet: [{ title: "Rights vs DPSP", body: "Part III (Justiciable) vs Part IV (Non-justiciable principles)." }],
    mock: [{ q: "DPSP are in which Part of the Indian Constitution?", opts: ["Part II", "Part III", "Part IV", "Part V"], ans: 2, exp: "Part IV (Articles 36–51)." }]
  },
  {
    code: "BPSC-133", name: "Comparative Government and Politics", courses: ["BAG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("BPSC-133"),
    cheatsheet: [{ title: "Systems & Constitutions", body: "Parliamentary vs Presidential systems; Unitary vs Federal governments; Party systems." }],
    mock: [{ q: "Which country is the classic example of a Presidential form of government?", opts: ["United Kingdom", "India", "United States", "Japan"], ans: 2, exp: "The USA operates a strict separation-of-powers Presidential system." }]
  },
  {
    code: "BPSC-134", name: "Introduction to International Relations", courses: ["BAG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("BPSC-134"),
    cheatsheet: [{ title: "IR Theories", body: "Realism (Hans Morgenthau - power & national interest) vs Liberalism vs Constructivism; Cold War & NAM." }],
    mock: [{ q: "Who wrote 'Politics Among Nations' (key Realist text)?", opts: ["Hans Morgenthau", "Immanuel Kant", "Woodrow Wilson", "Francis Fukuyama"], ans: 0, exp: "Hans Morgenthau formulated Classical Realism." }]
  },
  {
    code: "BHIC-131", name: "History of India (Earliest Times to 300 CE)", courses: ["BAG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_22_26_NO_23("BHIC-131", "SOSS/BDP"),
    cheatsheet: [{ title: "Mauryan Sources", body: "Arthashastra (Kautilya), Indica (Megasthenes), Ashokan Edicts." }],
    mock: [{ q: "Who authored 'Indica'?", opts: ["Kautilya", "Megasthenes", "Fa-Hien", "Banabhatta"], ans: 1, exp: "Megasthenes." }]
  },
  {
    code: "BHIC-132", name: "History of India (c. 300 CE to 1206)", courses: ["BAG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("BHIC-132"),
    cheatsheet: [{ title: "Gupta & Early Medieval India", body: "Samudragupta's Prayag Prashasti, Indian Feudalism debate (R.S. Sharma), Pallavas & Cholas." }],
    mock: [{ q: "The Prayag Prashasti (Allahabad Pillar Inscription) was composed by:", opts: ["Kalidasa", "Harishena", "Banabhatta", "Ravikirti"], ans: 1, exp: "Harishena was the court poet of Samudragupta." }]
  },
  {
    code: "BHIC-133", name: "History of India (c. 1206 to 1707)", courses: ["BAG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("BHIC-133"),
    cheatsheet: [{ title: "Delhi Sultanate & Mughals", body: "Iqta system, Alauddin Khalji's market reforms, Akbar's Mansabdari & Sulh-i-Kul, Bhakti & Sufi movements." }],
    mock: [{ q: "The Mansabdari system in the Mughal Empire was introduced by:", opts: ["Babur", "Akbar", "Shah Jahan", "Aurangzeb"], ans: 1, exp: "Akbar institutionalized the Mansabdari ranking system." }]
  },
  {
    code: "BHIC-134", name: "History of India (1707 to 1950)", courses: ["BAG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("BHIC-134"),
    cheatsheet: [{ title: "Modern India Milestones", body: "1857 Revolt, Permanent/Ryotwari/Mahalwari settlements, Non-Cooperation, Civil Disobedience & Quit India." }],
    mock: [{ q: "Permanent Settlement of Bengal (1793) was introduced by:", opts: ["Lord Cornwallis", "Thomas Munro", "Lord Dalhousie", "Warren Hastings"], ans: 0, exp: "Lord Cornwallis introduced the Zamindari/Permanent Settlement in 1793." }]
  },
  {
    code: "BSOC-131", name: "Introduction to Sociology", courses: ["BAG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_22_26_NO_23("BSOC-131", "SOSS/BDP"),
    cheatsheet: [{ title: "Founding Fathers", body: "Auguste Comte, Emile Durkheim, Max Weber, Karl Marx." }],
    mock: [{ q: "Who is regarded as the Father of Sociology?", opts: ["Max Weber", "Auguste Comte", "Emile Durkheim", "Herbert Spencer"], ans: 1, exp: "Auguste Comte." }]
  },
  {
    code: "BSOC-132", name: "Sociology of India", courses: ["BAG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("BSOC-132"),
    cheatsheet: [{ title: "Indian Social Structure", body: "Caste (Varna vs Jati, M.N. Srinivas's Sanskritisation), Kinship, Village studies, Tribe & Religion." }],
    mock: [{ q: "Who coined the sociological concept of 'Sanskritisation'?", opts: ["G.S. Ghurye", "M.N. Srinivas", "Andre Beteille", "Louis Dumont"], ans: 1, exp: "M.N. Srinivas introduced Sanskritisation and Dominant Caste." }]
  },
  {
    code: "BSOC-133", name: "Sociological Theories", courses: ["BAG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("BSOC-133"),
    cheatsheet: [{ title: "Classical Thinkers", body: "Marx (Historical Materialism), Durkheim (Division of Labour & Suicide), Weber (Protestant Ethic & Bureaucracy)." }],
    mock: [{ q: "Emile Durkheim's study 'Suicide' demonstrated the role of:", opts: ["Genetics", "Social Integration & Regulation", "Climate", "Income alone"], ans: 1, exp: "Durkheim linked suicide rates to social integration and regulation." }]
  },
  {
    code: "BSOC-134", name: "Methods of Sociological Enquiry", courses: ["BAG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("BSOC-134"),
    cheatsheet: [{ title: "Research Methodology", body: "Positivism vs Interpretivism, Participant Observation, Questionnaire, Interview & Sampling." }],
    mock: [{ q: "In-depth ethnographic fieldwork living with a community is known as:", opts: ["Survey", "Participant Observation", "Content Analysis", "Experiment"], ans: 1, exp: "Participant observation is central to ethnographic research." }]
  },
  {
    code: "BEGC-131", name: "Individual and Society", courses: ["BAG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_ALL("BEGC-131", "SOH/BDP"),
    cheatsheet: [{ title: "Exam Structure", body: "Intro + 3 Body Paragraphs + Conclusion for essays; left-aligned formal letters." }],
    mock: [{ q: "Which voice is preferred in formal reports?", opts: ["Passive Voice", "Exclamatory", "Slang", "Casual"], ans: 0, exp: "Passive voice maintains objectivity." }]
  },
  {
    code: "BEGC-132", name: "Selections From Indian Writing: Cultural Diversity", courses: ["BAG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_ALL("BEGC-132", "SOH/BDP"),
    cheatsheet: [{ title: "Key Themes", body: "Bhakti poetry, Dalit literature, Partition narratives, and regional translations into English." }],
    mock: [{ q: "Mulk Raj Anand, R.K. Narayan, and Raja Rao are known as the:", opts: ["Modernist Poets", "Founding Trio of Indian English Fiction", "Romantic Trio", "Victorian Essayists"], ans: 1, exp: "They pioneered Indian writing in English in the 1930s." }]
  },
  {
    code: "BECC-131", name: "Principles of Microeconomics-I", courses: ["BAG"], pattern: "Descriptive + Graphs (100 Marks)",
    pyqs: SESSIONS_24_26("BECC-131"),
    cheatsheet: [{ title: "Demand, Supply & Elasticity", body: "Law of Demand, Price Elasticity (Ed = %ΔQ / %ΔP), Indifference Curves & Consumer Equilibrium." }],
    mock: [{ q: "When price elasticity of demand is greater than 1, demand is:", opts: ["Inelastic", "Elastic", "Unitary", "Perfectly inelastic"], ans: 1, exp: "Ed > 1 indicates elastic demand." }]
  },
  {
    code: "BECC-132", name: "Principles of Microeconomics-II", courses: ["BAG"], pattern: "Descriptive + Graphs (100 Marks)",
    pyqs: SESSIONS_24_26("BECC-132"),
    cheatsheet: [{ title: "Market Structures", body: "Perfect Competition (P = MC), Monopoly (MR = MC), Monopolistic Competition & Oligopoly." }],
    mock: [{ q: "A firm maximizes profit at the output level where:", opts: ["TR = TC", "MR = MC", "AR = AC", "P = AVC"], ans: 1, exp: "Marginal Revenue equals Marginal Cost (with MC rising)." }]
  },
  {
    code: "BPAC-131", name: "Perspectives on Public Administration", courses: ["BAG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("BPAC-131"),
    cheatsheet: [{ title: "Administrative Thinkers", body: "Woodrow Wilson (Politics-Administration Dichotomy), Max Weber (Bureaucracy), Elton Mayo (Human Relations)." }],
    mock: [{ q: "Who is considered the father of Public Administration as an academic discipline?", opts: ["Max Weber", "Woodrow Wilson", "Herbert Simon", "Luther Gulick"], ans: 1, exp: "Woodrow Wilson's 1887 essay launched Public Administration." }]
  },
  {
    code: "BPAC-132", name: "Administrative Thinkers", courses: ["BAG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("BPAC-132"),
    cheatsheet: [{ title: "Decision & Motivation", body: "Herbert Simon (Bounded Rationality), Chester Barnard (Zone of Indifference), Abraham Maslow." }],
    mock: [{ q: "Herbert Simon introduced the concept of:", opts: ["Scientific Management", "Bounded Rationality", "Ideal Bureaucracy", "Theory X & Y"], ans: 1, exp: "Simon argued administrators 'satisfice' under bounded rationality." }]
  },
  {
    code: "BPCC-131", name: "Foundations of Psychology", courses: ["BAG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("BPCC-131"),
    cheatsheet: [{ title: "Learning & Memory", body: "Pavlov (Classical Conditioning), Skinner (Operant Conditioning), Atkinson-Shiffrin Memory Model." }],
    mock: [{ q: "Classical conditioning was discovered by:", opts: ["B.F. Skinner", "Ivan Pavlov", "Albert Bandura", "Jean Piaget"], ans: 1, exp: "Ivan Pavlov discovered classical conditioning." }]
  },
  {
    code: "BPCC-132", name: "Introduction to Social Psychology", courses: ["BAG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("BPCC-132"),
    cheatsheet: [{ title: "Social Influence", body: "Attitudes, Cognitive Dissonance (Festinger), Conformity (Asch), Obedience (Milgram) & Groupthink." }],
    mock: [{ q: "The theory of Cognitive Dissonance was proposed by:", opts: ["Solomon Asch", "Leon Festinger", "Stanley Milgram", "Philip Zimbardo"], ans: 1, exp: "Leon Festinger proposed Cognitive Dissonance in 1957." }]
  },

  // ==================== B.COM / BCOMG CORE ====================
  {
    code: "BCOC-131", name: "Financial Accounting", courses: ["BCOMG"], pattern: "Theory + Numericals (100 Marks)",
    pyqs: SESSIONS_24_26("BCOC-131"),
    cheatsheet: [{ title: "Accounting Equation", body: "Assets = Liabilities + Capital." }, { title: "SLM Formula", body: "(Cost − Scrap) ÷ Useful Life." }],
    mock: [{ q: "Under which method does book value never hit zero?", opts: ["SLM", "WDV", "Annuity", "Depletion"], ans: 1, exp: "WDV reduces a fixed % of the remaining balance." }]
  },
  {
    code: "BCOC-132", name: "Business Organisation & Management", courses: ["BCOMG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("BCOC-132"),
    cheatsheet: [{ title: "Business Forms", body: "Sole Proprietorship, Partnership, Joint Stock Company, Cooperative, LLP." }],
    mock: [{ q: "Which form enjoys Perpetual Succession?", opts: ["Sole Proprietorship", "Partnership", "Joint Stock Company", "HUF"], ans: 2, exp: "Joint Stock Company." }]
  },
  {
    code: "BCOC-133", name: "Business Law", courses: ["BCOMG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("BCOC-133"),
    cheatsheet: [{ title: "Section 10 (Contract Act 1872)", body: "Offer + Acceptance, Free Consent, Competent Parties, Lawful Consideration." }],
    mock: [{ q: "An agreement enforceable by law is a:", opts: ["Promise", "Contract", "Offer", "Void agreement"], ans: 1, exp: "Section 2(h) of the Indian Contract Act." }]
  },
  {
    code: "BCOC-134", name: "Business Mathematics & Statistics", courses: ["BCOMG"], pattern: "Numerical (100 Marks)",
    pyqs: SESSIONS_24_26("BCOC-134"),
    cheatsheet: [{ title: "Empirical Relation", body: "Mode = 3(Median) − 2(Mean)." }],
    mock: [{ q: "Which index satisfies both Time & Factor Reversal tests?", opts: ["Laspeyres", "Paasche", "Fisher's Ideal Index", "Bowley's"], ans: 2, exp: "Fisher's Ideal Index." }]
  },
  {
    code: "BCOC-135", name: "Company Law", courses: ["BCOMG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("BCOC-135"),
    cheatsheet: [{ title: "Companies Act, 2013", body: "MOA vs AOA, Doctrine of Ultra Vires, Indoor Management, AGM & Board Meetings." }],
    mock: [{ q: "Which document defines a company's scope of powers and external constitution?", opts: ["Articles of Association", "Memorandum of Association", "Prospectus", "Share Certificate"], ans: 1, exp: "The Memorandum of Association (MOA) sets the company's charter." }]
  },
  {
    code: "BCOC-136", name: "Income Tax Law and Practice", courses: ["BCOMG"], pattern: "Theory + Numericals (100 Marks)",
    pyqs: SESSIONS_24_26("BCOC-136"),
    cheatsheet: [{ title: "5 Heads of Income", body: "Salary, House Property, PGBP, Capital Gains, and Income from Other Sources; Residential Status." }],
    mock: [{ q: "Standard deduction available under the head 'Income from House Property' (Sec 24a) is:", opts: ["20% of NAV", "30% of NAV", "40% of NAV", "50% of NAV"], ans: 1, exp: "30% of Net Annual Value (NAV) is allowed under Section 24(a)." }]
  },
  {
    code: "BCOC-137", name: "Corporate Accounting", courses: ["BCOMG"], pattern: "Theory + Numericals (100 Marks)",
    pyqs: SESSIONS_24_26("BCOC-137"),
    cheatsheet: [{ title: "Corporate Accounts", body: "Issue & Forfeiture of Shares, Redemption of Preference Shares, Amalgamation (AS-14) & Holding Companies." }],
    mock: [{ q: "Accounting Standard dealing with Accounting for Amalgamations is:", opts: ["AS-2", "AS-10", "AS-14", "AS-26"], ans: 2, exp: "AS-14 governs Accounting for Amalgamations." }]
  },
  {
    code: "BCOC-138", name: "Cost Accounting", courses: ["BCOMG"], pattern: "Theory + Numericals (100 Marks)",
    pyqs: SESSIONS_24_26("BCOC-138"),
    cheatsheet: [{ title: "Cost Sheet & EOQ", body: "Prime Cost → Works Cost → Cost of Production → Total Cost; EOQ = √(2AO / C)." }],
    mock: [{ q: "Prime Cost is the sum of:", opts: ["Direct Material + Direct Labour + Direct Expenses", "Factory Overhead + Admin Overhead", "Fixed Cost + Variable Cost", "Opening Stock + Purchases"], ans: 0, exp: "Prime Cost comprises all direct costs." }]
  },
  {
    code: "BCOS-183", name: "Computer Application in Business", courses: ["BCOMG"], pattern: "Descriptive (50 Marks)",
    pyqs: SESSIONS_24_26("BCOS-183"),
    cheatsheet: [{ title: "Business IT Tools", body: "ERP systems, Tally accounting vouchers, MS Excel financial functions (NPV, IRR, PMT) & e-commerce." }],
    mock: [{ q: "Which Excel function calculates the equated monthly installment (EMI) for a loan?", opts: ["NPV", "IRR", "PMT", "FV"], ans: 2, exp: "PMT calculates periodic loan payments." }]
  },
  {
    code: "BCOS-184", name: "E-Commerce", courses: ["BCOMG"], pattern: "Descriptive (50 Marks)",
    pyqs: SESSIONS_24_26("BCOS-184"),
    cheatsheet: [{ title: "E-Commerce Models", body: "B2B, B2C, C2C, C2B; Digital Signatures, SSL/TLS encryption, UPI & Payment Gateways." }],
    mock: [{ q: "Transactions conducted directly between consumers (e.g., OLX, eBay) belong to:", opts: ["B2B", "B2C", "C2C", "G2C"], ans: 2, exp: "Consumer-to-Consumer (C2C)." }]
  },
  {
    code: "BCOE-141", name: "Principles of Marketing", courses: ["BCOMG"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("BCOE-141"),
    cheatsheet: [{ title: "4 Ps & Product Life Cycle", body: "Product, Price, Place, Promotion; PLC stages: Introduction, Growth, Maturity, Decline." }],
    mock: [{ q: "Dividing a broad market into distinct subsets of consumers is called:", opts: ["Positioning", "Market Segmentation", "Targeting", "Branding"], ans: 1, exp: "Market segmentation groups buyers with shared needs." }]
  },
  {
    code: "BCOE-142", name: "Management Accounting", courses: ["BCOMG"], pattern: "Theory + Numericals (100 Marks)",
    pyqs: SESSIONS_24_26("BCOE-142"),
    cheatsheet: [{ title: "CVP & Ratios", body: "Break-Even Point = Fixed Cost ÷ P/V Ratio; Current Ratio = Current Assets ÷ Current Liabilities." }],
    mock: [{ q: "At the Break-Even Point (BEP), total contribution equals:", opts: ["Variable Cost", "Fixed Cost", "Net Profit", "Sales"], ans: 1, exp: "At BEP, Contribution = Fixed Cost (zero profit, zero loss)." }]
  },

  // ==================== BCA CORE ====================
  {
    code: "BCS-011", name: "Computer Basics & PC Software", courses: ["BCA"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_ALL("BCS-011", "SOCIS/BCA"),
    cheatsheet: [{ title: "OSI 7 Layers", body: "Physical → Data Link → Network → Transport → Session → Presentation → Application." }],
    mock: [{ q: "Which OSI layer handles IP addressing?", opts: ["Data Link", "Network", "Transport", "Session"], ans: 1, exp: "Network Layer (Layer 3)." }]
  },
  {
    code: "BCS-012", name: "Basic Mathematics", courses: ["BCA"], pattern: "Numerical (100 Marks)",
    pyqs: SESSIONS_ALL("BCS-012", "SOCIS/BCA"),
    cheatsheet: [{ title: "Matrix Inverse", body: "A⁻¹ = adj(A) / |A|, exists only when |A| ≠ 0." }],
    mock: [{ q: "A square matrix A is invertible iff |A| is:", opts: ["0", "Not equal to 0", "1", "Negative"], ans: 1, exp: "Non-singular matrices have |A| ≠ 0." }]
  },
  {
    code: "MCS-011", name: "Problem Solving & Programming (C)", courses: ["BCA"], pattern: "Coding + Theory (100 Marks)",
    pyqs: SESSIONS_ALL("MCS-011", "SOCIS/BCA"),
    cheatsheet: [{ title: "Pointers in C", body: "'&' returns memory address; '*' dereferences a pointer." }],
    mock: [{ q: "In C, which operator returns the memory address?", opts: ["*", "&", "->", "%"], ans: 1, exp: "The '&' operator." }]
  },
  {
    code: "MCS-012", name: "Computer Organisation & Assembly Language", courses: ["BCA"], pattern: "Descriptive + Numericals (100 Marks)",
    pyqs: SESSIONS_ALL("MCS-012", "SOCIS/BCA"),
    cheatsheet: [{ title: "Digital Logic & 8086", body: "K-Maps, Flip-Flops (SR, JK, D), Addressing Modes, Cache Mapping & 8086 Registers." }],
    mock: [{ q: "Which flip-flop eliminates the indeterminate state of an SR flip-flop?", opts: ["D Flip-Flop", "JK Flip-Flop", "T Flip-Flop", "Master-Slave"], ans: 1, exp: "JK flip-flop toggles when both inputs are 1." }]
  },
  {
    code: "BCS-031", name: "Programming in C++", courses: ["BCA"], pattern: "Coding + Theory (100 Marks)",
    pyqs: SESSIONS_ALL("BCS-031", "SOCIS/BCA"),
    cheatsheet: [{ title: "OOP Pillars", body: "Encapsulation, Abstraction, Inheritance, Polymorphism (Virtual Functions & Operator Overloading)." }],
    mock: [{ q: "Runtime polymorphism in C++ is achieved using:", opts: ["Function Overloading", "Virtual Functions", "Inline Functions", "Friend Functions"], ans: 1, exp: "Virtual functions resolve calls at runtime via vtable." }]
  },
  {
    code: "BCS-040", name: "Statistical Techniques", courses: ["BCA"], pattern: "Numerical (50 Marks)",
    pyqs: SESSIONS_ALL("BCS-040", "SOCIS/BCA"),
    cheatsheet: [{ title: "Poisson Distribution", body: "Mean = Variance = λ." }],
    mock: [{ q: "For a Poisson distribution, Mean and Variance are:", opts: ["Equal", "Zero", "Mean > Variance", "Unrelated"], ans: 0, exp: "Both equal λ." }]
  },
  {
    code: "BCS-041", name: "Fundamentals of Computer Networks", courses: ["BCA"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_ALL("BCS-041", "SOCIS/BCA"),
    cheatsheet: [{ title: "TCP/IP & Routing", body: "TCP vs UDP, Subnetting, CSMA/CD, Distance Vector vs Link State Routing, DNS & HTTP." }],
    mock: [{ q: "Which transport layer protocol is connectionless and unreliable?", opts: ["TCP", "UDP", "FTP", "SMTP"], ans: 1, exp: "UDP is lightweight and connectionless." }]
  },
  {
    code: "BCS-042", name: "Introduction to Algorithm Design", courses: ["BCA"], pattern: "Descriptive + Analysis (50 Marks)",
    pyqs: SESSIONS_ALL("BCS-042", "SOCIS/BCA"),
    cheatsheet: [{ title: "Time Complexities", body: "Binary Search O(log n), Merge Sort O(n log n), Quick Sort avg O(n log n), Dijkstra & Kruskal." }],
    mock: [{ q: "What is the worst-case time complexity of Merge Sort?", opts: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], ans: 1, exp: "Merge Sort guarantees O(n log n) in all cases." }]
  },
  {
    code: "MCS-021", name: "Data and File Structures", courses: ["BCA"], pattern: "Coding + Theory (100 Marks)",
    pyqs: SESSIONS_ALL("MCS-021", "SOCIS/BCA"),
    cheatsheet: [{ title: "Trees, Graphs & Sorting", body: "Stack (LIFO), Queue (FIFO), AVL Tree rotations, BFS/DFS traversals, B-Trees & Hashing." }],
    mock: [{ q: "Which data structure is used for Breadth-First Search (BFS) of a graph?", opts: ["Stack", "Queue", "Priority Queue", "Linked List"], ans: 1, exp: "BFS uses a FIFO Queue." }]
  },
  {
    code: "MCS-023", name: "Introduction to Database Management Systems", courses: ["BCA"], pattern: "Descriptive + SQL (100 Marks)",
    pyqs: SESSIONS_ALL("MCS-023", "SOCIS/BCA"),
    cheatsheet: [{ title: "Normalization & ACID", body: "1NF, 2NF, 3NF, BCNF; ACID properties (Atomicity, Consistency, Isolation, Durability); SQL Joins." }],
    mock: [{ q: "Which normal form removes transitive functional dependencies?", opts: ["1NF", "2NF", "3NF", "4NF"], ans: 2, exp: "Third Normal Form (3NF) eliminates transitive dependencies." }]
  },

  // ==================== MBA & M.COM CORE ====================
  {
    code: "MMPC-001", name: "Management Functions & Org Processes", courses: ["MBA"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("MMPC-001"),
    cheatsheet: [{ title: "PODSCORB", body: "Planning, Organizing, Directing, Staffing, Coordinating, Reporting, Budgeting." }],
    mock: [{ q: "Who is the Father of Scientific Management?", opts: ["Henry Fayol", "F.W. Taylor", "Max Weber", "Elton Mayo"], ans: 1, exp: "F.W. Taylor." }]
  },
  {
    code: "MMPC-002", name: "Human Resource Management", courses: ["MBA"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("MMPC-002"),
    cheatsheet: [{ title: "Job Description vs Specification", body: "Description = Duties of the job; Specification = Skills required in the person." }],
    mock: [{ q: "Which appraisal collects feedback from peers, managers, and clients?", opts: ["MBO", "360-Degree Appraisal", "Ranking", "Checklist"], ans: 1, exp: "360-Degree Appraisal." }]
  },
  {
    code: "MMPC-003", name: "Business Environment", courses: ["MBA"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("MMPC-003"),
    cheatsheet: [{ title: "Macro Policy & Trade", body: "PESTLE analysis, Monetary & Fiscal Policy, Balance of Payments, WTO & FDI policy." }],
    mock: [{ q: "Repo rate and CRR in India are regulated by:", opts: ["SEBI", "RBI", "NITI Aayog", "Finance Commission"], ans: 1, exp: "The Reserve Bank of India (RBI) manages monetary policy instruments." }]
  },
  {
    code: "MMPC-004", name: "Accounting for Managers", courses: ["MBA"], pattern: "Theory + Numericals (100 Marks)",
    pyqs: SESSIONS_24_26("MMPC-004"),
    cheatsheet: [{ title: "Financial Statement Analysis", body: "Balance Sheet, Cash Flow Statement (AS-3), Ratio Analysis, Marginal Costing & Budgeting." }],
    mock: [{ q: "Cash flows in AS-3 are classified into Operating, Investing, and:", opts: ["Taxing", "Financing Activities", "Auditing", "Deferred Activities"], ans: 1, exp: "AS-3 divides cash flows into Operating, Investing, and Financing activities." }]
  },
  {
    code: "MMPC-005", name: "Quantitative Analysis for Managerial Applications", courses: ["MBA"], pattern: "Numerical (100 Marks)",
    pyqs: SESSIONS_24_26("MMPC-005"),
    cheatsheet: [{ title: "Decision & Probability", body: "Probability distributions, Hypothesis testing (z, t, chi-square), Linear Programming & Forecasting." }],
    mock: [{ q: "Rejecting a true null hypothesis is known as:", opts: ["Type I Error (α)", "Type II Error (β)", "Sampling Bias", "Standard Error"], ans: 0, exp: "Type I error occurs when a true H₀ is wrongly rejected." }]
  },
  {
    code: "MMPC-006", name: "Marketing Management", courses: ["MBA"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("MMPC-006"),
    cheatsheet: [{ title: "STP & Marketing Mix", body: "Segmentation, Targeting, Positioning; BCG Matrix (Stars, Cash Cows, Question Marks, Dogs)." }],
    mock: [{ q: "In the BCG Matrix, high market share in a low-growth industry represents:", opts: ["Stars", "Cash Cows", "Dogs", "Question Marks"], ans: 1, exp: "Cash Cows generate steady cash flow in mature markets." }]
  },
  {
    code: "MCO-01", name: "Organisation Theory & Behaviour", courses: ["MCOM"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("MCO-01"),
    cheatsheet: [{ title: "Herzberg's Theory", body: "Hygiene factors prevent dissatisfaction; Motivators create job satisfaction." }],
    mock: [{ q: "In Herzberg's theory, salary is classified as:", opts: ["Motivator", "Hygiene Factor", "Self-actualizer", "Intrinsic"], ans: 1, exp: "Hygiene Factor." }]
  },
  {
    code: "MCO-03", name: "Research Methodology & Statistical Analysis", courses: ["MCOM"], pattern: "Theory + Numericals (100 Marks)",
    pyqs: SESSIONS_24_26("MCO-03"),
    cheatsheet: [{ title: "Research Design & Testing", body: "Probability vs Non-Probability Sampling, Scaling techniques, Correlation, Regression & ANOVA." }],
    mock: [{ q: "Stratified Random Sampling is a type of:", opts: ["Non-probability sampling", "Probability sampling", "Convenience sampling", "Snowball sampling"], ans: 1, exp: "Every stratum unit has a known, non-zero selection probability." }]
  },
  {
    code: "MCO-04", name: "Business Environment", courses: ["MCOM"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("MCO-04"),
    cheatsheet: [{ title: "PESTLE", body: "Political, Economic, Social, Technological, Legal, Environmental." }],
    mock: [{ q: "LPG economic reforms in India were introduced in:", opts: ["1985", "1991", "1995", "2000"], ans: 1, exp: "July 1991." }]
  },
  {
    code: "MCO-05", name: "Accounting for Managerial Decisions", courses: ["MCOM"], pattern: "Theory + Numericals (100 Marks)",
    pyqs: SESSIONS_24_26("MCO-05"),
    cheatsheet: [{ title: "Managerial Control", body: "Standard Costing & Variance Analysis, Responsibility Accounting, Zero-Base Budgeting & Transfer Pricing." }],
    mock: [{ q: "In Zero-Base Budgeting (ZBB), every budget cycle starts from:", opts: ["Previous year's actuals", "A zero base (fresh justification)", "5% inflation increment", "Fixed overhead only"], ans: 1, exp: "ZBB requires justifying every expense from scratch each period." }]
  }
];
