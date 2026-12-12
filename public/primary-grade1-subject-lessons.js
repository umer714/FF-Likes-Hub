/* Original Grade 1 cross-subject foundational lesson guides.
   Generated only for topics in the two Grade 1 board maps; not official textbook reproductions. */
(function(){
 const C=window.MINDORA_CURRICULUM;
 if(!C||!C.boardTopicMaps) return;
 const result={};
 const base={
  level:"Class 1 · foundational learning guide",
  board:"Concept support for Punjab and Federal primary pathways",
  academicSession:"2026-27",
  source:"https://pectaa.edu.pk/books-and-publications/ ; https://ncc.gov.pk/",
  review:"Original foundational guide. Confirm the exact school textbook, prescribed selection and chapter order; teacher review is pending."
 };
 const profiles={
  English:{
   explanation:t=>"This topic builds early English listening, speaking, reading or writing. Learners should look carefully, listen to the full instruction, say the word clearly and use it in a short sentence. Practise with familiar classroom and home examples related to: "+t+".",
   example:"Say a familiar word clearly, listen to its beginning sound, then use it in a short sentence.",
   practice:["Say or identify one example related to the topic.","Use a new word in a short spoken sentence.","Draw or point to an example and describe it in simple English."],
   terms:[["Word","A group of letters or sounds that carries meaning."],["Sentence","Words arranged to express a complete idea."]]
  },
  Urdu:{
   explanation:t=>"اس موضوع میں سننے، بولنے، پڑھنے یا لکھنے کی ابتدائی مہارت سیکھی جاتی ہے۔ لفظ کو غور سے سنیں، درست آواز کے ساتھ دہرائیں اور آسان جملے میں استعمال کریں۔ موضوع: "+t+"۔",
   example:"ایک آسان لفظ واضح آواز سے پڑھیں، پھر اسی لفظ سے چھوٹا جملہ بنائیں۔",
   practice:["موضوع سے متعلق ایک آسان لفظ بولیں۔","ایک مختصر جملہ بنائیں۔","استاد کی مدد سے لفظ پڑھیں اور درست لکھیں۔"],
   terms:[["لفظ","آوازوں یا حروف کا ایسا مجموعہ جس کا کوئی مطلب ہو۔"],["جملہ","الفاظ کی ایسی ترتیب جو مکمل بات بتائے۔"]]
  },
  "General Knowledge":{
   explanation:t=>"اس سبق میں اپنے اردگرد کی دنیا کے بارے میں مشاہدہ اور بنیادی معلومات حاصل کی جاتی ہیں۔ چیزوں، لوگوں اور جگہوں کو پہچانیں، ان کے بارے میں سوال کریں اور روزمرہ مثالیں دیں۔ موضوع: "+t+"۔",
   example:"اپنے گھر یا اسکول میں اس موضوع سے متعلق ایک مثال تلاش کریں اور اس کی ایک خاص بات بیان کریں۔",
   practice:["اپنے اردگرد سے دو مثالیں بتائیں۔","ایک بات بتائیں جو آپ نے مشاہدے سے سیکھی۔","موضوع کے بارے میں ایک سوال بنائیں۔"],
   terms:[["مشاہدہ","کسی چیز کو غور سے دیکھنا یا محسوس کرنا۔"],["ماحول","وہ جگہ اور چیزیں جو ہمارے اردگرد ہوں۔"]]
  },
  "Waqfiyat e Aama":{
   explanation:t=>"یہ سبق روزمرہ زندگی اور اپنے ماحول کی سمجھ بڑھاتا ہے۔ اپنے گھر، اسکول یا محلے میں مثالیں دیکھیں، ان کے نام بتائیں اور اچھی عادات اپنائیں۔ موضوع: "+t+"۔",
   example:"اپنے اسکول یا گھر میں اس موضوع کی ایک مثال دیکھیں اور استاد کو بتائیں کہ یہ کیوں اہم ہے۔",
   practice:["موضوع سے متعلق دو مثالیں بتائیں۔","ایک اچھی عادت لکھیں یا بیان کریں۔","اپنے گھر یا اسکول میں اس موضوع کی مثال تلاش کریں۔"],
   terms:[["ماحول","ہمارے اردگرد کی جگہ اور چیزیں۔"],["ذمہ داری","اپنا کام درست طریقے سے کرنا۔"]]
  },
  "World Around Us":{
   explanation:t=>"This topic helps learners understand people, places and things in their everyday surroundings. Observe a familiar example, name it and describe one useful fact about it. Topic: "+t+".",
   example:"Find one example at home or school and tell a classmate one thing you notice about it.",
   practice:["Name two familiar examples.","Describe one thing you observed.","Ask one simple question about the topic."],
   terms:[["Observation","Looking or listening carefully to learn about something."],["Surroundings","The people, places and things around us."]]
  },
  "General Science":{
   explanation:t=>"Science begins with careful observation and simple questions. Learners notice what something is, what it does and how it changes. Use safe classroom or home examples to explore: "+t+".",
   example:"Observe a familiar object or living thing. Describe one feature you can see and one question you have.",
   practice:["Name two examples related to the topic.","Describe one feature you can observe.","Tell the teacher one question you would like to investigate."],
   terms:[["Observe","To look carefully and notice details."],["Feature","A quality or part of something."]]
  },
  "Computer Studies":{
   explanation:t=>"This topic introduces safe and responsible use of digital devices. Learn the name and purpose of the item or skill, follow the teacher's instructions and handle equipment carefully. Topic: "+t+".",
   example:"With the teacher's permission, identify one device part and explain what it helps the user do.",
   practice:["Name one digital device or part.","Explain one safe-use rule.","Practise the skill only with teacher guidance."],
   terms:[["Device","A tool or machine used to perform a task."],["Safety rule","An instruction that helps prevent harm or damage."]]
  },
  "Information & Communication Technology":{
   explanation:t=>"This topic introduces digital tools and responsible use. Learners identify a device or skill, follow adult instructions and protect personal information. Topic: "+t+".",
   example:"With an adult's permission, identify one device and explain one way to use it safely.",
   practice:["Name one digital tool.","Tell one rule for safe use.","Ask the teacher before opening or changing anything."],
   terms:[["Digital tool","An electronic device or application used for a task."],["Personal information","Details about a person that should be kept private."]]
  },
  Islamiat:{
   explanation:t=>"اسلامی تعلیمات میں اچھے عقائد، عبادات اور اخلاق کے ساتھ روزمرہ زندگی میں نرمی، سچائی اور احترام کی اہمیت سکھائی جاتی ہے۔ موضوع کو سمجھیں اور استاد کی رہنمائی میں اچھی عادت اپنائیں: "+t+"۔",
   example:"کسی کے ساتھ نرمی سے بات کرنا اور سچ بولنا اچھے اخلاق کی مثالیں ہیں۔",
   practice:["موضوع سے متعلق ایک اچھی عادت بتائیں۔","گھر یا اسکول میں اس عادت پر عمل کی مثال دیں۔","استاد سے ایک سوال پوچھیں۔"],
   terms:[["اخلاق","اچھا کردار اور دوسروں کے ساتھ اچھا برتاؤ۔"],["احترام","دوسروں کی عزت کرنا۔"]]
  },
  "Religious Education":{
   explanation:t=>"This lesson encourages learners to understand values, show respect and treat people kindly. Discuss the topic with the teacher and remember that people may follow different religious traditions. Topic: "+t+".",
   example:"Listen respectfully when another learner explains a family or community tradition.",
   practice:["Name one value connected with the topic.","Give one example of respectful behaviour.","Explain how kindness helps people live together."],
   terms:[["Respect","Treating people and their beliefs with care."],["Compassion","Noticing when someone needs help and responding kindly."]]
  },
  "Nazra Quran":{
   explanation:t=>"قرآنِ پاک کی ناظرہ مشق میں درست ادائیگی، توجہ اور استاد کی رہنمائی اہم ہیں۔ حروف اور الفاظ کو آہستہ پڑھیں، سن کر دہرائیں اور غلطی کی اصلاح استاد سے کروائیں۔ موضوع: "+t+"۔",
   example:"استاد کی تلاوت غور سے سنیں، پھر اسی حصے کو آہستہ دہرائیں اور تلفظ کی اصلاح لیں۔",
   practice:["استاد کے ساتھ حروف یا الفاظ دہرائیں۔","درست آواز سن کر دوبارہ پڑھیں۔","روزانہ مختصر مشق استاد یا گھر کے بڑے کی نگرانی میں کریں۔"],
   terms:[["مخارج","حروف ادا کرنے کی جگہیں۔"],["تلاوت","قرآنِ پاک پڑھنا۔"]]
  },
  "Tajveedi Qaida":{
   explanation:t=>"اس ابتدائی سبق میں عربی حروف اور پڑھنے کی بنیادی علامات کو استاد کی رہنمائی میں سیکھا جاتا ہے۔ آواز غور سے سنیں، آہستہ دہرائیں اور درست تلفظ کی مشق کریں۔ موضوع: "+t+"۔",
   example:"استاد ایک حرف پڑھیں؛ آواز سن کر حرف کو واضح طور پر دہرائیں۔",
   practice:["استاد کے ساتھ تین حروف کی پہچان کریں۔","حرف کی آواز سن کر دہرائیں۔","اپنی ادائیگی استاد سے چیک کروائیں۔"],
   terms:[["حرف","زبان کی تحریر کا بنیادی نشان۔"],["حرکت","حرف کے ساتھ آنے والی مختصر آواز کی علامت۔"]]
  },
  "Akhlaqiat / Religious Education":{
   explanation:t=>"اس سبق میں اچھے اخلاق، احترام اور دوسروں کے ساتھ پُرامن رہنے کی مشق کی جاتی ہے۔ ہر شخص کے ساتھ عزت سے پیش آئیں اور اختلاف کے باوجود نرمی اختیار کریں۔ موضوع: "+t+"۔",
   example:"کسی ساتھی کی بات پوری سننا اور اس کی مدد کرنا اچھے اخلاق کی مثال ہے۔",
   practice:["موضوع سے متعلق ایک اچھا عمل بتائیں۔","اس عمل کو گھر یا اسکول میں کیسے اپنائیں گے؟","ایک ایسی بات بتائیں جس سے کسی دوسرے کی مدد ہو۔"],
   terms:[["ہمدردی","دوسروں کے احساسات کو سمجھنا۔"],["برداشت","اختلاف کے باوجود احترام سے پیش آنا۔"]]
  },
  "Arts & Crafts":{
   explanation:t=>"Art is learned through looking carefully, trying simple techniques and practising patiently. Use classroom materials safely and make your own work related to: "+t+".",
   example:"Look at a simple shape, draw its outline and add your own details.",
   practice:["Name the shapes or colours you used.","Make one small original drawing or craft.","Explain one choice you made in your work."],
   terms:[["Pattern","A design that repeats in an organised way."],["Colour","A visual quality such as red, blue or yellow."]]
  },
  "Health & Physical Education":{
   explanation:t=>"This topic supports healthy habits, safe movement and cooperation. Follow the teacher's instructions, use suitable space and stop if an activity feels unsafe. Topic: "+t+".",
   example:"Before a class game, listen to the rules, check the space and take turns.",
   practice:["Name one healthy habit.","Explain one rule that keeps a game safe.","Describe how to cooperate with a classmate."],
   terms:[["Healthy habit","An action that supports wellbeing."],["Teamwork","Working together fairly towards a shared goal."]]
  }
 };
 function build(subject,topic){
  const p=profiles[subject]||profiles["General Knowledge"];
  const explanation=p.explanation(topic),example=p.example;
  const practice=p.practice;
  const isUrdu=["Urdu","Waqfiyat e Aama","Islamiat","Nazra Quran","Tajveedi Qaida","Akhlaqiat / Religious Education"].includes(subject);
  const mcqs=[
   {q:isUrdu?"اس سبق کو سیکھنے کا بہتر طریقہ کون سا ہے؟":"Which approach helps you learn this topic?",options:isUrdu?["مثال دیکھ کر مشق کرنا","بغیر سمجھے جواب دینا","سبق کو نظر انداز کرنا"]:["Observe examples and practise","Guess without checking","Ignore the instructions"],answer:0,why:isUrdu?"مثال اور مشق سے موضوع بہتر سمجھ آتا ہے۔":"Careful observation and practice build understanding."},
   {q:isUrdu?"مشق کرتے وقت کیا کرنا چاہیے؟":"What should you do during practice?",options:isUrdu?["غور سے سننا اور درست طریقہ اپنانا","جلدی میں غلطی دہرانا","سوال پڑھے بغیر جواب دینا"]:["Listen carefully and follow the correct steps","Repeat a mistake without checking","Answer without reading"],answer:0,why:isUrdu?"غور اور درست طریقہ سیکھنے میں مدد دیتے ہیں۔":"Careful practice helps you learn the skill correctly."},
   {q:isUrdu?"سمجھ نہ آئے تو کیا کرنا چاہیے؟":"What should you do if something is unclear?",options:isUrdu?["استاد سے سوال پوچھنا","اندازہ لگا کر آگے بڑھنا","مشق چھوڑ دینا"]:["Ask the teacher for help","Guess and move on","Stop practising"],answer:0,why:isUrdu?"سوال پوچھنے سے درست رہنمائی ملتی ہے۔":"A teacher can explain the idea and correct misunderstandings."}
  ];
  const obj=isUrdu?["موضوع کا بنیادی مطلب سمجھنا: "+topic,"روزمرہ مثال کے ذریعے موضوع پہچاننا","استاد کی رہنمائی میں مختصر مشق کرنا"]:["Understand the main idea of "+topic,"Recognise a familiar example","Complete a short guided practice task"];
  const terms=p.terms;
  const breakdown=isUrdu?["عنوان کو غور سے پڑھیں۔","استاد کی وضاحت سنیں اور اہم بات دہرائیں۔","اپنے اردگرد سے متعلق مثال تلاش کریں۔","مشق مکمل کرکے جواب دوبارہ دیکھیں۔"]:["Read the topic title and listen to the explanation.","Notice the important idea or skill.","Connect it with a familiar home or school example.","Try the practice task and check your answer."];
  const summary=isUrdu?["موضوع کا عنوان اور بنیادی خیال یاد رکھیں۔","روزمرہ زندگی سے ایک مثال دیں۔","درست طریقے سے مشق کریں اور ضرورت پر سوال پوچھیں۔"]:["Remember the main idea of the topic.","Give one familiar example.","Practise carefully and ask for help when needed."];
  return {...base,title:topic,unit:subject,objectives:obj,explanation,definitions:terms,breakdown,example,misconceptions:isUrdu?["صرف عنوان یاد کرنا کافی نہیں؛ مطلب بھی سمجھیں۔","تلفظ یا جواب میں مشکل ہو تو استاد سے رہنمائی لیں۔"]:["Do not guess when an instruction is unclear.","Use the example to check whether your answer makes sense."],practice,mcqs,summary,prerequisiteKnowledge:isUrdu?["سادہ الفاظ سننے اور بولنے کی مشق۔","استاد کی ہدایات سمجھنے کی بنیادی صلاحیت۔"]:["Listen to simple instructions.","Recognise familiar people, objects or words."],workedExamples:[{question:example,solution:isUrdu?"عنوان سمجھیں، استاد کی مثال دیکھیں، پھر اسی طریقے سے خود مشق کریں۔":"First understand the example, identify the main idea, then try a similar task yourself."}],shortAnswerPractice:practice,longAnswerPractice:isUrdu?["موضوع کو اپنے الفاظ میں بیان کریں اور روزمرہ زندگی سے ایک مثال دیں۔","اس موضوع سے متعلق ایک تصویر یا مختصر سرگرمی تیار کریں۔"]:["Explain the topic in your own words and give two familiar examples.","Create a small drawing, oral explanation or classroom activity about the topic."],exerciseGuidance:isUrdu?"سوال غور سے پڑھیں، صاف جواب دیں اور ضرورت کے مطابق استاد سے مدد لیں۔":"Read each instruction carefully, answer clearly and ask the teacher when you need help.",practicalActivity:isUrdu?"موضوع سے متعلق گھر یا اسکول کی ایک مثال تلاش کریں اور کلاس میں بیان کریں۔":"Find one safe example at home or school and describe it to the class.",chapterTest:[...practice,mcqs[0].q,mcqs[1].q],answerKey:isUrdu?["موضوع سے متعلق درست مثال","استاد کی ہدایات کے مطابق واضح جواب","سمجھ نہ آئے تو استاد سے سوال"]:["A relevant example","A clear answer that follows the instructions","Ask the teacher for clarification"],quickRevision:summary,assessmentStatus:"Original foundational topic guide generated for Grade 1; exact textbook alignment and independent teacher review pending."};
 }
 for(const board of ["Punjab Boards","Federal Board (FBISE)"]){
  const subjects=C.boardTopicMaps[board]?.grades?.[1]||{};
  for(const [subject,topics] of Object.entries(subjects)){
   if(subject==="Mathematics") continue;
   for(const topic of topics){
    const key="Class 1::"+subject+"::"+topic;
    if(!result[key]&&!window.MINDORA_SCHOOL_LESSONS?.[key]) result[key]=build(subject,topic);
   }
  }
 }
 for(const [subject,topics] of Object.entries(C.boardTopicMaps["Federal Board (FBISE)"]?.grades?.[2]||{})){
  if(subject==="Mathematics") continue;
  for(const topic of topics){
   const key="Class 2::"+subject+"::"+topic;
   if(result[key]||window.MINDORA_SCHOOL_LESSONS?.[key]) continue;
   const pack=build(subject,topic);
   pack.level="Class 2 · Federal primary curriculum";
   pack.board="Federal school curriculum (NCC / MoFEPT)";
   pack.source="https://ncc.gov.pk/ ; https://www.mofept.gov.pk/";
   pack.review="Original foundational concept guide. Verify the approved Federal textbook and school scheme; teacher review is pending.";
   result[key]=pack;
  }
 }
 const class2Islamiat=[
  {topic:"سلام، دعا اور اچھے آداب",explanation:"سلام کہنا مسلمانوں کے درمیان محبت اور خیر خواہی کا اظہار ہے۔ اچھی دعا اللہ تعالیٰ سے بھلائی مانگنا ہے۔ روزمرہ آداب میں نرمی سے بات کرنا، اجازت لینا اور دوسروں کا خیال رکھنا شامل ہے۔",example:"گھر یا اسکول میں کسی سے ملیں تو ادب سے سلام کریں اور جواب دیں۔",practice:["سلام کے الفاظ بتائیں۔","کسی سے بات کرنے کے دو اچھے آداب لکھیں۔","ایک موقع بتائیں جہاں دعا کی جا سکتی ہے۔"]},
  {topic:"ضرورت مندوں کی مدد اور نرمی",explanation:"اسلام ہمیں ضرورت مندوں کے ساتھ نرمی اور مدد کا رویہ اپنانے کی تعلیم دیتا ہے۔ مدد اپنی استطاعت کے مطابق، عزت اور اچھے انداز سے کرنی چاہیے۔",example:"کسی ساتھی کو سبق سمجھ نہ آئے تو اسے نرمی سے سمجھانے میں مدد دیں۔",practice:["مدد کرنے کی دو مثالیں دیں۔","کسی کی مدد کرتے وقت عزت کا خیال کیوں رکھنا چاہیے؟","ایک نیکی کا کام بتائیں۔"]},
  {topic:"نماز اور عبادت کا ابتدائی تعارف",explanation:"نماز اسلام کی اہم عبادت ہے۔ مسلمان نماز کے ذریعے اللہ تعالیٰ کی عبادت کرتے ہیں۔ نماز کے اوقات، طریقہ اور عملی ادائیگی استاد یا گھر کے بڑے کی رہنمائی میں سیکھی جاتی ہے۔",example:"استاد سے نماز کے پانچ اوقات کے نام سنیں اور درست ترتیب سے دہرائیں۔",practice:["نماز کیوں ادا کی جاتی ہے؟","نماز کے اوقات کے نام استاد کی مدد سے بتائیں۔","عبادت کے دوران صفائی اور توجہ کیوں ضروری ہے؟"]},
  {topic:"روزمرہ زندگی میں اچھے اخلاق",explanation:"اچھے اخلاق میں سچ بولنا، وعدہ پورا کرنا، نرمی سے بات کرنا، دوسروں کی عزت کرنا اور اپنی غلطی تسلیم کرنا شامل ہے۔ اچھے اخلاق سے گھر اور معاشرے میں محبت بڑھتی ہے۔",example:"غلطی ہو جائے تو سچ بتائیں، معافی مانگیں اور اسے درست کرنے کی کوشش کریں۔",practice:["تین اچھے اخلاق کے نام لکھیں۔","غلطی ہونے پر کیا کرنا چاہیے؟","اسکول میں اچھے اخلاق کی ایک مثال دیں۔"]}
 ];
 for(const item of class2Islamiat){
  const topic=item.topic,key="Class 2::Islamiat::"+topic;
  const isSalam=topic.startsWith("سلام");
  result[key]={...base,level:"Class 2 · Punjab curriculum · Islamiat",title:topic,unit:"Islamiat",objectives:["موضوع کا بنیادی اسلامی تصور سمجھنا","روزمرہ زندگی سے متعلق مثال پہچاننا","اچھے عمل کو اپنی زندگی میں اپنانے کا طریقہ بتانا"],explanation:item.explanation,definitions:[["اچھے آداب","روزمرہ زندگی میں احترام اور بھلائی کے ساتھ پیش آنے کے طریقے۔"],["عمل","کسی بات کو اپنی زندگی میں اختیار کرنا۔"]],breakdown:["موضوع کی وضاحت غور سے سنیں۔","اہم الفاظ اور بنیادی خیال سمجھیں۔","روزمرہ زندگی سے مثال تلاش کریں۔","اپنے عمل میں اچھے اخلاق اختیار کریں۔"],example:item.example,misconceptions:["اسلامی تعلیمات کو صرف یاد نہ کریں بلکہ اچھے عمل سے بھی جوڑیں۔","دوسروں کے ساتھ نرمی اور احترام کا خیال رکھیں۔"],practice:item.practice,mcqs:[{q:isSalam?"سلام کا جواب کس انداز میں دینا چاہیے؟":"ضرورت مند کی مدد کس طرح کرنی چاہیے؟",options:isSalam?["اچھے اور مناسب الفاظ سے","نظر انداز کرکے","غصے سے"]:["عزت اور نرمی کے ساتھ","احسان جتا کر","مذاق اڑا کر"],answer:0,why:isSalam?"سلام کا جواب اچھے انداز میں دینا اسلامی آداب میں شامل ہے.":"مدد عزت اور نرمی کے ساتھ کرنی چاہیے۔"},{q:"اچھے اخلاق کا فائدہ کیا ہے؟",options:["محبت اور اعتماد بڑھتا ہے","لڑائی بڑھتی ہے","لوگوں کو تکلیف ہوتی ہے"],answer:0,why:"اچھے اخلاق سے تعلقات بہتر ہوتے ہیں۔"},{q:"سبق سمجھنے کا بہتر طریقہ کون سا ہے؟",options:["مثال سمجھ کر عمل کرنا","صرف عنوان پڑھنا","سوال چھوڑ دینا"],answer:0,why:"سمجھ اور عمل دونوں اہم ہیں۔"}],summary:["موضوع کا بنیادی خیال سمجھیں۔","روزمرہ زندگی سے مثال دیں۔","نرمی، احترام اور اچھے اخلاق اپنائیں۔"],prerequisiteKnowledge:["اسلامی آداب اور روزمرہ اچھے برتاؤ کا بنیادی تعارف۔"],workedExamples:[{question:item.example,solution:"مثال میں اچھے عمل کو پہچانیں اور بتائیں کہ اسے اپنی زندگی میں کیسے اختیار کیا جا سکتا ہے۔"}],shortAnswerPractice:item.practice,longAnswerPractice:["موضوع کی وضاحت اپنے الفاظ میں کریں اور دو مثالیں دیں۔","بتائیں کہ یہ تعلیم گھر، اسکول اور معاشرے میں کیسے مدد دیتی ہے۔"],exerciseGuidance:"سوال غور سے پڑھیں، واضح جواب لکھیں اور استاد کی ہدایات پر عمل کریں۔",practicalActivity:"گھر یا اسکول میں اس موضوع سے متعلق ایک اچھا عمل کریں اور کلاس میں اپنا تجربہ بیان کریں۔",chapterTest:[...item.practice,"اس سبق سے حاصل ہونے والی ایک اہم تعلیم لکھیں۔"],answerKey:["موضوع سے متعلق درست اور واضح جواب","روزمرہ زندگی سے مناسب مثال","نرمی اور احترام پر مبنی عمل"],quickRevision:["بنیادی خیال یاد رکھیں۔","روزمرہ زندگی میں اچھے اخلاق اپنائیں۔","دوسروں کے ساتھ احترام سے پیش آئیں۔"],assessmentStatus:"Original Grade 2 Islamiat lesson added; exact textbook mapping and teacher review pending."};
 }
 window.MINDORA_SCHOOL_LESSONS=Object.assign(window.MINDORA_SCHOOL_LESSONS||{},result);
})();
