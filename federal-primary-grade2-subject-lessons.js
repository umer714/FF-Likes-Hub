/* Federal Grade 2 foundational subject lesson guides.
   Original practice guides for the Federal / NNCP primary pathway; teacher and school review required. */
(function(){
 const board="Federal Board (FBISE)";
 const source="https://ncc.gov.pk/";
 const topics={
  English:["Listening and speaking politely","Alphabet and letter-sound recognition","Everyday vocabulary and naming words","Reading simple words and sentences","Basic phonics and word families","Following short instructions","Writing letters and simple sentences","Picture talk and guided expression"],
  Urdu:["حروفِ تہجی کی پہچان","درست آوازیں اور تلفظ","آسان الفاظ پڑھنا","روزمرہ الفاظ اور معنی","سادہ جملے بولنا اور پڑھنا","سن کر ہدایات پر عمل","حروف اور الفاظ کی لکھائی","تصویر دیکھ کر بات کرنا"],
  "World Around Us":["My family and home","My school and neighbourhood","Body parts and the five senses","Plants and animals","Weather and water","Health and cleanliness","Pakistan and national symbols","Safety at home and on roads"],
  "Information & Communication Technology":["ڈیجیٹل آلات کی پہچان","کمپیوٹر اور ٹیبلٹ کے بنیادی حصے","کی بورڈ، ماؤس اور ٹچ","آلات کو محفوظ طریقے سے استعمال کرنا","تعلیمی مواد دیکھنا اور سننا","سادہ مرحلہ وار ہدایات","ذاتی معلومات محفوظ رکھنا","استاد کی نگرانی میں مشق"],
  "Arts & Crafts":["لکیریں اور بنیادی شکلیں","رنگوں کی پہچان","سادہ ڈرائنگ","کاغذی دستکاری","مشاہدے سے تصویر بنانا","رنگ بھرنے کی مشق","اشکال سے نمونے بنانا","اپنے کام کی نمائش"],
  "Health & Physical Education":["جسمانی حرکت اور توازن","صفائی اور ذاتی نگہداشت","بنیادی جسمانی سرگرمیاں","کھیل کے آسان اصول","مل جل کر کھیلنا","محفوظ کھیل اور احتیاط","صحت مند خوراک اور پانی","آرام اور روزمرہ معمول"],
  Islamiat:["اللہ تعالیٰ کی نعمتیں اور شکر","اسلامی عقائد کا ابتدائی تعارف","رسول اللہ ﷺ سے محبت","سچائی اور امانت داری","والدین اور اساتذہ کا احترام","صفائی اور پاکیزگی","سلام اور روزمرہ آداب","دوسروں کی مدد اور نرمی"],
  "Nazra Quran":["عربی حروف کی پہچان","حروف کی آوازیں اور ادائیگی","حروف کو ملانے کی ابتدائی مشق","زبر، زیر اور پیش کا تعارف","آسان قرآنی الفاظ کی مشق","استاد کے ساتھ درست تلاوت","منتخب مختصر سورتوں کی مشق","قرآنِ پاک کا ادب"],
  "Religious Education":["اپنی مذہبی روایت کا تعارف","اچھے اخلاق اور سچائی","خاندان اور بڑوں کا احترام","عبادت گاہوں کا احترام","مختلف مذاہب کے لوگوں سے حسنِ سلوک","مدد، ہمدردی اور امن","صفائی اور مشترکہ جگہوں کا خیال","اچھے شہری کی ذمہ داریاں"]
 };
 const profiles={
  English:{explain:t=>"This lesson develops early English communication through "+t+". Listen carefully, notice important words, practise saying them clearly and use familiar examples in short sentences.",terms:[["Word","A spoken or written unit that carries meaning."],["Sentence","Words arranged to express a complete idea."]],example:"Listen to a short instruction, repeat its key words and explain what action it asks you to take.",practice:["Say or write one example related to the topic.","Use a new word in a short sentence.","Ask and answer one simple question about the topic."],mcq:"Which habit best supports learning this English topic?"},
  Urdu:{explain:t=>"اس سبق میں "+t+" کی ابتدائی مشق کی جاتی ہے۔ لفظ کو غور سے سنیں، درست آواز کے ساتھ دہرائیں، معنی سمجھیں اور آسان جملے میں استعمال کریں۔ استاد کی اصلاح سے پڑھنے اور لکھنے کی مہارت بہتر ہوتی ہے۔",terms:[["لفظ","آوازوں یا حروف کا ایسا مجموعہ جس کا مطلب ہو۔"],["جملہ","الفاظ کی ایسی ترتیب جو مکمل بات بتائے۔"]],example:"ایک آسان لفظ درست تلفظ سے پڑھیں، اس کا مطلب بتائیں اور اسی لفظ سے مختصر جملہ بنائیں۔",practice:["موضوع سے متعلق دو آسان الفاظ بتائیں۔","ایک مختصر جملہ بنائیں۔","استاد کی مدد سے ایک لفظ درست لکھیں۔"],mcq:"اردو کی اس مشق میں کون سا طریقہ مددگار ہے؟"},
  "World Around Us":{explain:t=>"This topic helps learners understand their everyday surroundings through "+t+". Observe a familiar example at home or school, name what you notice and explain one useful fact. Listen to others and compare observations respectfully.",terms:[["Observation","Looking or listening carefully to learn about something."],["Surroundings","The people, places and things around us."]],example:"Find one familiar example related to the topic and describe one thing you notice about it.",practice:["Name two familiar examples.","Describe one thing you observed.","Ask one question about the topic."],mcq:"What is a helpful way to learn about this topic?"},
  "Information & Communication Technology":{explain:t=>"اس سبق میں ڈیجیٹل آلات کے محفوظ اور ذمہ دارانہ استعمال کے ذریعے "+t+" سمجھا جاتا ہے۔ آلہ صرف استاد کی اجازت سے استعمال کریں، ہدایات پر عمل کریں اور ذاتی معلومات کسی کے ساتھ غیر ضروری طور پر شیئر نہ کریں۔",terms:[["ڈیجیٹل آلہ","الیکٹرانک آلہ جو معلومات کے ساتھ کام کرتا ہے۔"],["ذاتی معلومات","ایسی معلومات جو کسی شخص کی شناخت یا حفاظت سے متعلق ہوں۔"]],example:"کمپیوٹر یا ٹیبلٹ استعمال کرنے سے پہلے استاد کی اجازت لیں اور صرف مقررہ تعلیمی مواد کھولیں۔",practice:["موضوع سے متعلق ایک آلے یا مہارت کا نام بتائیں۔","محفوظ استعمال کا ایک اصول لکھیں۔","بتائیں کہ مدد کب مانگنی چاہیے۔"],mcq:"ڈیجیٹل آلات استعمال کرتے وقت سب سے محفوظ عمل کون سا ہے؟"},
  "Arts & Crafts":{explain:t=>"This activity introduces visual ideas through "+t+". Observe shapes, lines, colours and patterns. Plan your work, use classroom materials carefully and explain what you wanted your artwork to communicate.",terms:[["Pattern","A design made by repeating shapes, lines or colours."],["Texture","The way a surface looks or feels."]],example:"Make a simple design using repeated shapes, then describe the colours and pattern you chose.",practice:["Identify two shapes or colours in an example.","Create a simple design related to the topic using classroom materials.","Explain one choice you made in your artwork."],mcq:"Which process helps improve an art activity?"},
  "Health & Physical Education":{explain:t=>"This lesson builds awareness of health and safe movement through "+t+". Follow the teacher's instructions, use a suitable space, respect other learners and stop to ask for help if something feels unsafe or uncomfortable.",terms:[["Well-being","A person's overall health and comfort."],["Coordination","Using body parts together in a controlled way."]],example:"Before a class activity, listen to the rules, check that the space is suitable and take turns with classmates.",practice:["Name one healthy habit related to the topic.","Explain one rule that keeps an activity safe.","Describe how teamwork helps everyone."],mcq:"What should learners do before a class physical activity?"},
  Islamiat:{explain:t=>"اس سبق میں "+t+" کے بنیادی تصور کو آسان مثالوں کے ذریعے سمجھا جاتا ہے۔ اسلامی تعلیمات میں سچائی، احترام، نرمی اور اچھے عمل کی اہمیت ہے۔ مقررہ نصابی عبارت اور حوالہ استاد کی رہنمائی میں پڑھیں۔",terms:[["اچھا اخلاق","دوسروں کے ساتھ اچھا اور احترام والا برتاؤ۔"],["ذمہ داری","اپنا کام درست طریقے سے ادا کرنا۔"]],example:"روزمرہ زندگی میں سچ بولنا، وعدہ پورا کرنا اور دوسروں کے ساتھ نرمی سے پیش آنا اچھے عمل ہیں۔",practice:["موضوع کا بنیادی خیال اپنے الفاظ میں بتائیں۔","روزمرہ زندگی سے ایک مثال دیں۔","استاد سے ایک سوال پوچھیں۔"],mcq:"اس اسلامی موضوع کو سیکھنے اور اپنانے کا بہتر طریقہ کیا ہے؟"},
  "Nazra Quran":{explain:t=>"قرآنِ پاک کی ناظرہ مشق میں "+t+" پر توجہ دی جاتی ہے۔ استاد کی تلاوت غور سے سنیں، ان کی ہدایت کے مطابق آہستہ مشق کریں اور تلفظ کی اصلاح استاد سے کروائیں۔ منتخب عبارت اور سورتوں کا تعین مقررہ نصاب اور استاد کی رہنمائی سے ہو۔",terms:[["تلفظ","حروف اور الفاظ کی درست ادائیگی۔"],["ناظرہ","قرآنِ پاک کو دیکھ کر پڑھنے کی مشق۔"]],example:"استاد کی تلاوت سنیں، پھر اسی حصے کو استاد کی نگرانی میں دہرائیں اور اصلاح لیں۔",practice:["موضوع کا نام بتائیں۔","استاد کی بتائی ہوئی مشق میں توجہ سے حصہ لیں۔","درست ادائیگی کے لیے استاد سے رہنمائی لیں۔"],mcq:"قرآنِ پاک کی ناظرہ مشق میں تلفظ کی اصلاح کس سے لینی چاہیے؟"},
  "Religious Education":{explain:t=>"This lesson explores values and respectful behaviour through "+t+". People may follow different religious traditions. Listen politely, ask thoughtful questions and treat others and their places of worship with care.",terms:[["Respect","Treating people and their beliefs with care."],["Compassion","Noticing when someone needs help and responding kindly."]],example:"Listen respectfully when a classmate explains a family or community tradition.",practice:["Name one value related to the topic.","Give an example of respectful behaviour.","Explain how kindness helps people live together."],mcq:"Which behaviour supports respectful learning about this topic?"}
 };
 const result={};
 for(const [subject,list] of Object.entries(topics)){
  const profile=profiles[subject];
  for(const topic of list){
   const firstQ=profile.mcq;
   const isUrdu=["Urdu","Information & Communication Technology","Islamiat","Nazra Quran"].includes(subject);
   const options1=isUrdu?["توجہ سے سننا، سمجھنا اور مشق کرنا","ہدایات نظر انداز کرنا","بغیر سمجھے اندازہ لگانا"]:["Observe, understand and practise carefully","Ignore the instructions","Guess without checking"];
   const options2=isUrdu?["گھر یا اسکول کی مناسب مثال سے","غیر متعلقہ جگہ سے","کسی مثال کے بغیر"]:["A familiar home or school example","An unrelated situation","Without any example"];
   const options3=isUrdu?["استاد سے سوال اور رہنمائی لینا","غلطی چھپانا","مشق چھوڑ دینا"]:["Ask the teacher for guidance","Hide the mistake","Stop practising"];
   const why1=isUrdu?"توجہ، سمجھ اور مناسب مشق سیکھنے میں مدد دیتی ہے۔":"Careful observation and practice help learners understand the topic.";
   const why2=isUrdu?"روزمرہ مثال موضوع کو سمجھنے میں مدد دیتی ہے۔":"Familiar examples connect learning with everyday life.";
   const why3=isUrdu?"استاد کی رہنمائی سے مشکل بات واضح ہو سکتی ہے۔":"A teacher can explain a difficult point and correct misunderstandings.";
   result["Class 2::"+board+"::"+subject+"::"+topic]={
    title:topic,level:"Class 2 · Federal primary curriculum · "+subject,board,academicSession:"2026-27",source,
    review:"Original foundational topic guide for the Federal primary pathway. Confirm the current NNCP 2026 school implementation, prescribed textbook and teacher-selected sequence; this is not a copied textbook chapter.",
    objectives:["Recognise the main idea in "+topic,"Give a familiar example","Explain one useful learning point"],
    explanation:profile.explain(topic),
    definitions:profile.terms,
    breakdown:["Read or listen to the topic title carefully.","Identify the main idea using the explanation and example.","Connect the idea with a familiar home or school situation.","Practise the suggested task with teacher guidance.","Explain what you learned in your own words."],
    example:profile.example,
    misconceptions:["Do not guess when an instruction is unclear; ask the teacher.","Use examples that really relate to the topic.","Follow school rules and teacher guidance during practical work."],
    practice:profile.practice,shortAnswerPractice:profile.practice,
    longAnswerPractice:["Explain the topic in your own words and give one familiar example.","Describe one way the topic is useful in everyday life."],
    mcqs:[
     {q:firstQ,options:options1,answer:0,why:why1},
     {q:isUrdu?"اس موضوع کی مثال کہاں تلاش کی جا سکتی ہے؟":"Where can you find a useful example of "+topic+"?",options:options2,answer:0,why:why2},
     {q:isUrdu?"اگر کوئی بات سمجھ نہ آئے تو کیا کرنا چاہیے؟":"What should you do if a part of the topic is unclear?",options:options3,answer:0,why:why3}
    ],
    summary:["Understand the main idea of "+topic+".","Connect the topic with a familiar example.","Practise carefully and ask for guidance when needed."],
    prerequisiteKnowledge:["Follow simple classroom instructions","Use familiar home or school examples"],
    workedExamples:[{question:profile.example,solution:"Identify the main idea, connect it with the topic and explain the example in simple words."}],
    exerciseGuidance:"Read each prompt carefully, answer in your own words and follow the teacher's instructions.",
    practicalActivity:subject==="Nazra Quran"?"Practise only the selected passage with a qualified teacher's guidance.":subject==="Health & Physical Education"?"Take part only in a teacher-led, age-appropriate activity in a suitable space.":subject==="Arts & Crafts"?"Use approved classroom materials carefully and ask for help when needed.":"Complete a simple, age-appropriate classroom or home observation with teacher guidance.",
    chapterTest:[...profile.practice,"Give one example related to "+topic+"."],
    answerKey:["A relevant example connected with the topic","A clear explanation in the learner's own words","A safe and respectful learning response"],
    quickRevision:["Remember the main idea.","Use one familiar example.","Explain what you learned."],
    assessmentStatus:"Original foundational topic guide and practice questions added; teacher review and exact textbook alignment pending."
   };
  }
 }
 window.MINDORA_SCHOOL_LESSONS=Object.assign(window.MINDORA_SCHOOL_LESSONS||{},result);
})();