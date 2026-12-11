(() => {
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
 const sidebar=$("#sidebar"),menu=$("#menuToggle"),backdrop=$("#navBackdrop");
 let currentPage="home";
 function drawer(open){sidebar.classList.toggle("open",open);menu.setAttribute("aria-expanded",String(open));document.body.classList.toggle("nav-open",open);backdrop.hidden=!open}
 function active(link){$$(".side-nav .nav-link").forEach(x=>x.classList.toggle("active",x===link))}
 function homeOrSection(view,link){
  currentPage=view;drawer(false);if(link)active(link);
  if(view==="dashboard"){const returnPage=currentPage;currentPage="dashboard";openDashboard();$("#crumbCurrent").textContent="Student dashboard";const back=$("#dashboardBack");if(back)back.onclick=()=>homeOrSection(returnPage==="dashboard"?"home":returnPage,null);requestAnimationFrame(()=>window.scrollTo({top:0,behavior:"instant"}));return}
  if(["about","contact","help","privacy","terms"].includes(view)){info(view);return}
  workspaceRoot.hidden=true;workspaceRoot.dataset.mode="";$(".content-wrap").hidden=false;
  [...$(".content-wrap").children].forEach(el=>el.hidden=true);
  const map={school:$("#school"),exam:$("#exam"),professional:$("#professional"),library:$("#library")};
  if(map[view]){map[view].hidden=false;$("#crumbCurrent").textContent=({school:"School",exam:"Entrance exams",professional:"Professional exams",library:"Study tools"})[view]}
  else{$("#overview").hidden=false;$(".feature-grid").hidden=false;$(".bottom-banner").hidden=false;$(".footer").hidden=false;$("#crumbCurrent").textContent="Home"}
  requestAnimationFrame(()=>window.scrollTo({top:0,behavior:"instant"}));
 }
 function info(view){
  const pages={
   about:["About Mindora","A focused learning space for Pakistani students.","Mindora brings school learning, subject practice and study organisation into one calm workspace. Explore class pathways, organise study materials and track personal progress. Punjab Board and Federal Board syllabus maps are kept separate, and official coverage is labelled only after source verification.","Independent educational learning support. Mindora is not a school, examination board or official textbook publisher."],
   contact:["Contact Mindora","Questions, feedback or support?","For support and general enquiries, email mindorasupport@gmail.com. Include the page name and a short description of the issue so the team can understand what needs attention.","Support email: mindorasupport@gmail.com"],
   help:["Help & FAQs","Quick guidance for using your learning space.","Choose your class and board to open a subject. Open a topic to study its available lesson material. Use the menu to open Notes, MCQ Practice, Flashcards and Study Planner. Your learning records are currently saved in this browser.","A topic marked pending means its full reviewed lesson has not yet been published."],
   privacy:["Privacy","Your learning data and privacy.","Mindora currently stores profile preferences, study plans, notes, flashcards and progress records locally in your browser. This version does not provide cloud synchronisation or cross-device account access. Avoid saving sensitive personal information in study notes.","You can export your learning data from your profile or relevant workspace. Clearing browser storage may remove locally saved records."],
   terms:["Terms of use","Use Mindora as an independent study aid.","Mindora provides learning organisation and study support. It does not replace your school, teacher, prescribed textbook, official board syllabus or examination authority. Always confirm syllabus details, dates and assessment rules with the relevant official source.","A topic map is not proof of official syllabus coverage unless it is explicitly marked as verified."]
  };
  const p=pages[view]||pages.about;currentPage=view;drawer(false);$(".content-wrap").hidden=true;workspaceRoot.hidden=false;workspaceRoot.dataset.mode="info";workspaceRoot.dataset.tool="";
  workspaceRoot.innerHTML='<div class="workspace-topbar"><button class="workspace-back" id="infoBack">← Back to Home</button><div class="workspace-crumb">MINDORA <span>/</span> '+safe(p[0].toUpperCase())+'</div></div><div class="workspace-content info-page-content"><div class="workspace-hero"><div><div class="workspace-eyebrow">MINDORA INFORMATION</div><h1>'+safe(p[0])+'</h1><p>'+safe(p[1])+'</p></div></div><section class="workspace-panel info-page-panel"><p>'+safe(p[2])+'</p><div class="workspace-note">'+safe(p[3])+'</div>'+(view==="contact"?'<a class="primary-action info-email-link" href="mailto:mindorasupport@gmail.com">Email Mindora Support ↗</a>':"")+'</section></div>';
  $("#crumbCurrent").textContent=p[0];$("#infoBack").onclick=()=>homeOrSection("home",null);requestAnimationFrame(()=>window.scrollTo({top:0,behavior:"instant"}));
 }
 document.addEventListener("click",e=>{
  if(e.target.closest("#menuToggle")){e.preventDefault();e.stopImmediatePropagation();drawer(!sidebar.classList.contains("open"));return}
  if(e.target.closest("#navBackdrop")){e.preventDefault();e.stopImmediatePropagation();drawer(false);return}
  const view=e.target.closest("#sidebar [data-view],.feature-link[data-view]");
  if(view){e.preventDefault();e.stopImmediatePropagation();homeOrSection(view.dataset.view,view);return}
  const tool=e.target.closest("#sidebar [data-tool]");
  if(tool){e.preventDefault();e.stopImmediatePropagation();drawer(false);const returnPage=currentPage;currentPage="tool";openTool(tool.dataset.tool);requestAnimationFrame(()=>window.scrollTo({top:0,behavior:"instant"}));const back=$("#workspaceBack");if(back)back.onclick=()=>homeOrSection(returnPage==="tool"?"home":returnPage,null);return}
 },true);
 document.addEventListener("click",e=>{if(sidebar.classList.contains("open")&&!e.target.closest("#sidebar")&&!e.target.closest("#menuToggle"))drawer(false)});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&sidebar.classList.contains("open"))drawer(false)});
 document.addEventListener("DOMContentLoaded",()=>homeOrSection("home",$("#sidebar [data-view=home]")));
})();