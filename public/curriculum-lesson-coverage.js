/* Runtime lesson coverage audit for all mapped school grades and subjects. */
(function(){
 const C=window.MINDORA_CURRICULUM;
 if(!C||!C.boardTopicMaps) return;
 const namespaces=["MINDORA_LESSONS","MINDORA_SCHOOL_LESSONS","MINDORA_SCHOOL_LESSONS_V2","MINDORA_SCHOOL_LESSONS_V3","MINDORA_EXAM_LESSONS_V2","MINDORA_SCHOOL_LESSONS_V4","MINDORA_EXAM_LESSONS_V3","MINDORA_SCHOOL_LESSONS_V5","MINDORA_EXAM_LESSONS_V4","MINDORA_SCHOOL_LESSONS_V6","MINDORA_EXAM_LESSONS_V5","MINDORA_SCHOOL_LESSONS_V7","MINDORA_EXAM_LESSONS_V6","MINDORA_SCHOOL_LESSONS_V8","MINDORA_SCHOOL_LESSONS_V9","MINDORA_EXAM_LESSONS_V7","MINDORA_SCHOOL_LESSONS_V10","MINDORA_EXAM_LESSONS_V8","MINDORA_SCHOOL_LESSONS_V11","MINDORA_SCHOOL_LESSONS_V12"];
 const packs={};
 for(const ns of namespaces){
  const source=window[ns]||{};
  for(const [key,value] of Object.entries(source)) if(!packs[key]) packs[key]=value;
 }
 const coverage={},supplemental={};
 let totalMapped=0,totalAvailable=0,totalSupplemental=0;
 for(const board of ["Punjab Boards","Federal Board (FBISE)"]){
  coverage[board]={};supplemental[board]={};
  for(let grade=1;grade<=12;grade++){
   const subjects=C.boardTopicMaps[board]?.grades?.[grade]||{};
   const bySubject={};supplemental[board][grade]={};
   let mapped=0,available=0;
   for(const [subject,topics] of Object.entries(subjects)){
    const prefix="Class "+grade+"::"+subject+"::";
    const extra=Object.keys(packs).filter(key=>key.startsWith(prefix)).map(key=>key.slice(prefix.length)).filter(topic=>!topics.includes(topic));
    supplemental[board][grade][subject]=extra;
    const combined=[...topics,...extra];
    const found=combined.filter(topic=>!!packs[prefix+topic]);
    bySubject[subject]={mapped:topics.length,lessonTopics:extra.length,available:found.length,missing:combined.filter(topic=>!packs[prefix+topic])};
    mapped+=combined.length;available+=found.length;totalSupplemental+=extra.length;
   }
   coverage[board][grade]={subjects:Object.keys(subjects).length,mapped,officialMapEntries:Object.values(subjects).reduce((n,a)=>n+a.length,0),supplementalLessonTopics:Object.values(supplemental[board][grade]).reduce((n,a)=>n+a.length,0),available,missing:mapped-available,bySubject};
   totalMapped+=mapped;totalAvailable+=available;
   const matrix=C.schoolContentSystem?.boardCoverageMatrix?.[board]?.[grade-1];
   if(matrix){
    matrix.mappedSubjects=Object.keys(subjects);
    matrix.lessonStatus=available+" of "+mapped+" mapped or supplemental topic lesson packs available; independent review pending";
   }
  }
 }
 C.supplementalLessonTopics=supplemental;
 C.lessonCoverage={version:"1.1.0",boards:coverage,totals:{mappedAndSupplementalTopicEntries:totalMapped,availableLessonPacks:totalAvailable,supplementalLessonTopics:totalSupplemental,missingLessonPacks:totalMapped-totalAvailable},note:"Official/provisional board topic maps remain separate from supplemental lesson topics. Coverage counts exact lesson keys in the loaded registries; presence does not certify official chapter alignment or independent teacher approval."};
})();
