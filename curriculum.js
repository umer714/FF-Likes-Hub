/* Mindora curriculum registry.
   Content status is explicit: a curriculum listing is not treated as a verified chapter list.
   Add chapter/topic records only after checking the selected board's current official source. */
window.MINDORA_CURRICULUM = (() => {
  const schoolSubjects = {
    primary: ["Mathematics","English","Urdu","General Knowledge","General Science","Computer Studies","Islamiat","Religious Education"],
    middle: ["Mathematics","English","Urdu","General Science","Computer Science","Biology","Social Studies","History","Geography","Islamiat","Religious Education"],
    secondary: ["English","Urdu","Mathematics","Physics","Chemistry","Biology","Computer Science","General Science","Pakistan Studies","Islamic Studies","Ethics","Functional Mathematics","General Mathematics"]
  };
  const grades = Object.fromEntries(Array.from({length:10},(_,i)=>{
    const grade=i+1;
    return [grade, {grade, band:grade<=5?"Primary":grade<=8?"Middle":"Secondary", subjects:grade<=3?schoolSubjects.primary:grade<=5?schoolSubjects.primary.filter(x=>x!=="General Science").concat("Social Studies"):grade<=8?schoolSubjects.middle:schoolSubjects.secondary}];
  }));
  const boardRegistry = {
    "Federal Board (FBISE)": {code:"fbise", authority:"Federal Board of Intermediate and Secondary Education", status:"official-index", urls:["https://www.fbise.edu.pk/syllabus.php","https://www.fbise.edu.pk/curriculum_model_paper.php"], note:"SSC syllabus, assessment frameworks and model papers are published by FBISE. Scheme versions can differ by cohort."},
    "Punjab Boards": {code:"punjab", authority:"Punjab Curriculum and Textbook Board / School Education Department", status:"official-textbook-library", urls:["https://www.elearn.gov.pk/"], note:"eLearn Punjab provides official digitised textbooks and learning resources. Board-specific examination notices should also be checked."},
    "Sindh Boards": {code:"sindh", authority:"Relevant Sindh Textbook Board and BISE", status:"needs-source-mapping", urls:[], note:"The exact board and current textbook edition must be confirmed before publishing chapter-level content."},
    "KPK Boards": {code:"kpk", authority:"Khyber Pakhtunkhwa Textbook Board and BISE", status:"official-curriculum-index", urls:["https://bisep.gov.pk/page-10030.html"], note:"Curriculum indexes vary by grade band and subject; confirm the current board edition."},
    "AJK Board": {code:"ajk", authority:"AJK Board and relevant textbook authority", status:"needs-source-mapping", urls:[], note:"The current board syllabus and textbook edition must be confirmed."},
    "Balochistan Board": {code:"balochistan", authority:"Balochistan Board and relevant textbook authority", status:"needs-source-mapping", urls:[], note:"The current board syllabus and textbook edition must be confirmed."},
    "Cambridge / O Level": {code:"cambridge", authority:"Cambridge International", status:"needs-qualification-code", urls:["https://www.cambridgeinternational.org/"], note:"Select the exact qualification and syllabus code before adding topics."},
    "Other / International": {code:"other", authority:"User-selected curriculum authority", status:"custom", urls:[], note:"Add the issuing authority and syllabus year before using as an official checklist."}
  };
  const examTracks = {
    MDCAT:{cycle:"2026",pattern:"2026 reference: 180 MCQs — Biology 81, Chemistry 45, Physics 36, English 9 and Logical Reasoning 9. Recheck PMDC for the next cycle.",subjects:["Biology","Chemistry","Physics","English","Logical Reasoning"],domains:{Biology:["Cell Biology","Biological Molecules","Enzymes","Bioenergetics","Evolution","Human Physiology","Reproduction","Genetics"],Chemistry:["Atomic Structure","Chemical Bonding","States of Matter","Chemical Equilibrium","Acids and Bases","Electrochemistry","Organic Chemistry"],Physics:["Measurements","Vectors","Motion","Force and Momentum","Work and Energy","Waves","Electrostatics","Current Electricity","Electromagnetism","Modern Physics"],English:["Vocabulary in Context","Grammar","Sentence Structure","Reading Comprehension"],"Logical Reasoning":["Patterns","Sequences","Deductive Reasoning","Data Interpretation"]},notice:"The applicable admitting authority's current MDCAT syllabus and weightings must be checked before treating this outline as official."},
    ECAT:{cycle:"UET 2026",pattern:"UET Lahore ECAT 2026 reference: 100 minutes, with 10 English questions and 90 questions divided across the selected three-subject combination. Confirm the current cycle and institution.",subjects:["Mathematics","Physics","Chemistry","English","Computer Science (where applicable)"],domains:{Mathematics:["Algebra","Functions","Trigonometry","Analytical Geometry","Calculus","Vectors","Probability"],Physics:["Measurements","Vectors","Kinematics","Dynamics","Work and Energy","Circular Motion","Waves","Electricity","Electronics"],Chemistry:["Atomic Structure","Chemical Bonding","States of Matter","Chemical Equilibrium","Acids and Bases","Electrochemistry","Organic Chemistry"],English:["Vocabulary","Grammar","Comprehension"],"Computer Science (where applicable)":["Computer Fundamentals","Programming Logic","Data Representation"]},notice:"ECAT subject combination and syllabus depend on the admitting university and admission cycle."},
    ISSB:{cycle:"Current selection information",pattern:"The official ISSB says its selection activities are flexible and may be adjusted. No fixed preparation pattern is promised here.",subjects:["Verbal Reasoning","Non-verbal Reasoning","English","General Knowledge","Communication","Interview Preparation"],domains:{"Verbal Reasoning":["Word Relationships","Analogies","Sentence Completion","Reading and Comprehension"],"Non-verbal Reasoning":["Visual Patterns","Sequences","Shape Relationships","Spatial Reasoning"],English:["Grammar","Vocabulary","Clear Communication"],"General Knowledge":["Pakistan Studies","Civic Awareness","Science and Technology","World Affairs"],Communication:["Listening","Structured Speaking","Group Discussion"],"Interview Preparation":["Personal Reflection","Education and Interests","Situational Judgement"]},notice:"This is a learning and self-reflection framework, not an official ISSB scoring guide or a guarantee of selection."},
    CA:{cycle:"Current ICAP route",pattern:"ICAP qualification stages and paper structures depend on the candidate’s entry route and current scheme.",subjects:["Accounting","Business & Finance","Economics","Taxation","Auditing","Business Law","Financial Reporting"],domains:{Accounting:["Accounting Concepts","Double Entry","Journal and Ledger","Trial Balance","Adjustments","Financial Statements"],"Business & Finance":["Business Environment","Business Finance","Financial Mathematics"],Economics:["Microeconomics","Macroeconomics","Markets","National Income"],Taxation:["Tax Fundamentals","Tax Computation","Tax Compliance"],Auditing:["Audit Concepts","Audit Evidence","Risk and Controls"],"Business Law":["Contracts","Company Law","Legal Framework"],"Financial Reporting":["Reporting Principles","Presentation","Assets and Liabilities"]},notice:"CA is a staged professional qualification. The applicable institute, route and current syllabus must be selected before publishing official paper coverage."},
    CSS:{cycle:"Current FPSC syllabus",pattern:"Use the latest FPSC CSS syllabus, rules and notices for compulsory papers, optional subjects and assessment details.",subjects:["Essay","English (Precis & Composition)","General Science & Ability","Current Affairs","Pakistan Affairs","Islamic Studies","Optional Subjects"],domains:{Essay:["Thesis and Argument","Essay Structure","Evidence and Examples","Critical Analysis"],"English (Precis & Composition)":["Precis Writing","Comprehension","Grammar","Vocabulary","Sentence Correction"],"General Science & Ability":["General Science","Basic Mathematics","Logical Reasoning","Data Interpretation"],"Current Affairs":["Pakistan","Regional Affairs","International Relations","Economy and Environment"],"Pakistan Affairs":["History","Constitutional Development","Geography","Governance"],"Islamic Studies":["Core Concepts","History","Ethics and Society"],"Optional Subjects":["Subject Selection","Syllabus Mapping","Answer Practice"]},notice:"CSS subjects, marks and syllabus must be checked against the current FPSC notice and rules. Optional subjects are candidate-selected."}
  };
  const schoolTopicMaps = {
    Mathematics:{
      1:["Counting and number names","Place value","Addition","Subtraction","Shapes and patterns","Length and weight","Time and money"],
      2:["Place value and ordering","Addition and subtraction with regrouping","Multiplication and division basics","Fractions","2D and 3D shapes","Measurement and time"],
      3:["Multiplication and division","Fractions","Introduction to decimals","Geometry and symmetry","Measurement","Tables and graphs"],
      4:["Factors and multiples","Fractions and equivalent fractions","Decimals","Angles and shapes","Perimeter and area","Data handling"],
      5:["Whole numbers and operations","Fractions and decimals","Ratio basics","Geometry","Area and volume","Data and averages"],
      6:["Integers","Factors, multiples and divisibility","Fractions, decimals and percentages","Algebraic expressions","Ratio and proportion","Geometry and mensuration","Data handling"],
      7:["Rational numbers","Powers and roots","Algebraic expressions","Linear equations","Percentages and profit/loss","Geometry","Statistics"],
      8:["Real numbers","Algebraic manipulation","Linear equations and graphs","Polynomials","Geometry and constructions","Mensuration","Probability and statistics"],
      9:["Sets and functions","Real numbers","Matrices and determinants","Quadratic equations","Sequences and series","Trigonometry","Coordinate geometry","Statistics"],
      10:["Functions and graphs","Quadratic equations","Theory of equations","Sequences and series","Trigonometry","Analytical geometry","Probability"]
    },
    English:{
      1:["Alphabet and sounds","Common words","Naming words","Simple sentences","Reading short passages","Basic punctuation"],
      2:["Word families","Nouns and pronouns","Verbs","Adjectives","Sentence building","Reading comprehension"],
      3:["Parts of speech","Singular and plural","Tenses: introduction","Punctuation","Paragraph writing","Comprehension"],
      4:["Nouns, pronouns and verbs","Adjectives and adverbs","Present and past tense","Prepositions and conjunctions","Comprehension","Guided writing"],
      5:["Parts of speech review","Tenses","Subject-verb agreement","Direct and indirect speech: introduction","Comprehension","Letters and paragraphs"],
      6:["Sentence types","Nouns and pronouns","Verb forms and tenses","Adjectives and adverbs","Prepositions and conjunctions","Comprehension and summary","Paragraph writing"],
      7:["Phrases and clauses","Active and passive voice","Direct and indirect speech","Conditionals","Punctuation","Comprehension","Formal and informal writing"],
      8:["Complex sentences","Verbals and modals","Voice and narration","Clauses and conjunctions","Vocabulary in context","Comprehension and precis","Essay and letter writing"],
      9:["Grammar and sentence structure","Tenses and verb agreement","Voice and narration","Punctuation and vocabulary","Reading comprehension","Paraphrasing and summary","Essay and application writing"],
      10:["Advanced sentence correction","Clauses and transformations","Voice and narration","Vocabulary and idiom","Comprehension and precis","Formal writing","Essay composition"]
    },
    Urdu:{
      1:["حروفِ تہجی","آوازیں اور الفاظ","آسان جملے","اسم کی پہچان","مختصر عبارت خوانی"],
      2:["الفاظ اور معنی","واحد اور جمع","مذکر اور مؤنث","آسان جملہ سازی","کہانی اور عبارت"],
      3:["اسم، فعل اور صفت","واحد جمع اور متضاد","زمانہ کی پہچان","محاوروں کا تعارف","تفہیم اور مختصر تحریر"],
      4:["قواعد کی بنیادی اقسام","مترادف اور متضاد","واحد جمع","محاورے","تفہیمِ عبارت","درخواست اور خط"],
      5:["اسم، فعل، صفت اور ضمیر","جملوں کی اقسام","زمانے","محاورے اور ضرب الامثال","خلاصہ نویسی","مضمون اور خط"],
      6:["قواعد و انشا","مرکب الفاظ","محاورات","فہمِ عبارت","خلاصہ اور مرکزی خیال","درخواست نویسی"],
      7:["جملے اور اجزائے جملہ","قواعد و املا","محاورات و ضرب الامثال","تشریحِ نظم و نثر","مضمون نویسی","خط اور درخواست"],
      8:["قواعد کی اطلاقی مشق","مرکبات اور جملوں کی تبدیلی","محاورات","تشریح اور خلاصہ","تخلیقی تحریر","رسمی خط نویسی"],
      9:["قواعد و انشا","نثر اور نظم کی تفہیم","تشریحِ اشعار","خلاصہ نویسی","مضمون نویسی","درخواست اور خط"],
      10:["اعلیٰ قواعد و املا","تنقیدی فہمِ نثر و نظم","تشریح و مرکزی خیال","تلخیص","مضمون اور مکالمہ","رسمی تحریر"]
    },
    "General Science":{
      1:["Living and non-living things","Plants around us","Our body and senses","Weather","Water and cleanliness"],
      2:["Needs of living things","Plant parts","Animals and habitats","Materials around us","Sun, Earth and weather"],
      3:["Life cycles","Human body and health","Matter and materials","Light and sound","Earth and environment"],
      4:["Food chains","Plant processes","States of matter","Forces and motion","Energy and electricity safety","Earth and space"],
      5:["Cells and simple organisms","Human body systems","Mixtures and materials","Force, work and energy","Environment and resources"],
      6:["Cells and organisation","Classification of living things","Matter and its properties","Force and motion","Energy and heat","Earth and space"],
      7:["Nutrition and respiration","Transport and reproduction in plants","Elements and compounds","Physical and chemical changes","Light and sound","Electricity and magnetism"],
      8:["Human body systems","Ecosystems and biodiversity","Atomic structure basics","Chemical reactions","Pressure and energy","Waves and electricity"],
      9:["Science, technology and society","Environment and natural resources","Health and scientific reasoning","Scientific method and evidence","Energy resources and sustainability","Earth systems and climate","Applied science in daily life"],
      10:["Energy and environment","Science in everyday life","Technology and society","Human health and disease prevention","Materials, resources and recycling","Scientific investigation and data","Climate, ecosystems and sustainability"]
    },
    Biology:{
      6:["Living things and their organisation","Cells and simple microscopy","Classification of organisms","Plant nutrition","Human body and health"],
      7:["Cell structure and function","Plant reproduction","Human nutrition","Respiration","Ecosystems"],
      8:["Transport in plants","Human transport system","Coordination and response","Reproduction and inheritance basics","Biodiversity"],
      9:["Introduction to Biology","Solving a Biological Problem","Biodiversity","Cells and Cell Organelles","Cell Cycle","Enzymes","Bioenergetics","Nutrition","Transport"],
      10:["Gaseous Exchange","Homeostasis","Coordination and Control","Support and Movement","Reproduction","Inheritance","Man and His Environment","Biotechnology","Pharmacology"]
    },
    Physics:{
      9:["Physical Quantities and Measurement","Kinematics","Dynamics","Turning Effect of Forces","Gravitation","Work and Energy","Properties of Matter","Thermal Properties of Matter","Transfer of Heat"],
      10:["Simple Harmonic Motion and Waves","Sound","Geometrical Optics","Electrostatics","Current Electricity","Electromagnetism","Basic Electronics","Information and Communication Technology","Atomic and Nuclear Physics"]
    },
    Chemistry:{
      9:["Fundamentals of Chemistry","Structure of Atoms","Periodic Table and Periodicity","Chemical Bonding","Physical States of Matter","Solutions","Electrochemistry","Chemical Reactivity"],
      10:["Chemical Equilibrium","Acids, Bases and Salts","Organic Chemistry","Hydrocarbons","Biochemistry","The Atmosphere","Water","Chemical Industries"]
    },
    "Computer Studies":{
      1:["Computer parts","Using a keyboard and mouse","Computer care and safety","Drawing and simple digital work"],
      2:["Input and output devices","Files and folders","Keyboard skills","Safe and responsible computer use"],
      3:["Hardware and software","Operating a computer","Word processing basics","Internet safety"],
      4:["Computer components","Operating systems","Word processing and presentations","Algorithms in daily life"],
      5:["Data and information","Storage devices","Internet and digital citizenship","Step-by-step algorithms"]
    },
    "Computer Science":{
      1:["Computer parts","Using a keyboard and mouse","Computer care and safety","Drawing and simple digital work"],
      2:["Input and output devices","Files and folders","Keyboard skills","Safe and responsible computer use"],
      3:["Hardware and software","Operating a computer","Word processing basics","Internet safety"],
      4:["Computer components","Operating systems","Word processing and presentations","Algorithms in daily life"],
      5:["Data and information","Storage devices","Internet and digital citizenship","Step-by-step algorithms"],
      6:["Computer systems","Data representation","Operating systems","Algorithms and flowcharts","Word processing and spreadsheets"],
      7:["Problem solving","Flowcharts and pseudocode","Programming concepts","Networks and internet","Digital safety"],
      8:["Computer architecture","Number systems","Algorithm design","Programming fundamentals","Databases and networks"],
      9:["Computer fundamentals","Problem solving and algorithms","Programming basics","Data representation","Networks and communication"],
      10:["Programming constructs","Data structures: introduction","Database concepts","Computer networks","Web and digital security"]
    },
    "General Knowledge":{
      1:["Myself and my family","Home and school","People who help us","Weather and seasons","Road and personal safety"],
      2:["Community helpers","Our neighbourhood","Plants and animals around us","Transport and communication","Good citizenship"],
      3:["Pakistan and its symbols","Maps and directions","Community and culture","Natural environment","Important national days"]
    },
    "Social Studies":{
      4:["Family and community","Maps and directions","Local history and culture","Resources and occupations"],
      5:["Pakistan: land and people","Citizenship and responsibilities","Culture and heritage","Natural resources","Community and government"],
      6:["Geography and maps","Early human societies","Culture and heritage","Citizenship and community"],
      7:["Physical geography","Historical societies","Culture and identity","Civic responsibilities"],
      8:["Geography and population","Historical change","Government and citizenship","Resources and development"]
    },
    History:{
      6:["Introduction to history","Early civilisations","Historical sources","Ancient societies"],
      7:["Regional history","Muslim civilisation: overview","Historical timelines","Culture and heritage"],
      8:["South Asian history: overview","Reform and change","Historical evidence","Modern developments"]
    },
    Geography:{
      6:["The Earth and maps","Landforms","Weather and climate","Water resources"],
      7:["Continents and oceans","Climate and vegetation","Population and settlement","Natural resources"],
      8:["Physical geography","Human geography","Environment and sustainability","Economic activities"]
    },
    "Pakistan Studies":{
      6:["Geography of Pakistan","People and culture","Natural resources","Citizenship and responsibilities"],
      7:["Historical background","Geography and climate","Culture and heritage","Government and citizenship"],
      8:["Pakistan movement: introduction","Constitution and governance","Natural resources and economy","Society and culture"],
      9:["Ideological foundations","Pakistan movement","Land and people","Constitutional development"],
      10:["Constitutional framework","Political and democratic development","Economy and resources","Foreign relations","Citizenship and national development"]
    },
    Islamiat:{
      1:["Basic beliefs","Cleanliness and good manners","Short prayers","Stories of Prophets"],
      2:["Belief in Allah","Respect and kindness","Basic worship","Life of the Prophet ﷺ"],
      3:["Pillars of Islam","Truthfulness and responsibility","Selected prayers","Seerah and examples"],
      4:["Faith and worship","Good character","Rights of parents and neighbours","Selected Seerah events"],
      5:["Articles of faith","Pillars of Islam","Moral values","Seerah and practical lessons"],
      6:["Quranic teachings","Hadith and Sunnah","Beliefs and worship","Seerah","Rights and responsibilities"],
      7:["Quran and Hadith study","Faith and worship","Seerah and leadership","Ethics and social conduct"],
      8:["Selected Quranic passages","Hadith and their lessons","Worship and character","Islamic social values"],
      9:["Quranic teachings","Hadith and Sunnah","Faith and worship","Seerah","Islamic ethics and society"],
      10:["Quranic guidance","Hadith and practical application","Worship and social responsibilities","Seerah and Islamic civilisation"]
    }
  };
  const examSources = {
    MDCAT:{authority:"Pakistan Medical & Dental Council (PMDC)",status:"official-syllabus-index",urls:["https://www.pmdc.pk/Publication/Syllabus"],note:"Use the latest PMDC syllabus and notice for the applicable test year. The topic map in Mindora is a study outline, not a substitute for the current official syllabus."},
    ECAT:{authority:"University of Engineering and Technology (UET) Lahore",status:"official-test-information",urls:["https://ecat.uet.edu.pk/general/ecat"],note:"This reference is for UET Lahore ECAT. Subject combinations and test details must be checked for the current admission cycle and target institution."},
    ISSB:{authority:"Inter Services Selection Board (ISSB)",status:"official-selection-information",urls:["https://www.issb.gov.pk/selection-system"],note:"ISSB describes its selection system as flexible and subject to change. Mindora offers educational practice and self-reflection, not an official scoring guide."},
    CA:{authority:"The Institute of Chartered Accountants of Pakistan (ICAP)",status:"official-qualification-route",urls:["https://icap.org.pk/learn-about-ca/entry-routes/full-time-scheme/"],note:"Choose the applicable ICAP route and current syllabus. Paper names and exemptions can vary by route and policy."},
    CSS:{authority:"Federal Public Service Commission (FPSC)",status:"official-syllabus-index",urls:["https://www.fpsc.gov.pk/Syllabuses"],note:"Use the current FPSC CSS syllabus, rules and notices. Optional subjects and exam-cycle requirements must be confirmed from FPSC."}
  };
  schoolTopicMaps["Islamic Studies"] = schoolTopicMaps.Islamiat;
  schoolTopicMaps["General Mathematics"] = {
    9:["Number systems and operations","Algebraic expressions","Linear equations","Geometry and mensuration","Ratio and proportion","Statistics"],
    10:["Percentages and financial arithmetic","Algebra and equations","Measurement and mensuration","Graphs and data","Probability basics"]
  };
  schoolTopicMaps["Functional Mathematics"] = {
    9:["Numbers in everyday contexts","Ratio, rate and proportion","Percentages and financial literacy","Measurement and unit conversion","Tables, charts and data"],
    10:["Financial mathematics","Rates and variation","Measurement and scale","Interpreting data","Practical problem solving"]
  };
  schoolTopicMaps.Ethics = {
    9:["Moral reasoning","Personal responsibility","Respect and human dignity","Community and citizenship"],
    10:["Ethical decision making","Rights and responsibilities","Justice and fairness","Interfaith respect and social harmony"]
  };
  schoolTopicMaps["General Knowledge"][4]=["Pakistan's provinces and regions","Maps, directions and landforms","Community services and local government","Culture, festivals and heritage","Environment and responsible citizenship"];
  schoolTopicMaps["General Knowledge"][5]=["Pakistan's geography and neighbouring countries","National symbols and important institutions","Rights, responsibilities and citizenship","Natural resources and conservation","Communication, transport and technology"];
  schoolTopicMaps["Religious Education"]={
    1:["Respect, kindness and sharing","Family and community values","Stories and traditions","Care for people, animals and nature"],
    2:["Honesty and responsibility","Respecting different beliefs","Helping others and community service","Stories about kindness and courage"],
    3:["Fairness and keeping promises","Places, practices and traditions","Peaceful living with others","Care for the environment"],
    4:["Respectful understanding of different traditions","Moral choices in daily life","Community service and compassion","Peace, fairness and responsibility"],
    5:["Beliefs and traditions: respectful literacy","Human dignity and equal respect","Honesty, justice and service","Interfaith understanding and peaceful citizenship"],
    6:["Religious and ethical traditions in society","Respectful dialogue and listening","Rights, duties and compassion","Ethics in school and community"],
    7:["Values, conscience and decision-making","Religious diversity and shared civic life","Justice, generosity and service","Respectful discussion of beliefs"],
    8:["Ethics and social responsibility","Comparative understanding of traditions","Human rights and dignity","Conflict resolution and peaceful communities"],
    9:["Religion, ethics and society","Freedom of belief and respectful citizenship","Moral reasoning and contemporary issues","Community welfare and social responsibility"],
    10:["Ethical frameworks and public life","Religious diversity and constitutional citizenship","Justice, rights and responsibilities","Dialogue, tolerance and peaceful coexistence"]
  };
  const learningTemplate = {
    sections:["Learning objectives","Simple explanation","Key definitions","Step-by-step concept breakdown","Worked examples","Common misconceptions","Practice questions","MCQs with explained answers","Quick revision summary"],
    contentPolicy:"Only show authored learning material after subject-matter review and source attribution. Never invent official syllabus coverage."
  };
  return {version:"0.5.0",grades,schoolSubjects,boardRegistry,examTracks,examSources,schoolTopicMaps,learningTemplate};
})();