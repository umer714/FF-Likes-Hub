/* Mindora Grades 3-12 curriculum expansion.
   These are original, provisional topic maps for planning and lesson authoring.
   They are NOT represented as verified official chapter titles/order. */
(function(){
  const C=window.MINDORA_CURRICULUM;
  if(!C) return;
  const bands={
    primary:{
      Mathematics:["Whole numbers and place value","Addition and subtraction strategies","Multiplication and division","Fractions and equivalent parts","Measurement: length, mass and capacity","Time, calendar and money","Geometry: 2-D and 3-D shapes","Patterns, tables and data"],
      English:["Listening for key information","Reading comprehension and inference","Vocabulary and word families","Nouns, pronouns and verbs","Tenses and sentence structure","Adjectives, adverbs and prepositions","Punctuation and spelling","Guided paragraph and creative writing"],
      Urdu:["سبق خوانی اور عبارت فہمی","ذخیرہ الفاظ، مترادف اور متضاد","اسم، فعل اور بنیادی قواعد","واحد، جمع، مذکر اور مؤنث","جملوں کی درست ترتیب","املا اور رموزِ اوقاف","تصویر اور موضوع پر تحریر","کہانی، خط اور پیراگراف نویسی"],
      "General Science":["Living and non-living things","Plants and their life processes","Animals and their habitats","Human body, senses and health","Materials and their properties","Force, light, sound and simple machines","Earth, weather and space","Water, environment and conservation"],
      "Social Studies":["Family, school and community","Maps, directions and local geography","Pakistan: provinces and national identity","People, culture and diversity","Community helpers and public services","History through people and events","Resources, work and trade","Citizenship, rules and responsibilities"],
      "Computer Studies":["Digital devices and their uses","Parts of a computer","Keyboard, mouse and touch input","Files, folders and safe handling","Drawing and word-processing basics","Step-by-step instructions and algorithms","Internet awareness and online safety","Responsible digital citizenship"],
      "World Around Us":["People, places and communities","Maps and local environments","Plants, animals and habitats","Weather, water and natural resources","Health, safety and well-being","Pakistan's regions and national identity","Work, transport and communication","Environment and responsible citizenship"],
      "General Knowledge":["Pakistan's regions, provinces and national symbols","Local history, heritage and important people","Maps, directions and physical features","Weather, climate and natural resources","Community services and public institutions","Work, trade and economic activities","Citizenship, rights and responsibilities","Environmental care and sustainable choices"],
      "Waqfiyat e Aama":["پاکستان کے صوبے، علاقے اور قومی علامات","مقامی تاریخ، ثقافت اور اہم شخصیات","نقشے، سمتیں اور قدرتی خدوخال","موسم، آب و ہوا اور قدرتی وسائل","عوامی خدمات اور ادارے","پیشہ، تجارت اور معاشی سرگرمیاں","شہری ذمہ داریاں اور باہمی احترام","ماحول کی حفاظت اور وسائل کا درست استعمال"],
      "Information & Communication Technology":["Digital devices and their functions","Input, output and storage","Keyboard, mouse, touch and file management","Word processing and presentation basics","Digital information and safe search","Algorithms and introductory coding","Online safety and privacy","Responsible digital citizenship"],
      "Arts & Crafts":["Lines, shapes and visual patterns","Colour, texture and contrast","Drawing from observation","Painting and mixed media","Paper craft and model making","Local art and cultural patterns","Designing a simple visual message","Presenting and reflecting on artwork"],
      "Health & Physical Education":["Movement, balance and coordination","Personal hygiene and self-care","Healthy food, water and rest","Safe play and simple activity rules","Teamwork and sportsmanship","Basic fitness and well-being","Recognising unsafe situations","Respecting others during games"],
      Islamiat:["Allah's creation, blessings and gratitude","Core beliefs and Islamic values","Seerah and exemplary conduct","Truthfulness, trust and good manners","Worship: purpose and basic understanding","Cleanliness and daily etiquettes","Rights of parents, neighbours and community","Kindness, fairness and helping others"],
      "Religious Education":["Beliefs and values in the learner's tradition","Respect for different faiths","Stories and role models","Worship places and religious practices","Honesty, compassion and service","Peaceful coexistence and dialogue","Community responsibilities","Care for people and environment"],
      "Nazra Quran":["Arabic letter recognition and articulation","Joining letters and word reading","Harakat and basic reading signs","Sukoon, tashdeed and tanween where taught","Fluent reading practice with teacher guidance","Selected prescribed passages and short surahs","Listening, repetition and correction","Respect and care for the Quran"]
    },
    middle:{
      Mathematics:["Integers, rational numbers and operations","Ratio, rate and proportion","Fractions, decimals and percentages","Algebraic expressions and equations","Geometry, angles and constructions","Perimeter, area, surface area and volume","Statistics, graphs and probability","Number patterns and mathematical reasoning"],
      English:["Reading comprehension and textual evidence","Vocabulary, morphology and context","Parts of speech and phrase structure","Tenses, modals and subject-verb agreement","Clauses, conjunctions and sentence variety","Punctuation, spelling and editing","Formal and informal writing","Speaking, listening and presentations"],
      Urdu:["نثری و شعری اصناف کا مطالعہ","مرکزی خیال، خلاصہ اور تشریح","قواعد: اسم، فعل، صفت اور ضمیر","مرکب، جملے اور نحوی ساخت","محاورات، ضرب الامثال اور ذخیرہ الفاظ","درست املا اور رموزِ اوقاف","مضمون، خط، درخواست اور مکالمہ","تنقیدی مطالعہ اور زبانی اظہار"],
      "General Science":["Cells, tissues and organization of life","Nutrition, respiration and transport","Reproduction, growth and ecosystems","Matter, particles and physical changes","Elements, compounds and mixtures","Force, motion, energy and machines","Electricity, magnetism, waves and light","Earth systems, climate and sustainability"],
      "Computer Science":["Computer systems and data representation","Operating systems, files and networks","Algorithms, flowcharts and pseudocode","Programming concepts and debugging","Data handling, tables and spreadsheets","Internet, cybersecurity and privacy","Digital media and information literacy","Ethics, impact and responsible innovation"],
      "Social Studies":["Physical geography and map skills","Climate, population and resources","Ancient and regional civilizations","South Asian and Pakistan history","Government, constitution and citizenship","Economic activities and development","Culture, heritage and social diversity","Current issues and informed participation"],
      "History":["Using historical sources and timelines","Ancient and regional civilizations","South Asian history and cultural exchange","Muslim history and contributions","The history of the Pakistan movement","Constitutional and political development","Regional heritage and historical places","Interpreting evidence and historical change"],
      "Geography":["Physical geography and map skills","Climate, weather and natural hazards","Population, settlement and migration","Water, land and natural resources","Agriculture, industry and services","Transport, trade and connectivity","Pakistan's regions and neighbouring areas","Environment and sustainable resource use"],
      "Arabic":["Arabic letters, sounds and pronunciation","Everyday vocabulary and meanings","Nouns, verbs and simple sentence patterns","Reading short guided passages","Basic grammar and word forms","Listening and speaking practice","Writing words and short sentences","Understanding familiar classroom expressions"],
      "Tarjuma Tul Quran":["Quranic vocabulary and key meanings","Understanding selected prescribed passages","Themes of faith and worship","Moral guidance and good conduct","Rights, responsibilities and compassion","Reflection on creation and gratitude","Connecting teachings with daily life","Revision with teacher-guided explanation"],
      Islamiat:["Tawheed, Risalat and Akhirat","Quranic guidance and selected teachings","Seerah: major events and lessons","Hadith and application of Sunnah","Ibadat and their ethical significance","Islamic manners, rights and responsibilities","Justice, compassion and social welfare","Muslim history and contributions"],
      "Religious Education":["Foundational teachings and sacred texts","Religious figures and historical narratives","Prayer, worship and festivals","Ethical decision-making","Religious diversity and mutual respect","Community service and social justice","Peacebuilding and conflict resolution","Faith, environment and shared citizenship"]
    },
    secondary:{
      Mathematics:["Number systems, sets and real numbers","Algebraic expressions, factorization and formulae","Linear equations, inequalities and variation","Functions, graphs and coordinate geometry","Geometry, congruence and similarity","Trigonometry and applications","Mensuration and measurement","Statistics, probability and mathematical modelling"],
      "General Mathematics":["Numbers, operations and estimation","Ratio, proportion and percentages","Algebra and equations","Geometry and constructions","Mensuration and practical measurement","Graphs, statistics and probability","Financial mathematics","Mathematical reasoning and applications"],
      English:["Comprehension, analysis and inference","Vocabulary and contextual meaning","Grammar, clauses and sentence correction","Tenses, voice and reported speech","Summary, précis and note-making","Formal letters, applications and reports","Essays, narratives and descriptive writing","Oral communication and presentation"],
      Urdu:["نثر، نظم اور اصنافِ ادب","تفہیم، خلاصہ اور مرکزی خیال","تشریح، حوالہ اور ادبی جائزہ","قواعد، جملہ سازی اور محاورات","مضمون، درخواست، خط اور رپورٹ","تخلیقی و تنقیدی تحریر","املا، تلفظ اور زبان کی صحت","زبانی اظہار اور مطالعہ"],
      Physics:["Physical quantities, units and measurement","Kinematics and dynamics","Work, energy and power","Properties of matter and thermal physics","Waves, sound and light","Electricity and circuits","Magnetism and electromagnetism","Atomic, nuclear and modern physics"],
      Chemistry:["Fundamental concepts and atomic structure","Chemical bonding and periodic trends","States of matter and solutions","Chemical reactions and stoichiometry","Acids, bases and salts","Energetics, rates and equilibrium","Electrochemistry and environmental chemistry","Organic chemistry and functional groups"],
      Biology:["Biological organization and cell biology","Biological molecules and enzymes","Bioenergetics and metabolism","Plant structure, transport and physiology","Human body systems and homeostasis","Reproduction, inheritance and variation","Evolution, ecology and biodiversity","Health, disease and biotechnology"],
      "Computer Science":["Computer systems and architecture","Data representation and logic","Algorithms, problem-solving and programming","Data structures and software development","Databases and information systems","Networks, internet and cybersecurity","Web technologies and digital applications","Ethics, privacy and emerging technologies"],
      "Pakistan Studies":["Ideological foundations and historical context","Muslim reform movements and freedom struggle","Creation and constitutional development of Pakistan","Geography, climate and natural resources","Population, culture and national integration","Economy, agriculture and industry","Governance, citizenship and institutions","Regional cooperation and contemporary challenges"],
      Islamiat:["Quranic teachings and selected Surahs","Hadith and Sunnah","Faith, worship and moral development","Seerah and the rightly guided period","Islamic social system and human rights","Economic and civic responsibilities","Contemporary ethical questions","Islamic civilization and scholarship"],
      Ethics:["Moral reasoning and personal responsibility","Human dignity and rights","Honesty, justice and fairness","Family, society and civic duties","Religious and cultural diversity","Peace, tolerance and conflict resolution","Environment and shared responsibility","Ethical choices in modern life"]
    },
    higherSecondary:{
      English:["Advanced comprehension and critical reading","Academic vocabulary and language use","Grammar, syntax and editing","Summary and analytical response","Argumentative and discursive writing","Formal communication and reports","Literary/non-literary text analysis","Presentation and research communication"],
      Urdu:["اعلیٰ نثری و شعری مطالعہ","ادبی تحریکیں اور اصناف","تشریح، تنقید اور تجزیہ","لسانیات اور اعلیٰ قواعد","تحقیقی و استدلالی تحریر","مضمون، رپورٹ اور رسمی مراسلت","ادبی شخصیات اور تاریخی تناظر","زبانی ابلاغ اور علمی اظہار"],
      Islamiat:["Quranic concepts and thematic study","Hadith, Sunnah and principles","Aqeedah, worship and spiritual development","Seerah and Islamic history","Islamic jurisprudence and ethics","Social justice, rights and responsibilities","Contemporary issues and applied ethics","Muslim intellectual and cultural contributions"],
      "Pakistan Studies":["Pakistan movement and constitutional history","Political and administrative development","Physical and human geography","Economy, planning and development","Society, culture and national identity","Foreign relations and regional affairs","Governance, rights and public policy","Contemporary national challenges"]
    }
  };
  const subjectNames={
    3:["Mathematics","English","Urdu","General Science","Social Studies","Computer Studies","Islamiat","Religious Education","Nazra Quran"],
    4:["Mathematics","English","Urdu","General Science","Social Studies","Computer Studies","Islamiat","Religious Education","Nazra Quran"],
    5:["Mathematics","English","Urdu","General Science","Social Studies","Computer Studies","Islamiat","Religious Education","Nazra Quran"],
    6:["Mathematics","English","Urdu","General Science","Computer Science","Social Studies","Islamiat","Religious Education","Nazra Quran"],
    7:["Mathematics","English","Urdu","General Science","Computer Science","Social Studies","Islamiat","Religious Education","Nazra Quran"],
    8:["Mathematics","English","Urdu","General Science","Computer Science","Social Studies","Islamiat","Religious Education","Nazra Quran"],
    9:["Mathematics","General Mathematics","English","Urdu","Physics","Chemistry","Biology","Computer Science","Pakistan Studies","Islamiat","Ethics"],
    10:["Mathematics","General Mathematics","English","Urdu","Physics","Chemistry","Biology","Computer Science","Pakistan Studies","Islamiat","Ethics"]
  };
  const hssc={
    common:["English","Urdu","Islamiat","Pakistan Studies"],
    "Pre-Medical":["Physics","Chemistry","Biology"],
    "Pre-Engineering":["Physics","Chemistry","Mathematics"],
    "ICS":["Mathematics","Computer Science","Physics"],
    "ICS-Statistics":["Mathematics","Computer Science","Statistics"],
    Commerce:["Accounting","Economics","Business Studies","Principles of Commerce","Commercial Geography"],
    Humanities:["Civics","Education","Psychology","Sociology","Economics","History","Geography","Fine Arts","Statistics"]
  };
  const hsscTopics={
    Physics:["Measurements and vectors","Motion and force","Work, energy and power","Circular motion and oscillations","Waves and physical optics","Thermal physics","Electricity and magnetism","Modern physics and applications"],
    Chemistry:["Atomic structure and periodicity","Chemical bonding","States of matter","Chemical energetics and kinetics","Chemical equilibrium","Solutions and electrochemistry","Fundamental organic chemistry","Hydrocarbons and functional groups"],
    Biology:["Cell structure and biological molecules","Enzymes and bioenergetics","Diversity and classification","Plant form and function","Animal form and function","Human physiology and homeostasis","Genetics and evolution","Ecology and biotechnology"],
    Mathematics:["Functions, limits and continuity","Differentiation and applications","Integration and applications","Analytical geometry and conics","Vectors and three-dimensional geometry","Sequences, series and complex numbers","Probability and statistics","Mathematical modelling"],
    "Computer Science":["Programming fundamentals and problem-solving","Data structures and algorithms","Object-oriented programming concepts","Database design and SQL","Computer architecture and operating systems","Networks and cybersecurity","Software engineering","Web, AI and emerging technologies"],
    Statistics:["Data collection and presentation","Descriptive statistics","Probability and distributions","Sampling and estimation","Correlation and regression","Statistical inference","Time series and index numbers","Applied statistical analysis"],
    Accounting:["Accounting principles and concepts","Recording transactions and ledgers","Trial balance and adjustments","Financial statements","Partnership and company accounts","Cost and management accounting","Analysis and interpretation","Accounting systems and controls"],
    Economics:["Basic economic concepts and scarcity","Demand, supply and market equilibrium","Elasticity and consumer behaviour","Production and costs","Market structures","National income and macroeconomic indicators","Money, banking and public finance","International trade and development"],
    "Business Studies":["Nature and functions of business","Forms of business ownership","Management and leadership","Marketing principles and strategy","Human resource management","Operations and quality","Finance and entrepreneurship","Business environment and ethics"],
    "Principles of Commerce":["Trade and commercial functions","Business communication and documentation","Banking and financial services","Insurance and risk","Transportation and warehousing","Marketing and distribution","Entrepreneurship","Digital commerce and consumer protection"],
    "Commercial Geography":["Resources and economic geography","Agriculture and food systems","Energy and mineral resources","Manufacturing and industrial regions","Transport and trade routes","Population and urbanization","Regional economic patterns","Sustainable development"],
    Civics:["Citizenship and civic identity","Constitution and state institutions","Democracy and representation","Rights, duties and rule of law","Local government and public services","Political participation","Media literacy and public opinion","Global citizenship"],
    Education:["Foundations and aims of education","Learning theories and development","Curriculum and pedagogy","Assessment and evaluation","Classroom management","Educational psychology","Inclusive education","Education systems and policy"],
    Psychology:["Introduction to psychology and research","Biological bases of behaviour","Sensation, perception and attention","Learning, memory and cognition","Motivation and emotion","Personality and individual differences","Development and social behaviour","Mental health and applied psychology"],
    Sociology:["Sociological perspectives and methods","Culture, socialization and identity","Social groups and institutions","Family, education and religion","Social stratification and inequality","Population, urbanization and change","Deviance, law and social control","Globalization and contemporary society"],
    History:["Historical methods and sources","Ancient and medieval societies","Early modern transformations","Colonialism and resistance","South Asian history","Pakistan movement and state formation","Modern world events","Historical interpretation and citizenship"],
    Geography:["Geographical skills and spatial data","Physical landscapes and processes","Climate and environmental systems","Population and settlement","Agriculture, industry and services","Transport, trade and globalization","Pakistan and regional geography","Sustainability and resource management"],
    "Fine Arts":["Elements and principles of design","Drawing and observational studies","Colour theory and composition","Painting and mixed media","Art history and cultural traditions","Three-dimensional form and craft","Visual communication","Portfolio development and critique"]
  };
  const buildMap=(board)=>{
    const grades={};
    const resolve=(subject,band)=>{
      if(bands[band][subject]) return bands[band][subject];
      if(subject==="General Knowledge") return bands.primary["General Knowledge"]||earlyPrimary["General Knowledge"];
      if(subject==="Waqfiyat e Aama") return bands.primary["Waqfiyat e Aama"]||earlyPrimary["Waqfiyat e Aama"];
      if(subject==="Akhlaqiat / Religious Education") return earlyPrimary["Akhlaqiat / Religious Education"];
      if(subject==="Muasharti Uloom / Social Studies") return bands.primary["Social Studies"];
      if(subject==="Science") return bands.primary["General Science"];
      if(subject==="General Mathematics") return bands.secondary["General Mathematics"];
      if(subject==="Islamic Studies") return bands.secondary.Islamiat;
      return null;
    };
    for(let g=3;g<=8;g++){
      const band=g<=5?"primary":"middle";
      grades[g]={};
      const configured=C.boardSubjects?.[board]?.[g];
      const subjects=configured?.length?configured:subjectNames[g];
      for(const subject of subjects){
        const topics=resolve(subject,band);
        if(topics) grades[g][subject]=topics.slice();
      }
    }
    for(let g=9;g<=10;g++){
      grades[g]={};
      for(const subject of subjectNames[g]){
        const topics=resolve(subject,"secondary");
        if(topics) grades[g][subject]=topics.slice();
      }
    }
    for(let g=11;g<=12;g++){
      grades[g]={};
      for(const subject of hssc.common) grades[g][subject]=(bands.higherSecondary[subject]||[]).slice();
      for(const [stream,subjects] of Object.entries(hssc)){
        if(stream==="common") continue;
        for(const subject of subjects){
          const topics=hsscTopics[subject]||bands.higherSecondary[subject]||[];
          grades[g][subject]=topics.slice();
        }
      }
    }
    return grades;
  };
  const earlyPrimary={
    English:["Listening and speaking politely","Alphabet and letter-sound recognition","Everyday vocabulary and naming words","Reading simple words and sentences","Basic phonics and word families","Following short instructions","Writing letters and simple sentences","Picture talk and guided expression"],
    Urdu:["حروفِ تہجی کی پہچان","درست آوازیں اور تلفظ","آسان الفاظ پڑھنا","روزمرہ الفاظ اور معنی","سادہ جملے بولنا اور پڑھنا","سن کر ہدایات پر عمل","حروف اور الفاظ کی لکھائی","تصویر دیکھ کر بات کرنا"],
    "General Knowledge":["میرا تعارف اور میرا خاندان","گھر، اسکول اور محلہ","جسم کے حصے اور حواس","پودے اور جانور","موسم اور روزمرہ مشاہدات","صفائی اور صحت مند عادات","پاکستان اور قومی علامات","سڑک اور گھر کی حفاظت"],
    "World Around Us":["My family and home","My school and neighbourhood","Body parts and the five senses","Plants and animals","Weather and water","Health and cleanliness","Pakistan and national symbols","Safety at home and on roads"],
    "Tajveedi Qaida":["Arabic letter recognition","Correct letter sounds","Joining letters","Zabar, zer and pesh","Sukoon and basic reading signs","Reading simple Arabic combinations","Teacher-guided pronunciation practice","Respect and care for the Quran"],
    "Waqfiyat e Aama":["میرا خاندان اور گھر","میرا اسکول اور محلہ","جسم اور پانچ حواس","پودے اور جانور","موسم اور پانی","صفائی اور صحت","پاکستان کا تعارف","حفاظتی اصول"],
    "General Science":["جاندار اور بے جان چیزیں","انسانی جسم اور حواس","پودوں کی بنیادی ضروریات","جانور اور ان کے مسکن","پانی اور اس کے استعمال","موسم اور روزمرہ تبدیلیاں","عام مادّے اور ان کی خصوصیات","صفائی اور ماحول"],
    "Computer Studies":["ڈیجیٹل آلات کا تعارف","کمپیوٹر کے بنیادی حصے","کی بورڈ اور ماؤس کی پہچان","کمپیوٹر استعمال کرنے کے آداب","تصویر اور آواز کے ڈیجیٹل ذرائع","سادہ ہدایات کی ترتیب","ذاتی معلومات کی حفاظت","استاد کی نگرانی میں عملی مشق"],
    "Information & Communication Technology":["ڈیجیٹل آلات کی پہچان","کمپیوٹر اور ٹیبلٹ کے بنیادی حصے","کی بورڈ، ماؤس اور ٹچ","آلات کو محفوظ طریقے سے استعمال کرنا","تعلیمی مواد دیکھنا اور سننا","سادہ مرحلہ وار ہدایات","ذاتی معلومات محفوظ رکھنا","استاد کی نگرانی میں مشق"],
    Islamiat:["اللہ تعالیٰ کی نعمتیں اور شکر","اسلامی عقائد کا ابتدائی تعارف","رسول اللہ ﷺ سے محبت","سچائی اور امانت داری","والدین اور اساتذہ کا احترام","صفائی اور پاکیزگی","سلام اور روزمرہ آداب","دوسروں کی مدد اور نرمی"],
    "Religious Education":["اپنی مذہبی روایت کا تعارف","اچھے اخلاق اور سچائی","خاندان اور بڑوں کا احترام","عبادت گاہوں کا احترام","مختلف مذاہب کے لوگوں سے حسنِ سلوک","مدد، ہمدردی اور امن","صفائی اور مشترکہ جگہوں کا خیال","اچھے شہری کی ذمہ داریاں"],
    "Nazra Quran":["عربی حروف کی پہچان","حروف کی آوازیں اور ادائیگی","حروف کو ملانے کی ابتدائی مشق","زبر، زیر اور پیش کا تعارف","آسان قرآنی الفاظ کی مشق","استاد کے ساتھ درست تلاوت","منتخب مختصر سورتوں کی مشق","قرآنِ پاک کا ادب"],
    "Akhlaqiat / Religious Education":["اچھے اخلاق اور سچائی","احترام اور ہمدردی","گھر اور اسکول کی ذمہ داریاں","مختلف عقائد کا احترام","امن اور مل جل کر رہنا","صفائی اور ماحول","دوسروں کی مدد","ذمہ دارانہ رویہ"],
    "Arts & Crafts":["لکیریں اور بنیادی شکلیں","رنگوں کی پہچان","سادہ ڈرائنگ","کاغذی دستکاری","مشاہدے سے تصویر بنانا","رنگ بھرنے کی مشق","اشکال سے نمونے بنانا","اپنے کام کی نمائش"],
    "Health & Physical Education":["جسمانی حرکت اور توازن","صفائی اور ذاتی نگہداشت","بنیادی جسمانی سرگرمیاں","کھیل کے آسان اصول","مل جل کر کھیلنا","محفوظ کھیل اور احتیاط","صحت مند خوراک اور پانی","آرام اور روزمرہ معمول"]
  };
  for(const board of ["Punjab Boards","Federal Board (FBISE)"]){
    C.boardTopicMaps[board]=C.boardTopicMaps[board]||{grades:{}};
    C.boardTopicMaps[board].grades=C.boardTopicMaps[board].grades||{};
    for(let g=1;g<=2;g++){
      C.boardTopicMaps[board].grades[g]=C.boardTopicMaps[board].grades[g]||{};
      const existing=C.boardTopicMaps[board].grades[g];
      const subjectList=C.boardSubjects?.[board]?.[g]||[];
      for(const subject of subjectList){
        if(existing[subject]) continue;
        const key=subject==="Akhlaqiat / Religious Education"?"Akhlaqiat / Religious Education":subject;
        const topics=earlyPrimary[key]||earlyPrimary[subject]||bands.primary[subject];
        if(topics) existing[subject]=topics.slice();
      }
    }
    for(let g=1;g<=2;g++){
      C.boardSubjects[board][g]=Object.keys(C.boardTopicMaps[board].grades[g]||{});
    }
  }
  const source={
    "Punjab Boards":{title:"Punjab grade 3-12 planning map",authority:"PECTAA / Punjab textbook authorities; relevant BISE and applicable higher-secondary board",url:"https://pectaa.edu.pk/books-and-publications/",status:"provisional-topic-domains; exact official chapter mapping pending",note:"Original subject-domain map for curriculum planning. It is not a verified textbook chapter list, official sequence, or examination syllabus."},
    "Federal Board (FBISE)":{title:"Federal/NCC and FBISE grade 3-12 planning map",authority:"NCC / MoFEPT for Grades I-VIII; FBISE for SSC; applicable higher-secondary board scheme for Grades XI-XII",url:"https://ncc.gov.pk/; https://fbise.edu.pk/syllabus.php",status:"provisional-topic-domains; exact official chapter mapping pending",note:"Keep Federal school standards, FBISE SSC syllabus and HSSC stream requirements distinct. This map is a planning index, not a verified official chapter sequence."}
  };
  for(const board of ["Punjab Boards","Federal Board (FBISE)"]){
    const map=buildMap(board);
    C.boardTopicMaps[board]=C.boardTopicMaps[board]||{};
    C.boardTopicMaps[board].grades={...(C.boardTopicMaps[board].grades||{}),...map};
    C.boardTopicMaps[board].sourceByGrade=C.boardTopicMaps[board].sourceByGrade||{};
    for(let g=3;g<=12;g++){
      C.boardTopicMaps[board].sourceByGrade[g]={
        title:source[board].title+" — Grade "+g,
        authority:source[board].authority,
        url:source[board].url,
        status:source[board].status,
        coverage:"provisional",
        note:source[board].note
      };
    }
    C.boardTopicMaps[board].coverageNote=source[board].note;
  }
  C.boardSubjects=C.boardSubjects||{};
  for(const board of ["Punjab Boards","Federal Board (FBISE)"]){
    C.boardSubjects[board]=C.boardSubjects[board]||{};
    for(let g=3;g<=10;g++) C.boardSubjects[board][g]=Object.keys(C.boardTopicMaps[board].grades[g]||{});
    C.boardSubjects[board][11]=Object.keys(C.boardTopicMaps[board].grades[11]||{});
    C.boardSubjects[board][12]=Object.keys(C.boardTopicMaps[board].grades[12]||{});
  }
  if(C.schoolContentSystem){
    C.schoolContentSystem.version="1.5.0";
    C.schoolContentSystem.coverageGrades=Array.from({length:12},(_,i)=>i+1);
    C.schoolContentSystem.boardCoverageMatrix=Object.fromEntries(["Punjab Boards","Federal Board (FBISE)"].map(board=>[
      board,Array.from({length:12},(_,i)=>{
        const grade=i+1, subjects=Object.keys(C.boardTopicMaps[board].grades[grade]||{});
        const authored=grade===1&&board==="Punjab Boards"?["Mathematics"]:grade===2&&board==="Punjab Boards"?["Mathematics","English","Urdu","Waqfiyat e Aama","Islamiat","Nazra Quran","Akhlaqiat / Religious Education"]:[];
        return {grade,authority:board==="Punjab Boards"?"PECTAA / Punjab textbook authorities":grade<=8?"NCC / MoFEPT / Federal school authorities":grade<=10?"FBISE":"Applicable HSSC board and stream scheme",status:subjects.length?(grade<=2?"partial-subject-maps":"provisional-topic-domains"):"chapter-map-pending",mappedSubjects:subjects,lessonStatus:authored.length?"partial-lessons-authored-review-pending":"topic-map-only; detailed lessons not yet authored"};
      })
    ]));
  }
  if(C.grades){
    for(let g=3;g<=10;g++){
      const band=g<=5?"primary":g<=8?"middle":"secondary";
      C.grades[g]=C.grades[g]||{grade:g,band:band==="primary"?"Primary":band==="middle"?"Middle":"Secondary",subjects:[]};
      C.grades[g].subjects=Object.keys(buildMap("Punjab Boards")[g]||{});
    }
    for(let g=11;g<=12;g++){
      C.grades[g]={grade:g,band:"Higher Secondary",subjects:[...new Set([...hssc.common,...Object.values(hssc).flat()])],streams:Object.keys(hssc).filter(x=>x!=="common")};
    }
  }
  C.schoolSubjects=C.schoolSubjects||{};
  C.schoolSubjects.higherSecondary=[...new Set([...hssc.common,...Object.values(hssc).flat()])];
  C.schoolContentSystem.gradeBands={primary:[1,2,3,4,5],middle:[6,7,8],secondary:[9,10],higherSecondary:[11,12]};
  if(C.schoolContentSystem?.boardCoverageMatrix){
    for(const board of ["Punjab Boards","Federal Board (FBISE)"]){
      C.schoolContentSystem.boardCoverageMatrix[board]=Array.from({length:12},(_,i)=>{
        const grade=i+1, subjects=Object.keys(C.boardTopicMaps[board].grades[grade]||{});
        const prior=C.schoolContentSystem.boardCoverageMatrix[board][i]||{};
        return {...prior,grade,mappedSubjects:subjects};
      });
    }
  }
  C.gradeStreamOptions={11:["Pre-Medical","Pre-Engineering","ICS","ICS-Statistics","Commerce","Humanities"],12:["Pre-Medical","Pre-Engineering","ICS","ICS-Statistics","Commerce","Humanities"]};
  const streamSubjectMap={common:hssc.common,...Object.fromEntries(Object.entries(hssc).filter(([k])=>k!=="common"))};
  C.gradeStreamSubjects={11:streamSubjectMap,12:streamSubjectMap};
  C.curriculumExpansion={version:"1.5.0",gradesCovered:[3,4,5,6,7,8,9,10,11,12],boards:["Punjab Boards","Federal Board (FBISE)"],streamOptions:C.gradeStreamOptions,disclaimer:"Grades 3-12 topic domains are original provisional planning maps, not verified official chapter titles/order. Detailed lesson packs and official source alignment remain separate completion requirements."};
})();
