/* Mindora dual-board curriculum layer — source-aware, not a substitute for official syllabi. */
(function(){
  const C=window.MINDORA_CURRICULUM;
  if(!C) return;
  const primarySchoolBoards=["Punjab Boards","Federal Board (FBISE)"];
  const boardProfiles={
    "Punjab Boards":{
      code:"punjab",label:"Punjab Board",authority:"Punjab Education, Curriculum, Training and Assessment Authority (PECTAA) / Punjab textbook authorities",
      academicSession:"2026-27",sourceType:"Smart Syllabus, curriculum notices and official e-books",
      urls:["https://pectaa.edu.pk/curriculum-compliance/","https://www.elearn.gov.pk/"],
      note:"Punjab pathway: verify the current grade, subject, medium and academic-session Smart Syllabus before marking a chapter complete. Board examination notices and textbook editions may differ by year."
    },
    "Federal Board (FBISE)":{
      code:"fbise",label:"Federal Board (FBISE)",authority:"Federal Board of Intermediate and Secondary Education",
      academicSession:"2026-27",sourceType:"FBISE syllabus, scheme of studies, SLOs, model papers and textbook notices",
      urls:["https://fbise.edu.pk/syllabus.php","https://fbise.edu.pk/curriculum_model_paper.php","https://www.fbise.edu.pk/notifications/"],
      note:"Federal pathway: map learning to the applicable FBISE scheme, curriculum/SLOs, model papers and current textbook notice. Cohort and academic-session changes must be checked before claiming full coverage."
    }
  };
  Object.entries(boardProfiles).forEach(([name,p])=>{
    const old=C.boardRegistry[name]||{};
    C.boardRegistry[name]={...old,...p,status:name==="Punjab Boards"?"official-textbook-library":"official-index"};
  });
  C.primarySchoolBoards=primarySchoolBoards;
  C.schoolContentSystem={
    version:"1.0.0",
    coverageGrades:Array.from({length:10},(_,i)=>i+1),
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
      "Keep Punjab and FBISE chapter maps separate.",
      "Reuse a common concept lesson only when the learning outcomes genuinely overlap.",
      "Keep board-specific chapter order, terminology, practical work and assessment requirements separate.",
      "Never label a mapped topic as a complete lesson.",
      "Never mark official coverage complete until the applicable session source is checked."
    ],
    sourcePolicy:"Use official curriculum and board notices for syllabus alignment. Write original explanations and questions; do not reproduce copyrighted textbook chapters.",
    gradeBands:{primary:[1,2,3,4,5],middle:[6,7,8],secondary:[9,10]}
  };
  window.MINDORA_BOARD_SYSTEM={profiles:boardProfiles,primarySchoolBoards,content:C.schoolContentSystem};
})();