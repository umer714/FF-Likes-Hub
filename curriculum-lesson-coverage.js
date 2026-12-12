/* Runtime lesson coverage audit for board-specific and shared school lesson packs. */
(function(){
 const C=window.MINDORA_CURRICULUM;
 if(!C||!C.boardTopicMaps)return;
 const namespaces=["MINDORA_LESSONS","MINDORA_SCHOOL_LESSONS","MINDORA_SCHOOL_LESSONS_V2","MINDORA_SCHOOL_LESSONS_V3","MINDORA_EXAM_LESSONS_V2","MINDORA_SCHOOL_LESSONS_V4","MINDORA_EXAM_LESSONS_V3","MINDORA_SCHOOL_LESSONS_V5","MINDORA_EXAM_LESSONS_V4","MINDORA_SCHOOL_LESSONS_V6","MINDORA_EXAM_LESSONS_V5","MINDORA_SCHOOL_LESSONS_V7","MINDORA_EXAM_LESSONS_V6","MINDORA_SCHOOL_LESSONS_V8","MINDORA_SCHOOL_LESSONS_V9","MINDORA_EXAM_LESSONS_V7","MINDORA_SCHOOL_LESSONS_V10","MINDORA_EXAM_LESSONS_V8","MINDORA_SCHOOL_LESSONS_V11","MINDORA_SCHOOL_LESSONS_V12","MINDORA_SCHOOL_LESSONS_V13","MINDORA_SCHOOL_LESSONS_V14","MINDORA_SCHOOL_LESSONS_V15","MINDORA_SCHOOL_LESSONS_V16","MINDORA_SCHOOL_LESSONS_V17","MINDORA_SCHOOL_LESSONS_V18","MINDORA_SCHOOL_LESSONS_V19","MINDORA_SCHOOL_LESSONS_V20"];
 const packs={};
 for(const ns of namespaces)for(const [key,value] of Object.entries(window[ns]||{}))if(!packs[key])packs[key]=value;
 const boards=["Punjab Boards","Federal Board (FBISE)"];
 const coverage={},supplemental={},totals={mappedTopics:0,boardSpecificLessons:0,sharedConceptLessons:0,missingLessons:0,supplementalLessons:0,uniqueLessonKeys:Object.keys(packs).length};
 for(const board of boards){
  coverage[board]={};supplemental[board]={};
  for(let grade=1;grade<=12;grade++){
   const subjects=C.boardTopicMaps[board]?.grades?.[grade]||{};
   supplemental[board][grade]={};
   const bySubject={};let mapped=0,boardSpecific=0,shared=0,missing=0;
   for(const [subject,topics] of Object.entries(subjects)){
    const genericPrefix="Class "+grade+"::"+subject+"::";
    const boardPrefix="Class "+grade+"::"+board+"::"+subject+"::";
    const extras=Object.keys(packs).filter(key=>key.startsWith(genericPrefix)).map(key=>key.slice(genericPrefix.length)).filter(topic=>{
     if(topics.includes(topic))return false;
     const tag=String(packs[genericPrefix+topic]?.board||"").toLowerCase();
     return !tag||tag.includes("punjab and federal")||tag.includes("shared concept")||(board==="Punjab Boards"&&tag.includes("punjab"))||(board==="Federal Board (FBISE)"&&(tag.includes("federal")||tag.includes("ncc")||tag.includes("fbise")));
    });
    supplemental[board][grade][subject]=extras;
    let subjectBoard=0,subjectShared=0,subjectMissing=0;
    for(const topic of topics){
     const specific=packs[boardPrefix+topic];
     const candidate=specific||packs[genericPrefix+topic];
     const tag=String(candidate?.board||"").toLowerCase();
     const sharedConcept=!!candidate&&(!tag||tag.includes("punjab and federal")||tag.includes("shared concept"));
     const matchesBoard=!!candidate&&(sharedConcept||(board==="Punjab Boards"&&tag.includes("punjab"))||(board==="Federal Board (FBISE)"&&(tag.includes("federal")||tag.includes("ncc")||tag.includes("fbise"))));
     if(matchesBoard){if(specific||!sharedConcept)subjectBoard++;else subjectShared++;}
     else subjectMissing++;
    }
    bySubject[subject]={mappedTopics:topics.length,boardSpecificLessons:subjectBoard,sharedConceptLessons:subjectShared,missingLessons:subjectMissing,supplementalLessonTopics:extras.length};
    mapped+=topics.length;boardSpecific+=subjectBoard;shared+=subjectShared;missing+=subjectMissing;
   }
   const extraCount=Object.values(supplemental[board][grade]).reduce((n,a)=>n+a.length,0);
   coverage[board][grade]={subjects:Object.keys(subjects).length,mappedTopics:mapped,boardSpecificLessons:boardSpecific,sharedConceptLessons:shared,availableLessons:boardSpecific+shared,missingLessons:missing,supplementalLessonTopics:extraCount,bySubject};
   totals.mappedTopics+=mapped;totals.boardSpecificLessons+=boardSpecific;totals.sharedConceptLessons+=shared;totals.missingLessons+=missing;totals.supplementalLessons+=extraCount;
   const matrix=C.schoolContentSystem?.boardCoverageMatrix?.[board]?.[grade-1];
   if(matrix)matrix.lessonStatus=(boardSpecific+shared)+" of "+mapped+" mapped topic packs available ("+boardSpecific+" board-specific, "+shared+" shared concept); "+missing+" missing; official alignment/teacher review pending";
  }
 }
 C.supplementalLessonTopics=supplemental;
 C.lessonCoverage={version:"2.0.0",boards:coverage,totals,note:"Counts exact lesson keys after board-specific filtering. Board-specific packs are distinct from shared concept packs. A lesson's presence does not certify official chapter alignment, completeness, or independent teacher approval."};
})();