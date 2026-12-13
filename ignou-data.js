// ignou-data.js — Complete 100-Subject IGNOU Syllabus, PYQs, Cheat Sheets & Mock Tests Database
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
    cheatsheet: [{ title: "Sampreshan ke Prakar", body: "Maukhik (Verbal), Likhit (Written), and Amaukhik (Non-verbal)." }],
    mock: [{ q: "In communication, 'Pratipushti' refers to:", opts: ["Channel", "Feedback", "Encoding", "Noise"], ans: 1, exp: "Pratipushti means Feedback." }]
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

  // ==================== B.SC / BSCG CORE (PHYSICS, CHEMISTRY, MATHS, BOTANY, ZOOLOGY) ====================
  {
    code: "BPHCT-131", name: "Mechanics (B.Sc Physics)", courses: ["BSCG"], pattern: "Theory + Numericals (50 Marks)",
    pyqs: SESSIONS_24_26("BPHCT-131"),
    cheatsheet: [{ title: "Mechanics Core", body: "Conservation of Angular Momentum, Moment of Inertia (I = Σmr²), Kepler's Laws & Special Relativity." }],
    mock: [{ q: "Moment of inertia of a solid cylinder of mass M and radius R about its own axis is:", opts: ["MR²", "½ MR²", "⅖ MR²", "⅔ MR²"], ans: 1, exp: "I = ½ MR² for a solid cylinder about its longitudinal axis." }]
  },
  {
    code: "BPHCT-133", name: "Electricity and Magnetism (B.Sc Physics)", courses: ["BSCG"], pattern: "Theory + Numericals (50 Marks)",
    pyqs: SESSIONS_24_26("BPHCT-133"),
    cheatsheet: [{ title: "Maxwell's Equations & Gauss Law", body: "∮ E·dA = Q/ε₀; Biot-Savart Law; Faraday's Law of Electromagnetic Induction; LCR Resonance." }],
    mock: [{ q: "Gauss's law in electrostatics relates electric flux to:", opts: ["Magnetic field", "Enclosed electric charge", "Current density", "Potential gradient"], ans: 1, exp: "Total electric flux through a closed surface equals Q_enclosed / ε₀." }]
  },
  {
    code: "BPHCT-135", name: "Thermal Physics and Statistical Mechanics", courses: ["BSCG"], pattern: "Theory + Numericals (50 Marks)",
    pyqs: SESSIONS_24_26("BPHCT-135"),
    cheatsheet: [{ title: "Laws of Thermodynamics", body: "Carnot Efficiency η = 1 − (T₂/T₁); Maxwell's Thermodynamic Relations; Maxwell-Boltzmann, Bose-Einstein & Fermi-Dirac statistics." }],
    mock: [{ q: "Efficiency of a reversible Carnot engine depends ONLY on:", opts: ["Working substance", "Temperatures of source and sink", "Pressure", "Volume"], ans: 1, exp: "η = 1 − T₂/T₁ depends strictly on source and sink temperatures." }]
  },
  {
    code: "BPHCT-137", name: "Waves and Optics (B.Sc Physics)", courses: ["BSCG"], pattern: "Theory + Numericals (50 Marks)",
    pyqs: SESSIONS_24_26("BPHCT-137"),
    cheatsheet: [{ title: "Interference, Diffraction & Polarization", body: "Young's Double Slit fringe width β = λD/d; Newton's Rings; Fraunhofer Diffraction; Brewster's Law (μ = tan i_p)." }],
    mock: [{ q: "According to Brewster's law, when reflected light is completely plane-polarized, the angle between reflected and refracted rays is:", opts: ["0°", "45°", "90°", "180°"], ans: 2, exp: "At the polarizing angle, reflected and refracted rays are perpendicular (90°)." }]
  },
  {
    code: "BCHCT-131", name: "Atomic Structure, Bonding & General Organic Chemistry", courses: ["BSCG"], pattern: "Descriptive (50 Marks)",
    pyqs: SESSIONS_24_26("BCHCT-131"),
    cheatsheet: [{ title: "Quantum Numbers & Hybridization", body: "VSEPR geometry, sp/sp²/sp³ hybridization, Inductive & Resonance effects, R/S and E/Z stereochemistry." }],
    mock: [{ q: "Which quantum number determines the shape of an atomic orbital?", opts: ["Principal (n)", "Azimuthal (l)", "Magnetic (m)", "Spin (s)"], ans: 1, exp: "Azimuthal (angular momentum) quantum number l defines orbital shape." }]
  },
  {
    code: "BCHCT-133", name: "Chemical Energetics, Equilibria & Functional Organic Chemistry-I", courses: ["BSCG"], pattern: "Descriptive + Numericals (50 Marks)",
    pyqs: SESSIONS_24_26("BCHCT-133"),
    cheatsheet: [{ title: "Thermochemistry & Haloalkanes", body: "Hess's Law, Gibbs Free Energy (ΔG = ΔH − TΔS), Le Chatelier's Principle, SN1 vs SN2 mechanisms." }],
    mock: [{ q: "A chemical reaction is spontaneous at constant T and P when:", opts: ["ΔG > 0", "ΔG < 0", "ΔG = 0", "ΔH > 0"], ans: 1, exp: "Negative Gibbs free energy change (ΔG < 0) indicates spontaneity." }]
  },
  {
    code: "BCHCT-135", name: "Solutions, Phase Equilibrium, Conductance & Electrochemistry", courses: ["BSCG"], pattern: "Descriptive + Numericals (50 Marks)",
    pyqs: SESSIONS_24_26("BCHCT-135"),
    cheatsheet: [{ title: "Phase Rule & Nernst Equation", body: "Gibbs Phase Rule: F = C − P + 2; Raoult's Law; Kohlrausch's Law; Nernst Equation." }],
    mock: [{ q: "According to Gibbs Phase Rule, degrees of freedom F equals:", opts: ["C − P + 2", "C + P − 2", "P − C + 2", "C − P − 2"], ans: 0, exp: "F = C − P + 2." }]
  },
  {
    code: "BCHCT-137", name: "Coordination Chemistry, States of Matter & Chemical Kinetics", courses: ["BSCG"], pattern: "Descriptive + Numericals (50 Marks)",
    pyqs: SESSIONS_24_26("BCHCT-137"),
    cheatsheet: [{ title: "CFT & Reaction Order", body: "Crystal Field Theory (Δ_o vs Δ_t), IUPAC nomenclature of complexes, First-order half-life t₁/₂ = 0.693 / k." }],
    mock: [{ q: "For a first-order reaction, the half-life (t₁/₂) is:", opts: ["Directly proportional to initial concentration", "Independent of initial concentration", "Inversely proportional to initial concentration", "Zero"], ans: 1, exp: "t₁/₂ = 0.693 / k is independent of initial concentration." }]
  },
  {
    code: "BMTC-131", name: "Calculus (B.Sc Mathematics)", courses: ["BSCG"], pattern: "Numerical / Proofs (100 Marks)",
    pyqs: SESSIONS_24_26("BMTC-131"),
    cheatsheet: [{ title: "Limits, Continuity & Integration", body: "Rolle's & Lagrange's Mean Value Theorems, L'Hôpital's Rule, Leibnitz's Theorem & Reduction Formulas." }],
    mock: [{ q: "If f(x) is continuous on [a,b], differentiable on (a,b), and f(a)=f(b), then f'(c)=0 for some c in (a,b) is:", opts: ["Rolle's Theorem", "Cauchy's Theorem", "Taylor's Theorem", "Euler's Theorem"], ans: 0, exp: "This is the statement of Rolle's Theorem." }]
  },
  {
    code: "BMTC-132", name: "Differential Equations (B.Sc Mathematics)", courses: ["BSCG"], pattern: "Numerical / Proofs (100 Marks)",
    pyqs: SESSIONS_24_26("BMTC-132"),
    cheatsheet: [{ title: "ODE & PDE Methods", body: "Exact differential equations (∂M/∂y = ∂N/∂x), Integrating Factors, Complementary Function + Particular Integral, Lagrange's PDE." }],
    mock: [{ q: "A differential equation M dx + N dy = 0 is exact if and only if:", opts: ["∂M/∂x = ∂N/∂y", "∂M/∂y = ∂N/∂x", "M + N = 0", "∂M/∂y = −∂N/∂x"], ans: 1, exp: "Exactness condition is ∂M/∂y = ∂N/∂x." }]
  },
  {
    code: "BMTC-133", name: "Real Analysis (B.Sc Mathematics)", courses: ["BSCG"], pattern: "Proofs / Numerical (100 Marks)",
    pyqs: SESSIONS_24_26("BMTC-133"),
    cheatsheet: [{ title: "Sequences, Series & Riemann Integral", body: "Bolzano-Weierstrass Theorem, Cauchy Sequences, D'Alembert's Ratio & Cauchy's Root Tests, Uniform Convergence." }],
    mock: [{ q: "Every bounded sequence of real numbers has a convergent subsequence by:", opts: ["Bolzano-Weierstrass Theorem", "Heine-Borel Theorem", "Abel's Theorem", "Fermat's Theorem"], ans: 0, exp: "Bolzano-Weierstrass Theorem guarantees a convergent subsequence." }]
  },
  {
    code: "BMTC-134", name: "Algebra (B.Sc Mathematics)", courses: ["BSCG"], pattern: "Proofs / Numerical (100 Marks)",
    pyqs: SESSIONS_24_26("BMTC-134"),
    cheatsheet: [{ title: "Groups, Rings & Fields", body: "Lagrange's Theorem (order of subgroup divides order of finite group), Cyclic Groups, Normal Subgroups & Ring Homomorphisms." }],
    mock: [{ q: "By Lagrange's theorem, the order of any subgroup H of a finite group G:", opts: ["Equals |G|", "Divides |G|", "Is greater than |G|", "Is always prime"], ans: 1, exp: "Order of H always divides order of G." }]
  },
  {
    code: "BBYCT-131", name: "Biodiversity (Microbes, Algae, Fungi and Archegoniates)", courses: ["BSCG"], pattern: "Descriptive + Diagrams (50 Marks)",
    pyqs: SESSIONS_24_26("BBYCT-131"),
    cheatsheet: [{ title: "Lower Plants & Microbes", body: "TMV & Bacteriophage structure, Cyanobacteria (Nostoc), Lichens, Bryophytes (Amphibians of plant kingdom) & Pteridophytes." }],
    mock: [{ q: "Which plant group is commonly known as the 'Amphibians of the Plant Kingdom'?", opts: ["Algae", "Bryophytes", "Pteridophytes", "Gymnosperms"], ans: 1, exp: "Bryophytes require water for fertilization despite living on land." }]
  },
  {
    code: "BBYCT-133", name: "Plant Ecology and Taxonomy", courses: ["BSCG"], pattern: "Descriptive + Diagrams (50 Marks)",
    pyqs: SESSIONS_24_26("BBYCT-133"),
    cheatsheet: [{ title: "Ecological Succession & ICBN", body: "Hydrosere & Xerosere, Ecological Pyramids, Bentham & Hooker's System of Classification, Herbarium techniques." }],
    mock: [{ q: "Bentham and Hooker's classification of seed plants is a:", opts: ["Artificial system", "Natural system", "Phylogenetic system", "Numerical system"], ans: 1, exp: "Bentham & Hooker proposed the most widely used Natural system of classification." }]
  },
  {
    code: "BZYCT-131", name: "Animal Diversity (B.Sc Zoology)", courses: ["BSCG"], pattern: "Descriptive + Diagrams (50 Marks)",
    pyqs: SESSIONS_24_26("BZYCT-131"),
    cheatsheet: [{ title: "Non-Chordates & Chordates", body: "Canal system in Porifera, Polymorphism in Coelenterata, Water vascular system in Echinodermata, Retrogressive metamorphosis in Urochordata." }],
    mock: [{ q: "The water vascular system is a unique characteristic feature of phylum:", opts: ["Mollusca", "Annelida", "Echinodermata", "Arthropoda"], ans: 2, exp: "Echinoderms (like starfish) possess a water vascular system." }]
  },
  {
    code: "BZYCT-133", name: "Comparative Anatomy and Developmental Biology of Vertebrates", courses: ["BSCG"], pattern: "Descriptive + Diagrams (50 Marks)",
    pyqs: SESSIONS_24_26("BZYCT-133"),
    cheatsheet: [{ title: "Vertebrate Organ Systems & Embryology", body: "Evolution of aortic arches & heart in vertebrates, Gametogenesis, Types of eggs & cleavage, Extra-embryonic membranes in chick." }],
    mock: [{ q: "How many chambers are present in the heart of birds and mammals?", opts: ["Two", "Three", "Four", "Five"], ans: 2, exp: "Birds and mammals have completely divided 4-chambered hearts." }]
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
  },

  // ==================== POSTGRADUATE M.A. CORE (MEG, MPS, MHI, MSO) ====================
  {
    code: "MEG-01", name: "British Poetry (M.A. English)", courses: ["MA"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("MEG-01"),
    cheatsheet: [{ title: "Ages of British Poetry", body: "Chaucer (Canterbury Tales), Metaphysical Poets (John Donne), Milton (Paradise Lost), Romantics (Wordsworth, Keats) & Modernists (T.S. Eliot)." }],
    mock: [{ q: "Who is the leading figure of Metaphysical Poetry famous for 'conceits'?", opts: ["John Donne", "William Wordsworth", "Alexander Pope", "Alfred Tennyson"], ans: 0, exp: "John Donne pioneered Metaphysical poetry and elaborate conceits." }]
  },
  {
    code: "MEG-02", name: "British Drama (M.A. English)", courses: ["MA"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("MEG-02"),
    cheatsheet: [{ title: "Key Plays", body: "Marlowe (Doctor Faustus), Shakespeare (Hamlet, A Midsummer Night's Dream), Shaw (Pygmalion), Beckett (Waiting for Godot)." }],
    mock: [{ q: "'Waiting for Godot' by Samuel Beckett belongs to which theatrical movement?", opts: ["Restoration Comedy", "Theatre of the Absurd", "Kitchen Sink Drama", "Elizabethan Revenge Tragedy"], ans: 1, exp: "Waiting for Godot is the landmark play of the Theatre of the Absurd." }]
  },
  {
    code: "MEG-03", name: "British Novel (M.A. English)", courses: ["MA"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("MEG-03"),
    cheatsheet: [{ title: "Novel Traditions", body: "Fielding (Tom Jones), Jane Austen (Pride and Prejudice), Dickens (Great Expectations), George Eliot (Middlemarch), E.M. Forster (A Passage to India)." }],
    mock: [{ q: "Who wrote 'Middlemarch: A Study of Provincial Life'?", opts: ["Jane Austen", "George Eliot (Mary Ann Evans)", "Charlotte Brontë", "Virginia Woolf"], ans: 1, exp: "George Eliot published Middlemarch in 1871–72." }]
  },
  {
    code: "MEG-04", name: "Aspects of Language (M.A. English)", courses: ["MA"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("MEG-04"),
    cheatsheet: [{ title: "Linguistic Foundations", body: "Saussure (Langue vs Parole, Signifier/Signified), Chomsky (Competence vs Performance, TG Grammar), Sociolinguistics & Varieties of English." }],
    mock: [{ q: "Ferdinand de Saussure distinguished between abstract language system and actual speech as:", opts: ["Competence vs Performance", "Langue vs Parole", "Deep vs Surface Structure", "Phoneme vs Allophone"], ans: 1, exp: "Saussure introduced Langue (system) and Parole (individual utterance)." }]
  },
  {
    code: "MEG-05", name: "Literary Criticism and Theory (M.A. English)", courses: ["MA"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("MEG-05"),
    cheatsheet: [{ title: "Classical to Postmodern Theory", body: "Aristotle (Poetics - Mimesis & Catharsis), Wordsworth's Preface, New Criticism, Marxism, Feminism & Derrida's Deconstruction." }],
    mock: [{ q: "In Aristotle's 'Poetics', the purgation of pity and fear through tragedy is called:", opts: ["Hamartia", "Catharsis", "Anagnorisis", "Peripeteia"], ans: 1, exp: "Catharsis refers to emotional purification/purgation in tragedy." }]
  },
  {
    code: "MPS-001", name: "Political Theory (M.A. Political Science)", courses: ["MA"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("MPS-001"),
    cheatsheet: [{ title: "Ideologies & Concepts", body: "Liberalism, Marxism, Conservatism, Feminism, Multiculturalism, Justice (Rawls & Nozick) & Sovereignty." }],
    mock: [{ q: "Robert Nozick's 'Anarchy, State, and Utopia' advocates which theory of justice?", opts: ["Egalitarian Justice", "Entitlement Theory (Libertarianism)", "Utilitarianism", "Communitarianism"], ans: 1, exp: "Nozick defended a minimal state and Entitlement Theory of justice." }]
  },
  {
    code: "MPS-002", name: "International Relations: Theory and Problems", courses: ["MA"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("MPS-002"),
    cheatsheet: [{ title: "Global Politics & Theory", body: "Neorealism (Kenneth Waltz), Neoliberal Institutionalism, World-Systems Theory (Wallerstein), Nuclear Proliferation & Global Governance." }],
    mock: [{ q: "Structural Realism (Neorealism) was systematically formulated by:", opts: ["Hans Morgenthau", "Kenneth Waltz", "Joseph Nye", "Alexander Wendt"], ans: 1, exp: "Kenneth Waltz's 'Theory of International Politics' (1979) established Neorealism." }]
  },
  {
    code: "MPS-003", name: "India: Democracy and Development", courses: ["MA"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("MPS-003"),
    cheatsheet: [{ title: "Indian Political Economy", body: "Planning Commission to NITI Aayog, Green Revolution, Caste & Identity Politics, Social Movements & Panchayati Raj (73rd Amendment)." }],
    mock: [{ q: "Which Constitutional Amendment gave constitutional status to Panchayati Raj Institutions?", opts: ["42nd Amendment", "44th Amendment", "73rd Amendment", "86th Amendment"], ans: 2, exp: "The 73rd Amendment Act (1992) constitutionalized Panchayati Raj." }]
  },
  {
    code: "MPS-004", name: "Comparative Politics: Issues and Trends", courses: ["MA"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("MPS-004"),
    cheatsheet: [{ title: "Comparative Approaches", body: "Systems Approach (David Easton), Structural-Functionalism (Gabriel Almond), State-Society Relations, Nationalism & Democratization." }],
    mock: [{ q: "Who defined politics as the 'authoritative allocation of values for a society'?", opts: ["Gabriel Almond", "David Easton", "Max Weber", "Harold Lasswell"], ans: 1, exp: "David Easton introduced the Input-Output Systems model of politics." }]
  },
  {
    code: "MHI-01", name: "Ancient and Medieval Societies (M.A. History)", courses: ["MA"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("MHI-01"),
    cheatsheet: [{ title: "World Civilizations & Feudalism", body: "Bronze Age Civilizations (Mesopotamia, Egypt, China), Greco-Roman Slavery, Feudalism in Europe & Transition to Capitalism." }],
    mock: [{ q: "The famous Hammurabi's Code of Laws belonged to which ancient civilization?", opts: ["Egyptian", "Babylonian (Mesopotamia)", "Chinese", "Roman"], ans: 1, exp: "King Hammurabi ruled Babylon in ancient Mesopotamia." }]
  },
  {
    code: "MHI-02", name: "Modern World (M.A. History)", courses: ["MA"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("MHI-02"),
    cheatsheet: [{ title: "Modern Global Transformations", body: "Renaissance & Enlightenment, French & Industrial Revolutions, Imperialism, World Wars I & II, Russian Revolution & Decolonization." }],
    mock: [{ q: "The Bolshevik Revolution in Russia took place in the year:", opts: ["1905", "1914", "1917", "1922"], ans: 2, exp: "The Russian (Bolshevik) Revolution occurred in October/November 1917." }]
  },
  {
    code: "MHI-04", name: "Political Structures in India (M.A. History)", courses: ["MA"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("MHI-04"),
    cheatsheet: [{ title: "State Formation in India", body: "Janapadas to Mauryan Empire, Gupta Polity, Chola Local Self-Government, Delhi Sultanate Iqta & Mughal Jagirdari." }],
    mock: [{ q: "Which South Indian dynasty is renowned for its autonomous village assemblies (Ur and Sabha)?", opts: ["Pallavas", "Cholas", "Rashtrakutas", "Chalukyas"], ans: 1, exp: "The Uttaramerur inscriptions detail Chola village self-government." }]
  },
  {
    code: "MHI-05", name: "History of Indian Economy (M.A. History)", courses: ["MA"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("MHI-05"),
    cheatsheet: [{ title: "Economic Historiography", body: "Agrarian taxation (Zabt), Indian Ocean trade, Deindustrialization debate, Drain of Wealth (Dadabhai Naoroji) & Railways." }],
    mock: [{ q: "Who propounded the 'Drain of Wealth' theory in 'Poverty and Un-British Rule in India'?", opts: ["R.C. Dutt", "Dadabhai Naoroji", "M.G. Ranade", "G.K. Gokhale"], ans: 1, exp: "Dadabhai Naoroji formulated the Drain of Wealth theory." }]
  },
  {
    code: "MSO-001", name: "Sociological Theories and Concepts (M.A. Sociology)", courses: ["MA"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("MSO-001"),
    cheatsheet: [{ title: "Modern & Postmodern Theory", body: "Talcott Parsons (AGIL), Robert Merton (Middle-Range Theory, Manifest/Latent Functions), Giddens (Structuration) & Bourdieu (Habitus)." }],
    mock: [{ q: "Who introduced the concepts of 'Habitus' and 'Cultural Capital'?", opts: ["Anthony Giddens", "Pierre Bourdieu", "Jurgen Habermas", "Michel Foucault"], ans: 1, exp: "Pierre Bourdieu developed Habitus, Field, and Cultural Capital." }]
  },
  {
    code: "MSO-002", name: "Research Methodologies and Methods (M.A. Sociology)", courses: ["MA"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("MSO-002"),
    cheatsheet: [{ title: "Epistemology & Methods", body: "Positivism, Phenomenology, Hermeneutics, Feminist Methodology, Participatory Rural Appraisal (PRA) & Triangulation." }],
    mock: [{ q: "Combining multiple methods or data sources to cross-validate social research findings is called:", opts: ["Triangulation", "Operationalization", "Falsification", "Reductionism"], ans: 0, exp: "Triangulation enhances validity by combining qualitative and quantitative methods." }]
  },
  {
    code: "MSO-003", name: "Sociology of Development (M.A. Sociology)", courses: ["MA"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("MSO-003"),
    cheatsheet: [{ title: "Development Paradigms", body: "Modernization Theory (W.W. Rostow), Dependency Theory (A.G. Frank), Sustainable Development, Human Development Index & Displacement." }],
    mock: [{ q: "Andre Gunder Frank is best known for developing which theory?", opts: ["Modernization Theory", "Dependency Theory (Development of Underdevelopment)", "Rational Choice Theory", "Functionalism"], ans: 1, exp: "A.G. Frank argued peripheral nations are underdeveloped due to capitalist exploitation." }]
  },
  {
    code: "MSO-004", name: "Sociology in India (M.A. Sociology)", courses: ["MA"], pattern: "Descriptive (100 Marks)",
    pyqs: SESSIONS_24_26("MSO-004"),
    cheatsheet: [{ title: "Perspectives on Indian Society", body: "Indological (G.S. Ghurye, Louis Dumont), Structural-Functional (M.N. Srinivas, S.C. Dube), Marxist (A.R. Desai) & Subaltern (Ranajit Guha)." }],
    mock: [{ q: "Who authored 'Social Background of Indian Nationalism' from a Marxist perspective?", opts: ["M.N. Srinivas", "A.R. Desai", "Louis Dumont", "Yogendra Singh"], ans: 1, exp: "A.R. Desai analyzed Indian nationalism through a Marxist framework." }]
  }
];
