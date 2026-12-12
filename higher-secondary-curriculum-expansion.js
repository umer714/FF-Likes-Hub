/* Mindora higher-secondary expansion — original study-map topics, not an official board syllabus. */
(function () {
  "use strict";
  const C = window.MINDORA_CURRICULUM;
  if (!C) return;

  const streams = {
    "Pre-Medical": ["Biology", "Chemistry", "Physics", "English", "Urdu", "Islamiat / Ethics", "Pakistan Studies"],
    "Pre-Engineering": ["Mathematics", "Physics", "Chemistry", "English", "Urdu", "Islamiat / Ethics", "Pakistan Studies"],
    "ICS / Computer Science": ["Computer Science", "Mathematics", "Physics", "Statistics", "English", "Urdu", "Islamiat / Ethics", "Pakistan Studies"],
    "General Science": ["Mathematics", "Statistics", "Physics", "Economics", "Computer Science", "English", "Urdu", "Islamiat / Ethics", "Pakistan Studies"],
    "Commerce": ["Accounting", "Economics", "Business Studies", "Principles of Commerce", "Banking", "Statistics", "English", "Urdu", "Islamiat / Ethics", "Pakistan Studies"],
    "Humanities": ["Education", "Civics", "Sociology", "Psychology", "Economics", "History", "Geography", "English", "Urdu", "Islamiat / Ethics", "Pakistan Studies"]
  };
  const topics = {
    Biology: {
      11: ["Introduction to Biology and biological method", "Biological molecules", "Enzymes and factors affecting activity", "The cell and cell organelles", "Cell cycle and cell division", "Bioenergetics and ATP", "Nutrition and digestion", "Gaseous exchange", "Transport in plants and animals"],
      12: ["Homeostasis and osmoregulation", "Support and movement", "Coordination and control", "Reproduction in plants and animals", "Growth and development", "Chromosomes and inheritance", "Evolution and population change", "Biotechnology and its applications", "Ecology, ecosystems and conservation"]
    },
    Chemistry: {
      11: ["Fundamental concepts and stoichiometry", "Atomic structure", "Chemical bonding", "States of matter: gases and liquids", "Solids and crystal structures", "Chemical energetics", "Chemical equilibrium", "Solutions and colligative properties", "Reaction kinetics"],
      12: ["Periodic classification and periodic properties", "s- and p-block elements", "Transition elements", "Fundamental organic chemistry", "Hydrocarbons", "Alkyl halides and alcohols", "Aldehydes and ketones", "Carboxylic acids and derivatives", "Macromolecules and industrial chemistry"]
    },
    Physics: {
      11: ["Measurements and vectors", "Motion in one and two dimensions", "Motion and force", "Work, energy and power", "Circular motion", "Fluid dynamics", "Oscillations", "Waves", "Physical optics", "Optical instruments"],
      12: ["Heat and thermodynamics", "Electrostatics", "Current electricity", "Electromagnetism", "Electromagnetic induction", "Alternating current", "Physics of solids and electronics", "Modern physics", "Atomic spectra and nuclear physics"]
    },
    Mathematics: {
      11: ["Number systems, sets and functions", "Matrices and determinants", "Quadratic equations", "Sequences and series", "Permutations, combinations and probability", "Mathematical induction and binomial theorem", "Trigonometric functions and identities", "Limits and continuity", "Differentiation and applications"],
      12: ["Functions, limits and continuity", "Differentiation and its applications", "Integration and techniques", "Definite integrals and area", "Differential equations", "Analytical geometry", "Conic sections", "Vectors and three-dimensional geometry", "Probability distributions"]
    },
    "Computer Science": {
      11: ["Computer systems and architecture", "Data representation and number systems", "Operating systems", "Problem-solving methodology", "Algorithms, flowcharts and pseudocode", "Programming fundamentals and control structures", "Data structures: arrays and records", "Databases and information management", "Computer networks and internet"],
      12: ["Object-oriented programming concepts", "Functions, modules and file handling", "Searching and sorting algorithms", "Stacks, queues and linked structures", "Database design and SQL concepts", "Data communication and network security", "Web technologies and application design", "Software development lifecycle", "Ethics, privacy and cyber safety"]
    },
    Statistics: {
      11: ["Introduction to statistics and data types", "Data collection and sampling", "Tabulation and graphical presentation", "Measures of central tendency", "Measures of dispersion", "Correlation and regression basics", "Counting principles", "Probability fundamentals"],
      12: ["Random variables and probability distributions", "Binomial and normal distributions", "Sampling distributions", "Estimation and confidence intervals", "Hypothesis testing", "Correlation and regression", "Time-series analysis", "Index numbers and applied statistics"]
    },
    Economics: {
      11: ["Introduction to economics and scarcity", "Demand, supply and market equilibrium", "Elasticity of demand and supply", "Consumer behaviour", "Production, costs and revenue", "Market structures", "Factor markets and income distribution", "Basic national income concepts"],
      12: ["National income accounting", "Money, banking and monetary policy", "Public finance and taxation", "Inflation and unemployment", "Aggregate demand and aggregate supply", "Economic growth and development", "International trade and balance of payments", "Pakistan's economy: sectors and policy challenges"]
    },
    Accounting: {
      11: ["Purpose and users of accounting information", "Accounting principles and equation", "Double-entry bookkeeping", "Journal, ledger and trial balance", "Cash book and bank reconciliation", "Adjusting entries and depreciation", "Financial statements of sole traders", "Errors and suspense accounts"],
      12: ["Partnership accounts", "Company accounts and share capital", "Manufacturing accounts", "Incomplete records", "Bills of exchange", "Consignment and joint ventures", "Financial statement analysis", "Cash-flow statements and interpretation"]
    },
    "Business Studies": {
      11: ["Nature and purpose of business", "Forms of business ownership", "Business objectives and stakeholders", "Entrepreneurship and business planning", "Management and organisation", "Human resource management", "Marketing fundamentals", "Operations and quality"],
      12: ["Business strategy and decision-making", "Leadership and organisational culture", "Recruitment, training and performance", "Market research and marketing mix", "Operations planning and supply chains", "Business finance and investment appraisal", "External environment and regulation", "Ethics, sustainability and social responsibility"]
    },
    "Principles of Commerce": {
      11: ["Introduction to commerce and trade", "Home and foreign trade", "Channels of distribution", "Wholesale and retail trade", "Transport and warehousing", "Insurance and risk", "Business communication and documentation"],
      12: ["Import and export procedures", "Commercial documents and payment methods", "Banking and financial services", "E-commerce and digital trade", "Consumer protection", "Trade institutions and regulation", "Pakistan's commercial environment"]
    },
    Banking: {
      11: ["Role and functions of money", "Introduction to banking", "Types of banks and accounts", "Central banking and monetary system", "Negotiable instruments", "Customer services and financial inclusion"],
      12: ["Commercial bank operations", "Credit, lending and risk assessment", "Islamic banking principles and products", "Foreign exchange and remittances", "Digital banking and payment systems", "Prudential regulation and consumer protection"]
    },
    Education: {
      11: ["Meaning, aims and foundations of education", "Human growth and development", "Learning theories and motivation", "Curriculum and teaching methods", "Classroom communication and assessment"],
      12: ["Educational psychology and individual differences", "Lesson planning and instructional strategies", "Educational measurement and evaluation", "Inclusive education and learner support", "Educational leadership, policy and technology"]
    },
    Civics: {
      11: ["Citizenship and the state", "Constitutional principles", "Organs and functions of government", "Fundamental rights and duties", "Democracy and representation"],
      12: ["Federalism and local government", "Rule of law and independent institutions", "Elections and political participation", "Public administration and accountability", "Pakistan's constitutional and civic development"]
    },
    Sociology: {
      11: ["Sociology: scope and methods", "Culture, norms and values", "Socialisation and identity", "Social groups and institutions", "Family, education and religion"],
      12: ["Social stratification and inequality", "Gender and society", "Population and urbanisation", "Social change and development", "Media, globalisation and social problems"]
    },
    Psychology: {
      11: ["Introduction to psychology and research", "Biological bases of behaviour", "Sensation, perception and attention", "Learning and memory", "Motivation and emotion", "Development across the lifespan"],
      12: ["Thinking, language and intelligence", "Personality and individual differences", "Social psychology", "Psychological assessment and ethics", "Stress, wellbeing and introductory mental-health literacy"]
    },
    History: {
      11: ["Historical method and sources", "Ancient and medieval societies: selected themes", "South Asian history to the early modern period", "Colonial rule and social change", "Reform movements in South Asia"],
      12: ["Political developments in South Asia", "Pakistan movement: historical context", "Constitutional and political history of Pakistan", "Global conflicts and international change", "Contemporary historical interpretation"]
    },
    Geography: {
      11: ["Physical geography and Earth's systems", "Weather, climate and climate processes", "Landforms and geomorphology", "Population distribution and migration", "Settlement patterns and urban geography"],
      12: ["Resources and economic geography", "Agriculture, industry and services", "Environmental change and hazards", "Geospatial skills, maps and data", "Pakistan: regional geography and development"]
    },
    English: {
      11: ["Reading comprehension and inference", "Vocabulary in context", "Grammar and sentence accuracy", "Paragraph unity and coherence", "Summary and paraphrase", "Formal letters and applications", "Argumentative and descriptive essays"],
      12: ["Critical reading and textual analysis", "Advanced grammar and sentence transformation", "Precis and synthesis", "Research-based argumentative writing", "Reports and formal correspondence", "Oral presentation and discussion"]
    },
    Urdu: {
      11: ["نثر فہمی اور مرکزی خیال", "نظم اور غزل کی بنیادی تفہیم", "تشریحِ عبارت و اشعار", "قواعد، محاورات اور ضرب الامثال", "تلخیص اور خلاصہ نویسی", "مضمون، خط اور درخواست نویسی"],
      12: ["تنقیدی مطالعہ اور ادبی اصناف", "نظم، غزل اور نثری اسلوب کا تجزیہ", "تشریح اور حوالہ جاتی وضاحت", "اعلیٰ قواعد و املا", "تحقیقی و استدلالی مضمون", "رسمی و تخلیقی تحریر"]
    },
    "Pakistan Studies": {
      11: ["Ideological and historical foundations", "Pakistan movement and key developments", "Land, climate and natural resources", "Population, culture and society", "Constitutional development: overview"],
      12: ["Constitutional framework and institutions", "Political and democratic development", "Economy, agriculture and industry", "Foreign relations and regional context", "Citizenship, governance and national challenges"]
    },
    "Islamiat / Ethics": {
      11: ["Core beliefs and sources of guidance", "Quranic teachings and selected passages", "Hadith, Sunnah and their application", "Seerah and moral leadership", "Worship, rights and social responsibilities"],
      12: ["Islamic ethical principles in contemporary life", "Family, society and civic responsibilities", "Justice, equality and human dignity", "Economic and social teachings", "Comparative ethics and respectful citizenship"]
    }
  };

  const bandFor = grade => grade <= 5 ? "Primary" : grade <= 8 ? "Middle" : grade <= 10 ? "Secondary" : "Higher Secondary";
  for (const grade of [11, 12]) {
    C.grades[grade] = {
      grade,
      band: bandFor(grade),
      streams: Object.keys(streams),
      subjects: [...new Set(Object.values(streams).flat())],
      note: "Choose the applicable stream and board. This is an original topic framework; verify the current official syllabus, subject combination and chapter order."
    };
  }
  for (const [subject, gradeTopics] of Object.entries(topics)) {
    C.schoolTopicMaps[subject] = C.schoolTopicMaps[subject] || {};
    Object.assign(C.schoolTopicMaps[subject], gradeTopics);
  }
  C.gradeStreamOptions = C.gradeStreamOptions || {};
  C.gradeStreamSubjects = C.gradeStreamSubjects || {};
  const commonSubjects = ["English", "Urdu", "Islamiat / Ethics", "Pakistan Studies"];
  for (const grade of [11, 12]) {
    C.gradeStreamOptions[grade] = Object.keys(streams);
    C.gradeStreamSubjects[grade] = { common: commonSubjects };
    for (const [stream, subjects] of Object.entries(streams)) {
      C.gradeStreamSubjects[grade][stream] = subjects.filter(subject => !commonSubjects.includes(subject));
    }
  }
  for (const board of ["Punjab Boards", "Federal Board (FBISE)"]) {
    const profile = C.boardTopicMaps?.[board];
    if (!profile) continue;
    profile.grades = profile.grades || {};
    profile.sourceByGrade = profile.sourceByGrade || {};
    for (const grade of [11, 12]) {
      const mapped = {};
      for (const [subject, byGrade] of Object.entries(topics)) {
        if (byGrade[grade]) mapped[subject] = byGrade[grade];
      }
      profile.grades[grade] = mapped;
      profile.sourceByGrade[grade] = {
        title: "Higher-secondary provisional topic framework",
        status: "provisional-topic-map",
        note: "Original topic framework only. Confirm the selected board's current HSSC group, syllabus, textbook edition and academic session before treating this as official.",
        url: board === "Punjab Boards" ? "https://pectaa.edu.pk/books-and-publications/" : "https://www.fbise.edu.pk/syllabus.php"
      };
    }
  }
  C.higherSecondary = {
    status: "original-topic-framework; board-session-verification-required",
    streams,
    topicMapSubjects: Object.keys(topics),
    grades: [11, 12],
    note: "Streams and topics are broad learning maps, not a claim of complete official syllabus coverage. Subject combinations, paper structures and chapter order vary by board, group and academic session."
  };
  if (C.schoolContentSystem && C.schoolContentSystem.boardCoverageMatrix) {
    for (const board of Object.keys(C.schoolContentSystem.boardCoverageMatrix)) {
      for (const grade of [11, 12]) {
        const row = C.schoolContentSystem.boardCoverageMatrix[board].find(item => item.grade === grade);
        if (row) {
          row.status = "original-topic-framework;official-board-verification-pending";
          row.mappedSubjects = [...new Set(Object.values(streams).flat())];
          row.lessonStatus = "topic-map-only;full-lessons-and-board-alignment-pending";
          row.note = "Stream-based subject/topic framework is available; confirm the relevant higher-secondary board, group, textbook and academic session before treating it as official.";
        }
      }
    }
  }
  if (C.schoolContentSystem) {
    C.schoolContentSystem.gradeBands = C.schoolContentSystem.gradeBands || {};
    C.schoolContentSystem.coverageGrades = Array.from({ length: 12 }, (_, i) => i + 1);
    C.schoolContentSystem.gradeBands.higherSecondary = [11, 12];
    C.schoolContentSystem.higherSecondaryNote = "Grades XI-XII now expose stream-based subject choices and original topic maps. These remain provisional until checked against the selected board's current syllabus, textbook and academic session.";
    C.schoolContentSystem.higherSecondaryTopicMapStatus = "original-topic-framework;official-board-verification-pending";
  }
  window.MINDORA_HIGHER_SECONDARY = { streams, topics, status: C.higherSecondary.status };
})();