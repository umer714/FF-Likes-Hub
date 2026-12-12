/* Mindora dual-board curriculum layer — source-aware, not a substitute for official syllabi. */
(function(){
  const C=window.MINDORA_CURRICULUM;
  if(!C) return;
  const primarySchoolBoards=["Punjab Boards","Federal Board (FBISE)"];
  const boardProfiles={
    "Punjab Boards":{
      code:"punjab",label:"Punjab Board",authority:"Punjab Education, Curriculum, Training and Assessment Authority (PECTAA) / Punjab textbook authorities",
      academicSession:"2026-27",sourceType:"PECTAA curriculum, grade-wise e-books and current Smart Syllabus",
      urls:["https://pectaa.edu.pk/curriculum-compliance/","https://pectaa.edu.pk/books-and-publications/","https://www.elearn.gov.pk/"],
      gradeSources:{
        primary:{authority:"PECTAA / Punjab textbook authorities",sourceType:"Grades I-V curriculum standards and current official e-books",urls:["https://pectaa.edu.pk/curriculum-compliance/","https://pectaa.edu.pk/books-and-publications/"],note:"Use the current grade-wise PECTAA curriculum and e-book. Confirm the subject, medium (Urdu/English) and academic-year edition."},
        middle:{authority:"PECTAA / Punjab textbook authorities",sourceType:"Grade VI-VIII curriculum and official textbook library",urls:["https://pectaa.edu.pk/books-and-publications/","https://www.elearn.gov.pk/"],note:"Verify each subject against the current Punjab textbook edition and applicable curriculum/SLO document. Do not substitute a generic topic outline for the official chapter order."},
        secondary:{authority:"PECTAA / Punjab Boards",sourceType:"2026-27 Smart Syllabus, prescribed textbooks and BISE notices",urls:["https://pectaa.edu.pk/curriculum-compliance/","https://pectaa.edu.pk/books-and-publications/"],note:"Check the current 2026-27 Smart Syllabus, deleted topics, prescribed textbooks, pairing scheme and the relevant BISE notice for the student's examination session."}
      },
      note:"Punjab pathway: verify the current grade, subject, medium and academic-session source before marking a chapter complete. Smart Syllabus and examination notices can change by year."
    },
    "Federal Board (FBISE)":{
      code:"federal",label:"Federal Curriculum / FBISE",authority:"National Curriculum Council (NCC) / Ministry of Federal Education for school grades; FBISE for SSC examinations",
      examinationAuthority:"Federal Board of Intermediate and Secondary Education (FBISE)",
      academicSession:"2026-27",sourceType:"NCC / Federal school curriculum for Grades I-VIII; FBISE syllabus, scheme, SLOs and model papers for SSC Grades IX-X",
      urls:["https://ncc.gov.pk/","https://www.mofept.gov.pk/","https://fbise.edu.pk/syllabus.php","https://fbise.edu.pk/curriculum_model_paper.php"],
      gradeSources:{
        primary:{authority:"National Curriculum Council / Ministry of Federal Education",sourceType:"New National Curriculum of Pakistan (NNCP 2026), Grades I-V",urls:["https://ncc.gov.pk/","https://www.mofept.gov.pk/"],note:"For Grades I-V, use the approved NNCP 2026 subject standards and applicable Federal school textbook edition. FBISE is not the primary-grade examination authority; do not label these chapters as an FBISE SSC syllabus."},
        middle:{authority:"National Curriculum Council / Federal Directorate of Education",sourceType:"Federal middle-school curriculum and subject assessment frameworks, Grades VI-VIII",urls:["https://ncc.gov.pk/","https://www.mofept.gov.pk/"],note:"Use the latest approved subject curriculum, SLOs and assessment framework for Grades VI-VIII. Treat draft documents as drafts until an approved/current version is confirmed."},
        secondary:{authority:"Federal Board of Intermediate and Secondary Education (FBISE)",sourceType:"FBISE SSC-I / SSC-II syllabus, revised scheme, model papers and textbook notices",urls:["https://fbise.edu.pk/syllabusSSC-I.php","https://fbise.edu.pk/syllabusSSC-II.php","https://fbise.edu.pk/curriculum_model_paper.php","https://fbise.edu.pk/allpaper.php"],note:"For Grades IX-X, use the applicable FBISE SSC scheme, subject syllabus/SLOs, assessment framework, model papers and current textbook notice. Confirm cohort and examination-year changes before claiming complete coverage."}
      },
      note:"Federal pathway: Grades I-VIII follow the relevant Federal/NCC school curriculum and approved textbook sources; FBISE's board examination syllabus applies at SSC Grades IX-X. Keep these authorities distinct."
    }
  };
  Object.entries(boardProfiles).forEach(([name,p])=>{
    const old=C.boardRegistry[name]||{};
    C.boardRegistry[name]={...old,...p,status:name==="Punjab Boards"?"official-textbook-library":"official-index"};
  });
  C.primarySchoolBoards=primarySchoolBoards;
  C.boardSubjects={
    "Punjab Boards":{
      1:["English","Urdu","Mathematics","General Knowledge","Waqfiyat e Aama","Islamiat","Tajveedi Qaida","Akhlaqiat / Religious Education"],
      2:["English","Urdu","Mathematics","Waqfiyat e Aama","Islamiat","Nazra Quran","Akhlaqiat / Religious Education"],
      3:["English","Urdu","Mathematics","General Knowledge","Waqfiyat e Aama","Islamiat","Nazra Quran","Akhlaqiat / Religious Education"],
      4:["English","Urdu","Mathematics","General Science","Muasharti Uloom / Social Studies","Islamiat","Nazra Quran","Akhlaqiat / Religious Education"],
      5:["English","Urdu","Mathematics","General Science","Muasharti Uloom / Social Studies","Islamiat","Nazra Quran","Akhlaqiat / Religious Education"],
      6:["English","Urdu","Mathematics","General Science","Computer Science","History","Geography","Islamiat","Tarjuma Tul Quran","Religious Education","Arabic"],
      7:["English","Urdu","Mathematics","General Science","Computer Science","History","Geography","Islamiat","Tarjuma Tul Quran","Religious Education","Arabic"],
      8:["English","Urdu","Mathematics","General Science","Computer Science","History","Geography","Islamiat","Tarjuma Tul Quran","Religious Education","Arabic"]
    },
    "Federal Board (FBISE)":{
      1:["English","Urdu","Mathematics","World Around Us","Information & Communication Technology","Arts & Crafts","Health & Physical Education","Islamiat","Nazra Quran","Religious Education"],
      2:["English","Urdu","Mathematics","World Around Us","Information & Communication Technology","Arts & Crafts","Health & Physical Education","Islamiat","Nazra Quran","Religious Education"],
      3:["English","Urdu","Mathematics","World Around Us","Information & Communication Technology","Arts & Crafts","Health & Physical Education","Islamiat","Nazra Quran","Religious Education"],
      4:["English","Urdu","Mathematics","Science","Social Studies","Information & Communication Technology","Arts & Crafts","Health & Physical Education","Islamiat","Nazra Quran","Religious Education"],
      5:["English","Urdu","Mathematics","Science","Social Studies","Information & Communication Technology","Arts & Crafts","Health & Physical Education","Islamiat","Nazra Quran","Religious Education"],
      6:["English","Urdu","Mathematics","General Science","Computer Science","History","Geography","Islamiat","Religious Education"],
      7:["English","Urdu","Mathematics","General Science","Computer Science","History","Geography","Islamiat","Religious Education"],
      8:["English","Urdu","Mathematics","General Science","Computer Science","History","Geography","Islamiat","Religious Education"]
    }
  };
  C.boardTopicMaps={
    "Punjab Boards":{
      source:{title:"Mathematics Grade 1 — PECTAA 2026-27 textbook structure",authority:"Punjab Education, Curriculum, Training and Assessment Authority (PECTAA)",url:"https://pectaa.edu.pk/books-and-publications/",session:"2026-27",status:"official-textbook-structure;subtopic-verification-pending",coverage:"partial",note:"Six-unit structure is listed by PECTAA. Detailed subtopic order and exercise references require direct edition review."},
      sourceByGrade:{
        1:{title:"Mathematics Grade 1 — PECTAA 2026-27 textbook structure",authority:"PECTAA",url:"https://pectaa.edu.pk/books-and-publications/",status:"official-textbook-structure;subtopic-verification-pending"},
        2:{title:"Punjab Grade 2 Mathematics — PECTAA 2026-27 book plus PEF AY 2026-27 SLO support map",authority:"PECTAA textbook listing; Punjab Education Foundation partner-school Content Book",url:"https://pectaa.edu.pk/books-and-publications/",supportUrl:"https://www.pef.edu.pk/pdf/downloads/Content-List/Content%20Book%20Primary%2020-4-2026.pdf",status:"textbook-units-listed;38-original-lessons-authored;teacher-review-pending",lessonStatus:"partial-subject-lessons-authored-review-pending",subjectMapStatus:"provisional-learning-outcomes;official-textbook-chapter-order-verification-pending",note:"PEF weekly SLO sequence is for PEF partner schools. Use as supplementary Punjab learning-outcome guidance, not as a claim that every Punjab school follows the same weekly scheme."},
        3:{title:"Punjab Grade 3 Mathematics — original topic lesson set",authority:"PECTAA / Punjab textbook authorities",url:"https://pectaa.edu.pk/books-and-publications/",status:"26-original-topic-lessons-authored;official-chapter-order-verification-pending",lessonStatus:"original-lessons-authored-review-pending",subjectMapStatus:"provisional-topic-map;official-textbook-chapter-order-verification-pending",note:"The 26 lesson packs are original learning support mapped to the Grade 3 Mathematics topic list in this project. Verify exact PECTAA 2026-27 textbook chapter sequence, terminology and exercise references before treating the map as official."}
      },
      grades:{
        1:{Mathematics:["Numbers 0 to 9","Numbers up to 100","Place value: tens and ones","Comparing and ordering numbers","Addition within 20","Subtraction within 20","Addition and subtraction stories","Comparing length and mass","Pakistani coins and notes","Changing money and equivalent amounts","Adding and subtracting money","Telling time to the hour","Days of the week and daily routines","Basic 2-D shapes and patterns","Position and directions"]},
        2:{Mathematics:["Ordinal numbers from 1st to 20th","Reading and writing numbers to 999","Place value: hundreds, tens and ones","Comparing two-digit and three-digit numbers","Comparing three-digit numbers","Counting backwards by ten","Ascending and descending order to 999","Skip counting in tens and hundreds","Numbers to 1,000","Two-digit addition with carrying","Three-digit addition without carrying","Three-digit addition with carrying","Addition word problems and mental strategies","Two-digit subtraction with borrowing","Three-digit subtraction without borrowing","Three-digit subtraction with borrowing","Mixed addition and subtraction problems","Multiplication as repeated addition","Skip-counting and multiplication tables 2, 3, 4, 5 and 10","Multiplication word problems","Division as equal sharing and successive subtraction","Division within multiplication tables","Mixed operations in real-life situations","Fractions: equal parts, halves, thirds and quarters","Unit fractions and fractions up to tenths","Measuring length in centimetres and metres","Measuring mass in grams and kilograms","Measuring capacity in litres and millilitres","Adding and subtracting measurements in the same unit","Reading time to five-minute intervals","Hours in a day and minutes in an hour","a.m. and p.m.; solar and Islamic calendars","2-D figures: square, rectangle, triangle, circle and parts of circles","Vertices and sides of 2-D shapes","Straight lines and curves","Drawing straight lines with a ruler","Geometrical patterns by shape, size and orientation","3-D objects: cube, cuboid, cylinder, cone and sphere"],
        English:["Listening and following classroom instructions","Reading short stories and answering questions","Using context to understand new words","Naming words: common and proper nouns","Pronouns in simple sentences","Singular and plural nouns","Masculine and feminine words","Action words and simple present tense","Describing words: adjectives","Articles a, an and the","Prepositions of place","Capital letters and end punctuation","Writing complete sentences","Guided paragraph writing","Picture description and oral retelling"],
        Urdu:["سبق خوانی اور روانی سے پڑھنا","عبارت فہمی اور سوالات کے جواب","الفاظ کے معنی اور درست استعمال","اسم اور فعل کی پہچان","واحد اور جمع","مذکر اور مؤنث","متضاد الفاظ","ہم معنی الفاظ","سادہ جملے بنانا","درست املا اور خوش خطی","رموزِ اوقاف کا ابتدائی استعمال","تصویر دیکھ کر چند جملے لکھنا","مختصر پیراگراف نویسی","کہانی سننا اور اپنے الفاظ میں بیان کرنا"],
        "Waqfiyat e Aama":["میرا خاندان اور گھر","میرا اسکول اور محلہ","جسم کے حصے اور پانچ حواس","ذاتی صفائی اور صحت مند عادات","پودے، ان کے حصے اور ضروریات","جانور اور ان کے مسکن","زندہ اور بے جان چیزیں","عام مادّے اور ان کی خصوصیات","موسم اور روزمرہ مشاہدات","پانی کے استعمال اور بچت","سڑک اور سفر کے حفاظتی اصول","پاکستان کا تعارف، نقشہ اور صوبے","قومی پرچم اور قومی علامات","قدرتی وسائل اور ماحول کی حفاظت"],
        Islamiat:["اللہ تعالیٰ کی نعمتیں اور شکر","ایمان اور بنیادی اسلامی عقائد کا تعارف","رسول اللہ ﷺ سے محبت اور سیرت کے آسان واقعات","سچ بولنا اور امانت داری","والدین، اساتذہ اور بڑوں کا احترام","صفائی اور پاکیزگی","سلام، دعا اور اچھے آداب","ضرورت مندوں کی مدد اور نرمی","نماز اور عبادت کا ابتدائی تعارف","روزمرہ زندگی میں اچھے اخلاق"],
        "Nazra Quran":["عربی حروف کی درست پہچان","حروف کی مختلف شکلیں اور جوڑ","حرکات کی ابتدائی مشق","قرآنی الفاظ کی درست ادائیگی","منتخب مختصر سورتوں کی ناظرہ تلاوت","سبق کی روانی اور استاد کے ساتھ دہرائی"],
        "Akhlaqiat / Religious Education":["اچھے اخلاق اور سچائی","احترام، ہمدردی اور دوسروں کی مدد","خاندان اور کمیونٹی میں ذمہ داریاں","مختلف مذہبی روایات اور عبادت گاہوں کا احترام","امن، برداشت اور مل جل کر رہنا","صفائی اور عوامی جگہوں کی حفاظت"]}
      }
    },
    "Federal Board (FBISE)":{
      source:{title:"New National Curriculum of Pakistan 2026 — Mathematics Grades I-V",authority:"National Curriculum Council Wing, Ministry of Federal Education & Professional Training",url:"https://ncc.gov.pk/SiteImage/Misc/files/Maths%20Grade%20%28I-V%29.pdf",session:"NNCP 2026",status:"partial-official-slo-map",coverage:"partial"},
      grades:{
        1:{Mathematics:["Counting up to 100","Writing numerals to 20","Place value: tens and ones","Before, after and between","Comparing and ordering numbers","Ordinal numbers (1st–10th)","Skip counting in 2s, 3s and 5s","Addition and subtraction stories","Addition to 20","Subtraction to 20 and mental strategies","Pakistani coins and notes up to Rs.100","Comparing length and mass","Telling time to the hour","Days of the week and daily routines","Position and directions","Identifying and sorting 2-D shapes"]},
        2:{Mathematics:["Counting up to 1,000","Writing numbers to 100","Place value: hundreds, tens and ones","Comparing and ordering numbers to 100","Ordinal numbers (11th–20th)","Repeating number and shape patterns","Addition and subtraction to 100","Mental addition and subtraction strategies","Total value and comparison of money","Equivalent coin and note combinations","Measuring length, mass and capacity","Time to five-minute intervals","Solar and Islamic calendar months","2-D shapes","Straight and curved lines","3-D shapes"]},
        3:{Mathematics:["Numbers up to 10,000","Writing numbers to 1,000","Place value to 1,000","Comparing and ordering numbers","Rounding to the nearest 10 and 100","Even and odd numbers","Roman numerals to 20","Number patterns and rules","Addition and subtraction to 1,000","Estimation of sums and differences","Multiplication as repeated addition","Pakistani currency notes and money problems up to Rs.1,000","Fractions: halves, thirds and quarters","Proper and improper fractions","Standard units of length, mass and capacity","Measuring with standard units","Time using a.m. and p.m.","Adding and subtracting hours","Solar and Islamic calendar dates","Lines, rays, horizontal and vertical lines","Quarter, half and three-quarter turns","Comparing 2-D and 3-D shapes","Patterns of shapes","Perimeter of squares, rectangles and triangles","Collecting and organizing data","Tally charts and picture graphs"]},
        4:{Mathematics:["Numbers up to 100,000","Writing numbers to 10,000","Place value to 10,000","Comparing and ordering numbers","Rounding to the nearest 1,000","Increasing and decreasing patterns","Estimating sums and differences","Multiplication facts for 6, 7, 8 and 9","Multiplying two-digit by one-digit numbers","Division of two-digit by one-digit numbers","Factors and multiples","Prime and composite numbers","Mixed numbers","Addition and subtraction of fractions","Time in 12-hour and 24-hour formats","Addition and subtraction of time","Years, months, weeks and days","Carroll diagrams"]},
        5:{Mathematics:["Number sequences and pattern rules","Multiplying three-digit by two-digit numbers","Multiplying by 10, 100 and 1,000","Division up to three-digit dividends","Mental multiplication and division strategies","Order of operations (DMAS)","International currencies and money problems","Expenses, savings and value-for-money decisions","Square and cube numbers","Prime factorization","Equivalent and compared fractions","Addition and subtraction of unlike fractions","Multiplication and division of fractions","Decimals to two decimal places","Percentages and conversions","Time intervals","Converting hours, minutes and seconds","Straight and reflex angles","Perimeter and area","Data representation and interpretation"]}
      }
    }
  };

  C.schoolContentSystem={
    version:"1.3.7",
    coverageGrades:Array.from({length:12},(_,i)=>i+1),
    primaryBoards:primarySchoolBoards,
    contentStatus:{
      authored:"Lesson content written and reviewed",
      mapped:"Topic mapped; full lesson not yet authored",
      verify:"Awaiting board/session source verification",
      unavailable:"No lesson content published"
    },
    lessonTemplate:[
      "Learning objectives","Prerequisite knowledge","Simple explanation",
      "Key terms and definitions","Concept-by-concept breakdown",
      "Diagrams, tables or labelled descriptions where useful",
      "Worked examples and step-by-step solutions",
      "Common misconceptions and corrections",
      "Textbook exercise guidance (original explanations, not copied pages)",
      "Short-answer practice","Long-answer practice",
      "MCQs with answer explanations","Numerical problems where relevant",
      "Practical or activity work where relevant","Quick revision notes",
      "Chapter test and answer key","Sources and board alignment"
    ],
    boardAlignmentRules:[
      "Keep Punjab and Federal school curriculum maps separate; use FBISE as the examination authority for SSC Grades IX-X.",
      "Reuse a common concept lesson only when the learning outcomes genuinely overlap.",
      "Keep board-specific chapter order, terminology, practical work and assessment requirements separate.",
      "Never label a mapped topic as a complete lesson.",
      "Never mark official coverage complete until the applicable session source is checked.",
      "Do not describe Federal Grades I-VIII as an FBISE-published SSC syllabus; use NCC / Federal school curriculum sources for those grades.",
      "A lesson pack shared across boards is a concept resource, not proof that the chapter is officially mapped for both boards."
    ],
    sourcePolicy:"Use official curriculum and board notices for syllabus alignment. Write original explanations and questions; do not reproduce copyrighted textbook chapters.",
    gradeBands:{primary:[1,2,3,4,5],middle:[6,7,8],secondary:[9,10],higherSecondary:[11,12]},
    higherSecondaryNote:"Grades XI-XII are stream-dependent. Map Pre-Medical, Pre-Engineering, ICS/Computer Science, Commerce and Humanities subjects separately according to the selected board, institution and academic session; do not treat the subject list as universal.",
    gradeBandSubjectFramework:{
      primary:["Mathematics","English","Urdu","General Science","General Knowledge / Waqfiyat e Aama","Islamiat / Religious Education","Nazra Quran where prescribed","Art / Drawing","Physical Education"],
      middle:["Mathematics","English","Urdu","General Science","Computer Science / ICT","Social Studies","Islamiat / Religious Education","Arabic / regional language where prescribed","Art / Physical Education"],
      secondary:["Mathematics or General Mathematics","English","Urdu","Physics / General Science","Chemistry / General Science","Biology / Computer Science / elective","Pakistan Studies","Islamiat / Ethics","Technical / Humanities electives as prescribed"],
      higherSecondary:["English","Urdu","Islamiat / Ethics","Pakistan Studies where prescribed","Physics","Chemistry","Biology","Mathematics","Computer Science / ICS subjects","Statistics","Economics","Accounting","Business / Commerce subjects","Humanities and elective subjects"]
    },
    authorityBoundaries:{
      "Punjab Boards":"PECTAA / Punjab textbook authorities provide the school curriculum and textbooks; relevant BISE notices govern secondary examinations.",
      "Federal Board (FBISE)":"Grades I-VIII use the applicable NCC / Ministry of Federal Education / Federal school curriculum and approved textbooks. FBISE is the SSC examination authority for Grades IX-X."
    },
    boardCoverageMatrix:Object.fromEntries(primarySchoolBoards.map(board=>[board,Array.from({length:12},(_,i)=>{
      const grade=i+1;
      return {grade,authority:board==="Punjab Boards"?"PECTAA / Punjab textbook authorities":grade<=8?"NCC / Ministry of Federal Education / Federal school authorities":grade<=10?"FBISE":"FBISE / applicable higher-secondary board scheme",status:(board==="Punjab Boards"&&grade<=3)||(board==="Federal Board (FBISE)"&&grade<=5)?"partial-subject-maps":"chapter-map-pending",mappedSubjects:board==="Punjab Boards"&&grade===2?["Mathematics","English","Urdu","Waqfiyat e Aama","Islamiat","Nazra Quran","Akhlaqiat / Religious Education"]:(board==="Punjab Boards"&&grade===3)?["Mathematics"]:(board==="Federal Board (FBISE)"&&grade<=5)||(board==="Punjab Boards"&&grade===1)?["Mathematics"]:[],lessonStatus:board==="Punjab Boards"&&grade===1?"original-lessons-authored-review-pending":board==="Punjab Boards"&&grade===2?"partial-subject-lessons-authored-review-pending":board==="Punjab Boards"&&grade===3?"mathematics-lessons-authored-review-pending":"not-authored"};
    })])),
    verificationPolicy:{
      sourceIndex:"Official authority source located; chapter-by-chapter review is still required.",
      chapterMap:"Exact chapter titles and order checked against the selected grade, subject, medium and session.",
      lesson:"Original lesson written and checked against the mapped learning outcomes.",
      assessment:"Practice questions and answer key reviewed for accuracy and board fit."
    }
  };
  window.MINDORA_BOARD_SYSTEM={profiles:boardProfiles,primarySchoolBoards,content:C.schoolContentSystem};
})();