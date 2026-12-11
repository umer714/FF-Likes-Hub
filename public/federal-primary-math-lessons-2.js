/* Original Federal primary Mathematics lesson pack — NNCP 2026, Grade II. */
(function(){
 const source="https://ncc.gov.pk/SiteImage/Misc/files/Maths%20Grade%20%28I-V%29.pdf";
 const base={level:"Class 2 · Federal curriculum / NNCP 2026",review:"Original learning material · mapped to the NNCP 2026 topic index; teacher review and board implementation check pending",source,board:"Federal school curriculum (NCC / MoFEPT), not an FBISE SSC paper syllabus"};
 const lessons={
 "Counting up to 1,000":{
  title:"Counting up to 1,000",objectives:["Count forwards and backwards up to 1,000","Skip-count in groups of 50 and 100","Group objects into hundreds, tens and ones"],
  explanation:"We can count large numbers more easily by making equal groups. Ten tens make one hundred, and ten hundreds make one thousand. Counting in 50s or 100s helps us move through a number sequence quickly.",
  definitions:[["Hundred","A group of 100."],["Thousand","Ten hundreds, or 1,000."],["Skip counting","Counting by the same amount each time."]],
  breakdown:["Count 100, 200, 300 and continue by adding 100.","For 50s, count 50, 100, 150, 200 and continue.","Use bundles or place-value blocks to make groups of hundreds, tens and ones.","Check the count by counting each group once."],
  example:"There are 3 boxes with 100 pencils in each box. Count 100, 200, 300. There are 300 pencils.",
  misconceptions:["After 900 comes 1,000.","Counting in 50s adds fifty each time, not five."],
  practice:["Continue: 100, 200, 300, __, __.","Continue: 50, 100, 150, __, __.","How many hundreds are in 700?"],
  mcqs:[{q:"What comes after 900?",options:["910","1,000","990"],answer:1,why:"Ten hundreds make 1,000."},{q:"What comes next: 150, 200, 250, __?",options:["255","300","350"],answer:1,why:"Add 50 to 250."}],
  summary:["Ten hundreds make one thousand.","Skip-count in equal steps.","Group objects to count large amounts."]
 },
 "Writing numbers to 100":{
  title:"Writing numbers to 100",objectives:["Write two-digit numbers in numerals","Write number words up to 20","Match numerals and number words"],
  explanation:"Numbers can be written using digits or words. A two-digit number has a tens digit and a ones digit. For example, 46 is written in words as forty-six.",
  definitions:[["Numeral","The digit form of a number."],["Number word","The word form of a number."],["Two-digit number","A number written using two digits."]],
  breakdown:["Read the tens first, then the ones.","Numbers from 20 to 99 use a tens word and an ones word, such as thirty-two.","Use a hyphen in number words such as forty-five.","Check that the written word matches the numeral."],
  example:"58 is fifty-eight: five tens and eight ones.",
  misconceptions:["Forty is spelled with 'u' after the f? No: forty has no 'u'.","13 is thirteen, not thirty-one."],
  practice:["Write 24 in words.","Write seventy-three in numerals.","Write 16 in words."],
  mcqs:[{q:"Which numeral means sixty-two?",options:["26","62","602"],answer:1,why:"Sixty-two is written as 62."},{q:"How is 40 written in words?",options:["Fourty","Forty","Fortee"],answer:1,why:"The correct spelling is forty."}],
  summary:["Write tens before ones in number words.","Match the numeral and word carefully.","Check digit order."]
 },
 "Place value: hundreds, tens and ones":{
  title:"Place value: hundreds, tens and ones",objectives:["Identify hundreds, tens and ones","Break three-digit numbers into place values","Build a number from place-value parts"],
  explanation:"A three-digit number has hundreds, tens and ones. The first digit shows hundreds, the middle digit shows tens and the last digit shows ones. Place value helps us understand what each digit is worth.",
  definitions:[["Hundreds place","The first place in a three-digit number."],["Tens place","The middle place in a three-digit number."],["Ones place","The last place in a number."],["Expanded form","Writing a number as the sum of its place values."]],
  breakdown:["In 352, the 3 means 300, the 5 means 50 and the 2 means 2.","Add the parts: 300 + 50 + 2 = 352.","A zero can hold a place, as in 407: four hundreds, zero tens and seven ones.","Use blocks or a place-value chart to build numbers."],
  example:"For 624, there are 6 hundreds, 2 tens and 4 ones. Its expanded form is 600 + 20 + 4.",
  misconceptions:["The digit 6 in 624 means 600, not 6.","A zero in the tens place does not disappear; it keeps the other digits in their correct places."],
  practice:["Write 538 in expanded form.","How many tens are in 471?","Make a number with 3 hundreds, 0 tens and 8 ones."],
  mcqs:[{q:"What is the value of 4 in 246?",options:["4","40","400"],answer:1,why:"The 4 is in the tens place, so its value is 40."},{q:"Which number is 500 + 20 + 7?",options:["527","572","257"],answer:0,why:"Five hundreds, two tens and seven ones make 527."}],
  summary:["Hundreds, tens and ones give each digit its value.","Expanded form shows the value of each place.","Zero can hold an empty place."]
 },
 "Comparing and ordering numbers to 100":{
  title:"Comparing and ordering numbers to 100",objectives:["Compare two numbers up to 100","Use greater than, less than and equal to","Arrange numbers in ascending and descending order"],
  explanation:"To compare two-digit numbers, first compare their tens. If the tens are the same, compare the ones. The greater number has the larger value. We can arrange numbers from smallest to largest or largest to smallest.",
  definitions:[["Greater than","Having a larger value."],["Less than","Having a smaller value."],["Ascending order","Smallest to largest."],["Descending order","Largest to smallest."]],
  breakdown:["Compare the tens digits first.","If the tens digits are equal, compare the ones digits.","Use the symbols >, < or = to show the comparison.","Arrange all numbers only after comparing their values."],
  example:"Compare 47 and 52. Five tens is more than four tens, so 52 is greater than 47.",
  misconceptions:["Compare the tens before the ones; do not compare only the last digit.","Ascending order starts with the smallest number."],
  practice:["Compare 36 and 63 using > or <.","Arrange 42, 19 and 57 in ascending order.","Arrange 81, 18 and 48 in descending order."],
  mcqs:[{q:"Which number is greater?",options:["39","43","34"],answer:1,why:"43 has four tens, more than the other numbers."},{q:"Which is ascending order?",options:["9, 5, 2","2, 5, 9","5, 9, 2"],answer:1,why:"Ascending order goes from smallest to largest."}],
  summary:["Compare tens first, then ones.","Use >, < and = correctly.","Ascending means small to large."]
 },
 "Ordinal numbers (11th–20th)":{
  title:"Ordinal numbers: 11th to 20th",objectives:["Recognise ordinal numbers from 11th to 20th","Describe a position in an ordered group","Match ordinal words to written forms"],
  explanation:"Ordinal numbers tell the position of an object or person in a line, list or race. They continue after tenth: eleventh, twelfth, thirteenth and so on up to twentieth.",
  definitions:[["Ordinal number","A number that tells position."],["Eleventh (11th)","The position after tenth."],["Twentieth (20th)","The twentieth position in an order."]],
  breakdown:["Place objects in a line and count their positions.","After 10th comes 11th, then 12th and 13th.","Use 11th for eleventh and 12th for twelfth.","Continue the positions up to 20th."],
  example:"If 14 students stand in a line, the student in position 12 is twelfth, written 12th.",
  misconceptions:["Ordinal numbers describe position, not the number of objects in a group.","12th and 20th are different positions."],
  practice:["Write the ordinal form of fifteenth.","Which position comes after 18th?","Name the 12th object in a line of 15 objects."],
  mcqs:[{q:"How is twelfth written?",options:["12th","20th","2nd"],answer:0,why:"Twelfth is written as 12th."},{q:"What comes before 16th?",options:["15th","17th","10th"],answer:0,why:"15th comes immediately before 16th."}],
  summary:["Ordinal numbers tell position.","Learn the words from eleventh to twentieth.","Use the correct suffix such as th."]
 },
 "Repeating number and shape patterns":{
  title:"Repeating number and shape patterns",objectives:["Recognise a repeating pattern","Find the rule in a simple sequence","Continue and create patterns with numbers, shapes or colours"],
  explanation:"A pattern is an order that follows a rule. A repeating pattern uses the same group again and again. A number pattern may increase or repeat by a fixed step.",
  definitions:[["Pattern","An arrangement that follows a rule."],["Rule","The instruction that tells how a pattern continues."],["Sequence","Numbers or objects arranged in order."]],
  breakdown:["Look at the first few items carefully.","Find what repeats or changes each time.","Use the rule to work out the next item.","Check that every step follows the same rule."],
  example:"In 2, 4, 6, 8, each number increases by 2. The next number is 10.",
  misconceptions:["Do not guess the next number without checking the rule.","A pattern may use shapes or colours as well as numbers."],
  practice:["Continue: 3, 6, 9, __, __.","Continue: circle, square, circle, square, __.","Create a pattern that repeats red, blue, blue."],
  mcqs:[{q:"What comes next: 10, 20, 30, __?",options:["35","40","50"],answer:1,why:"The rule is to add 10."},{q:"Which is a repeating pattern?",options:["Circle, square, circle, square","1, 4, 9, 15","2, 5, 11, 20"],answer:0,why:"Circle and square repeat in the same order."}],
  summary:["Patterns follow a rule.","Look for what repeats or changes.","Use the rule to find the next item."]
 },
 "Addition and subtraction to 100":{
  title:"Addition and subtraction to 100",objectives:["Add two-digit numbers up to 100","Subtract numbers up to 100 without borrowing","Use place value and number lines"],
  explanation:"We can add and subtract two-digit numbers by working with tens and ones. Addition joins amounts. Subtraction takes away an amount. Place-value blocks and number lines help us understand each step.",
  definitions:[["Regrouping","Exchanging ten ones for one ten when needed."],["Sum","The answer to addition."],["Difference","The answer to subtraction."]],
  breakdown:["Add the ones, then the tens, keeping place values in the correct columns.","For subtraction without borrowing, subtract the ones and then the tens.","Use a number line to count on or count back.","Check an answer by using the opposite operation when possible."],
  example:"For 32 + 15, add ones: 2 + 5 = 7. Add tens: 3 tens + 1 ten = 4 tens. The sum is 47.",
  misconceptions:["Keep ones under ones and tens under tens.","Subtraction order matters; 45 − 12 is not the same as 12 − 45."],
  practice:["Calculate 24 + 13.","Calculate 68 − 25.","Solve 31 + 26 using tens and ones."],
  mcqs:[{q:"What is 42 + 16?",options:["48","58","68"],answer:1,why:"40 + 10 = 50 and 2 + 6 = 8, so 58."},{q:"What is 75 − 23?",options:["52","62","48"],answer:0,why:"75 − 20 = 55, then subtract 3 to get 52."}],
  summary:["Use tens and ones to calculate.","Keep place-value columns aligned.","Check subtraction carefully."]
 },
 "Mental addition and subtraction strategies":{
  title:"Mental addition and subtraction strategies",objectives:["Use known number pairs","Make a friendly ten to add","Break numbers into tens and ones"],
  explanation:"Mental mathematics means solving a question in your mind using a helpful strategy. We can break a number into tens and ones or make a friendly ten. These methods help us calculate without writing every step.",
  definitions:[["Mental mathematics","Calculating using thinking strategies."],["Number pair","Two numbers that make a given total."],["Friendly ten","A group of ten that makes addition easier."]],
  breakdown:["Use number pairs such as 5 + 5 = 10.","For 8 + 5, split 5 into 2 and 3: 8 + 2 = 10, then 10 + 3 = 13.","For 36 + 20, add two tens to 36 to get 56.","For subtraction, count back or split the amount into tens and ones."],
  example:"To solve 9 + 6, take 1 from 6 to make 10: 9 + 1 = 10, then add the remaining 5. The answer is 15.",
  misconceptions:["When making ten, remember to add the leftover part too.","A mental strategy must keep the total value unchanged."],
  practice:["Solve 8 + 7 by making ten.","Solve 45 + 20 mentally.","Solve 63 − 30 mentally."],
  mcqs:[{q:"What is 6 + 4?",options:["9","10","11"],answer:1,why:"Six and four make ten."},{q:"What is 58 + 20?",options:["60","78","88"],answer:1,why:"Adding two tens to 58 gives 78."}],
  summary:["Use number pairs to make ten.","Break numbers into tens and ones.","Choose a strategy that keeps the value correct."]
 },
 "Total value and comparison of money":{
  title:"Total value and comparison of money",objectives:["Find the total value of coins and notes up to Rs.100","Compare two amounts of money","Solve simple money problems"],
  explanation:"Each coin or note has a value. To find the total amount, add the values. To compare two amounts, work out each total and decide which is greater or smaller.",
  definitions:[["Value","The amount represented by a coin or note."],["Total value","The sum of all the money in a group."],["Compare","Decide which amount is greater, smaller or equal."]],
  breakdown:["Read the amount shown on each coin or note.","Add the values to find the total.","Compare the totals using greater than, less than or equal to.","Use play money and price cards to practise safely."],
  example:"A group has one Rs.20 note and two Rs.10 notes. The total is 20 + 10 + 10 = Rs.40.",
  misconceptions:["Count the value printed on a coin, not the number of coins alone.","Two groups with different numbers of coins can have the same total value."],
  practice:["Find the total of Rs.20, Rs.10 and Rs.5.","Which is greater: Rs.35 or Rs.53?","Show two ways to make Rs.50 using play money."],
  mcqs:[{q:"What is Rs.20 + Rs.10 + Rs.5?",options:["Rs.25","Rs.30","Rs.35"],answer:2,why:"20 + 10 + 5 = 35."},{q:"Which amount is greater?",options:["Rs.42","Rs.24","They are equal"],answer:0,why:"42 is greater than 24."}],
  summary:["Add money values to find a total.","Compare totals, not just the number of coins.","Use rupees to describe amounts."]
 },
 "Equivalent coin and note combinations":{
  title:"Equivalent coin and note combinations",objectives:["Make the same amount using different combinations","Recognise equal values","Exchange a larger amount for smaller amounts of equal value"],
  explanation:"An amount of money can often be made in more than one way. For example, Rs.20 can be one Rs.20 note or two Rs.10 notes. The number of pieces may change, but the total value stays the same.",
  definitions:[["Equivalent","Having the same value."],["Combination","A group of items used together."],["Exchange","Change one set of money into another set with equal value."]],
  breakdown:["Choose an amount to make.","Use different coins or notes to reach that amount.","Add each combination to check that the totals are equal.","Explain why the combinations have the same value."],
  example:"Rs.30 can be made with one Rs.20 note and one Rs.10 note, or with three Rs.10 notes.",
  misconceptions:["More coins do not always mean more money.","Check the total value of each combination."],
  practice:["Show two ways to make Rs.40.","Exchange Rs.50 into smaller play notes.","Do Rs.20 + Rs.20 and Rs.10 + Rs.10 + Rs.20 have equal value?"],
  mcqs:[{q:"Which combination equals Rs.20?",options:["Rs.10 + Rs.10","Rs.10 + Rs.5","Rs.5 + Rs.5"],answer:0,why:"10 + 10 = 20."},{q:"How many Rs.10 notes make Rs.50?",options:["2","4","5"],answer:2,why:"Five tens make fifty."}],
  summary:["The same amount can be made in different ways.","Equivalent combinations have equal totals.","Add each combination to check."]
 },
 "Measuring length, mass and capacity":{
  title:"Measuring length, mass and capacity",objectives:["Measure length using simple non-standard units","Compare mass and capacity","Record and compare measurements"],
  explanation:"Length tells how long something is. Mass tells how heavy it is. Capacity tells how much a container can hold. We can begin by using familiar units such as paperclips, blocks or cups, then compare the results.",
  definitions:[["Length","How long or tall something is."],["Mass","How heavy something is."],["Capacity","How much a container can hold."],["Non-standard unit","A familiar object used as a measuring unit, such as a paperclip."]],
  breakdown:["Measure a book using paperclips placed end to end.","Compare the mass of two objects using a simple balance or careful lifting.","Compare capacity by seeing which container holds more water, with adult supervision.","Record the result and use the same unit when comparing."],
  example:"A pencil is 6 paperclips long and an eraser is 2 paperclips long. The pencil is longer by 4 paperclips.",
  misconceptions:["Use the same kind of unit when comparing lengths.","A tall container does not always hold more than a short, wide container."],
  practice:["Measure a notebook using paperclips.","Compare two empty containers by capacity using cups of water with adult help.","Name one object that is heavier than a pencil."],
  mcqs:[{q:"Capacity tells us:",options:["How heavy something is","How much a container holds","How long something is"],answer:1,why:"Capacity is how much a container can hold."},{q:"Which is a non-standard unit?",options:["Paperclip","Kilogram","Centimetre"],answer:0,why:"A paperclip can be used as a familiar informal measuring unit."}],
  summary:["Length, mass and capacity describe different measurements.","Use the same unit for fair comparisons.","Record measurements clearly."]
 },
 "Time to five-minute intervals":{
  title:"Time to five-minute intervals",objectives:["Read time to the nearest five minutes","Use the minute hand on an analogue clock","Match analogue and digital times"],
  explanation:"The long hand on an analogue clock shows minutes. Each number represents five minutes. When the minute hand points to 1, five minutes have passed; when it points to 2, ten minutes have passed. The short hand shows the hour.",
  definitions:[["Minute","A unit of time."],["Minute hand","The long clock hand."],["Five-minute interval","A step of five minutes on the clock."],["Digital time","Time shown using digits, such as 4:15."]],
  breakdown:["Start at 12 and count by fives as you move clockwise.","The numbers show 5, 10, 15, 20 and so on minutes.","Read the hour hand to identify the hour, then the minute hand for minutes.","Write the time using a colon, such as 6:25."],
  example:"If the hour hand is just after 3 and the minute hand points to 4, the time is 3:20.",
  misconceptions:["The number 4 on the clock means 20 minutes when reading the minute hand.","The short hand moves gradually between hour numbers."],
  practice:["What time is shown when the minute hand points to 6 and the hour hand is near 2?","Write 5:15 in words.","Count the minute values at 1, 3 and 5 on the clock."],
  mcqs:[{q:"The minute hand at 3 shows:",options:["3 minutes","15 minutes","30 minutes"],answer:1,why:"3 × 5 = 15 minutes."},{q:"The minute hand at 6 shows:",options:["20 minutes","25 minutes","30 minutes"],answer:2,why:"6 × 5 = 30 minutes."}],
  summary:["Count by fives around the clock.","The long hand shows minutes.","The short hand shows the hour."]
 },
 "Solar and Islamic calendar months":{
  title:"Solar and Islamic calendar months",objectives:["Name the months of the solar calendar in order","Recognise the twelve Islamic calendar months","Understand that calendars organise dates"],
  explanation:"A calendar helps us organise days, weeks and months. The solar calendar has twelve months and is used for school dates and many everyday plans. The Islamic calendar also has twelve months and follows the lunar cycle.",
  definitions:[["Calendar","A system for organising days, weeks and months."],["Solar calendar","A calendar based on the Earth's yearly journey around the Sun."],["Islamic calendar","A lunar calendar with twelve months."],["Month","A named period in a calendar."]],
  breakdown:["Learn the solar months in order, beginning with January.","Learn the Islamic months in order, beginning with Muharram.","Use a calendar to find a date or month.","Remember that the Islamic calendar months do not stay in the same solar-calendar season each year."],
  example:"If a school event is in March, use the solar calendar to find its date. If a religious event is given in Ramadan, use the Islamic calendar.",
  misconceptions:["The solar and Islamic calendars have different month names and lengths.","The Islamic calendar year is shorter than the solar calendar year."],
  practice:["Name the first three solar months.","Which month comes after Ramadan?","Find the current month on a calendar with an adult's help."],
  mcqs:[{q:"Which month comes after January?",options:["March","February","December"],answer:1,why:"February follows January."},{q:"Which is an Islamic calendar month?",options:["Muharram","August","October"],answer:0,why:"Muharram is the first Islamic month."}],
  summary:["Calendars organise dates.","Solar and Islamic calendars have twelve months.","Learn the month names in order."]
 },
 "2-D and 3-D shapes":{
  title:"2-D and 3-D shapes",objectives:["Recognise common 2-D shapes","Identify common 3-D objects","Describe simple shape features"],
  explanation:"A 2-D shape is flat, like a square drawn on paper. A 3-D object has length, width and height, like a box or a ball. We can compare shapes by their sides, corners and surfaces.",
  definitions:[["2-D shape","A flat shape with length and width."],["3-D object","A solid object with length, width and height."],["Cube","A solid shape with six square faces."],["Sphere","A round solid shape like a ball."],["Cylinder","A solid shape with two circular flat faces and one curved surface."]],
  breakdown:["A square, rectangle, circle and triangle are 2-D shapes.","A cube, cuboid, cylinder, cone and sphere are 3-D objects.","Some 3-D objects have flat faces and curved surfaces.","Look at everyday objects to identify the shape they resemble."],
  example:"A book resembles a cuboid. A ball resembles a sphere. A tin can resembles a cylinder.",
  misconceptions:["A circle is flat; a sphere is a solid object.","A cube and a cuboid are both 3-D, but their faces may have different shapes."],
  practice:["Name one object shaped like a sphere.","Draw a rectangle and a triangle.","Find an object shaped like a cylinder."],
  mcqs:[{q:"Which is a 3-D object?",options:["Circle","Triangle","Cube"],answer:2,why:"A cube is a solid 3-D object."},{q:"A ball is most like a:",options:["Sphere","Square","Rectangle"],answer:0,why:"A ball is round like a sphere."}],
  summary:["2-D shapes are flat.","3-D objects are solid.","Use faces and curved surfaces to describe solid shapes."]
 },
 "Straight and curved lines":{
  title:"Straight and curved lines",objectives:["Identify straight and curved lines","Draw simple straight and curved lines","Classify objects by the lines they show"],
  explanation:"A straight line does not bend. A curved line bends or changes direction smoothly. We can find both types of lines in pictures, letters, buildings and everyday objects.",
  definitions:[["Straight line","A line that does not bend."],["Curved line","A line that bends."],["Ruler","A tool used to draw straight lines."]],
  breakdown:["Look at the path of a line from one end to the other.","Use a ruler to draw a straight line.","Draw a curved line freehand.","Sort pictures into groups that show straight lines or curved lines."],
  example:"The edge of a ruler is straight. The outline of a round plate is curved.",
  misconceptions:["A sloping line can still be straight; straight does not mean only vertical or horizontal.","A curved line may bend in different directions."],
  practice:["Draw one horizontal and one sloping straight line.","Draw a curved line.","Name one object that has both straight and curved lines."],
  mcqs:[{q:"Which object has a straight edge?",options:["Ruler","Round plate","Ball"],answer:0,why:"A ruler has a straight edge."},{q:"Which line bends?",options:["Straight","Curved","Both"],answer:1,why:"A curved line bends."}],
  summary:["Straight lines do not bend.","Curved lines bend.","Look at the path to classify a line."]
 },
 "3-D shapes":{
  title:"3-D shapes",objectives:["Name cube, cuboid, cylinder, cone and sphere","Describe flat and curved surfaces","Sort everyday objects by their shape"],
  explanation:"Three-dimensional shapes are solid. They take up space. Some have flat faces, some have curved surfaces, and some have both. We can learn about them by looking at and safely handling familiar objects.",
  definitions:[["Cube","A solid with six square faces."],["Cuboid","A box-shaped solid with six rectangular faces."],["Cylinder","A solid with two circular flat faces and one curved surface."],["Cone","A solid with one circular base and one curved surface ending at a point."],["Sphere","A completely round solid with one curved surface."]],
  breakdown:["A dice resembles a cube.","A book or box resembles a cuboid.","A can resembles a cylinder.","An ice-cream cone resembles a cone.","A ball resembles a sphere."],
  example:"A dice can be rolled and has six square faces, so it resembles a cube.",
  misconceptions:["A cube is not flat; it is a solid object.","A sphere has no flat face, while a cylinder has two circular flat faces."],
  practice:["Find a classroom object shaped like a cuboid.","Which 3-D shape resembles a ball?","Sort a box, can and ball by their shapes."],
  mcqs:[{q:"Which shape resembles a can?",options:["Cylinder","Sphere","Cube"],answer:0,why:"A can has the shape of a cylinder."},{q:"Which shape has six square faces?",options:["Cone","Cube","Sphere"],answer:1,why:"A cube has six square faces."}],
  summary:["3-D shapes are solid.","Identify flat faces and curved surfaces.","Connect shapes to familiar objects."]
 }
 };
 const pack={};
 Object.entries(lessons).forEach(([topic,lesson])=>pack["Class 2::Mathematics::"+topic]={...base,...lesson});
 window.MINDORA_SCHOOL_LESSONS=Object.assign(window.MINDORA_SCHOOL_LESSONS||{},pack);
})();