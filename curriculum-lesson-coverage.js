/* Runtime lesson coverage audit for all mapped school grades and subjects. */
(function(){
 const C=window.MINDORA_CURRICULUM;
 if(!C||!C.boardTopicMaps) return;
 const namespaces=["MINDORA_LESSONS","MINDORA_SCHOOL_LESSONS","MINDORA_SCHOOL_LESSONS_V2","MINDORA_SCHOOL_LESSONS_V3","MINDORA_EXAM_LESSONS_V2","MINDORA_SCHOOL_LESSONS_V4","MINDORA_EXAM_LESSONS_V3","MINDORA_SCHOOL_LESSONS_V5","MINDORA_EXAM_LESSONS_V4","MINDORA_SCHOOL_LESSONS_V6","MINDORA_EXAM_LESSONS_V5","MINDORA_SCHOOL_LESSONS_V7","MINDORA_EXAM_LESSONS_V6","MINDORA_SCHOOL_LESSONS_V8","MINDORA_SCHOOL_LESSONS_V9","MINDORA_EXAM_LESSONS_V7","MINDORA_SCHOOL_LESSONS_V10","MINDORA_EXAM_LESSONS_V8"];
 const packs={};
 for(const ns of namespaces){
  const source=window[ns]||{};
  for(const [key,value] of Object.entries(source)) if(!packs[key]) packs[key]=value;
 }
 const coverage={};
 let totalMapped=0,totalAvailable=0;
 for(const board of ["Punjab Boards","Federal Board (FBISE)"]){
  coverage[board]={};
  for(let grade=1;grade<=12;grade++){
   const subjects=C.boardTopicMaps[board]?.grades?.[grade]||{};
   const bySubject={};
   let mapped=0,available=0;
   for(const [subject,topics] of Object.entries(subjects)){
    const found=topics.filter(topic=>!!packs["Class "+grade+"::"+subject+"::"+topic]);
    bySubject[subject]={mapped:topics.length,available:found.length,missing:topics.filter(topic=>!packs["Class "+grade+"::"+subject+"::"+topic])};
    mapped+=topics.length;available+=found.length;
   }
   coverage[board][grade]={subjects:Object.keys(subjects).length,mapped,available,missing:mapped-available,bySubject};
   totalMapped+=mapped;totalAvailable+=available;
   const matrix=C.schoolContentSystem?.boardCoverageMatrix?.[board]?.[grade-1];
   if(matrix){
    matrix.mappedSubjects=Object.keys(subjects);
    matrix.lessonStatus=available+" of "+mapped+" mapped topic lesson packs available; independent review pending";
   }
  }
 }
 C.lessonCoverage={version:"1.0.0",boards:coverage,totals:{mappedTopicEntries:totalMapped,availableLessonPacks:totalAvailable,missingLessonPacks:totalMapped-totalAvailable},note:"Coverage counts exact lesson keys in the loaded lesson registries. A lesson pack being present does not certify official chapter alignment or independent teacher approval."};
})();
