/* Original Federal primary Mathematics lesson pack — NNCP 2026, Grade I.
   Topic names are aligned to the official SLO document; explanations and questions are original. */
(function(){
 const source="https://ncc.gov.pk/SiteImage/Misc/files/Maths%20Grade%20%28I-V%29.pdf";
 const base={level:"Class 1 · Federal curriculum / NNCP 2026",review:"Original learning material · mapped to the NNCP 2026 topic index; teacher review and board implementation check pending",source,board:"Federal school curriculum (NCC / MoFEPT), not an FBISE SSC paper syllabus"};
 const lessons={
 "Counting up to 100":{
  title:"Counting up to 100",objectives:["Count objects in the correct order up to 100","Count forwards and backwards","Recognise zero as a number"],
  explanation:"Counting tells us how many objects there are. We say number names in order: one, two, three and so on. We can count real objects, pictures or steps. Zero means that there are no objects in a group.",
  definitions:[["Number","A value used to count, measure or describe an amount."],["Count","To say number names in order while matching one number to each object."],["Zero","The number that represents none."],["Quantity","How many objects are in a group."]],
  breakdown:["Touch or point to one object as you say one number name.","After 9 comes 10; after 19 comes 20. Continue the same pattern up to 100.","Count groups of ten to make counting a large collection easier.","When a group has no objects, its quantity is zero."],
  example:"There are 10 pencils in one box and 4 in another. Count the first box to 10, then continue 11, 12, 13, 14. There are 14 pencils altogether.",
  misconceptions:["Do not count one object twice; point to each object once.","Zero does not mean that a number is missing. It is a number that means none."],
  practice:["Count aloud from 1 to 30.","Count backwards from 20 to 1.","Draw 8 stars and write the number that tells how many stars there are."],
  mcqs:[{q:"Which number comes after 39?",options:["38","40","30"],answer:1,why:"After 39 comes 40."},{q:"What does zero show?",options:["Ten objects","No objects","One object"],answer:1,why:"Zero represents none."}],
  summary:["Count one object at a time.","Count by tens to make larger groups easier.","Zero means none."]
 },
 "Writing numerals to 20":{
  title:"Writing numerals to 20",objectives:["Read and write numerals from 1 to 20","Match number words to numerals","Write numerals neatly and in the correct order"],
  explanation:"A numeral is the written symbol for a number. For example, the word 'seven' is written as 7. Numbers can be shown using objects, number words and numerals. Learning to write numerals helps us record amounts clearly.",
  definitions:[["Numeral","A written symbol used to show a number, such as 4 or 12."],["Number word","A word that names a number, such as four or twelve."],["Sequence","A set of numbers arranged in a particular order."]],
  breakdown:["Read the number word first, then choose its matching numeral.","The numerals 1 to 9 each use one digit.","The numerals 10 to 20 use two digits.","Write each numeral carefully, keeping its digits in the correct order."],
  example:"The number word 'fourteen' matches the numeral 14. It has a 1 in the tens place and a 4 in the ones place.",
  misconceptions:["12 and 21 are different numbers because the digits are in a different order.","The numeral 10 is written with two digits: 1 and 0."],
  practice:["Write the numerals for six, eleven and nineteen.","Write number words for 3, 8 and 15.","Fill in: 16, 17, __, 19, __."],
  mcqs:[{q:"Which numeral means twelve?",options:["21","12","2"],answer:1,why:"Twelve is written as 12."},{q:"How many digits are in 18?",options:["One","Two","Three"],answer:1,why:"18 has the digits 1 and 8."}],
  summary:["Numerals are written number symbols.","Match each numeral to its correct number word.","Keep the order of digits correct."]
 },
 "Place value: tens and ones":{
  title:"Place value: tens and ones",objectives:["Identify tens and ones in a two-digit number","Build numbers using groups of ten and single objects","Break a number into tens and ones"],
  explanation:"Place value tells us what a digit is worth because of where it is written. In a two-digit number, the first digit shows tens and the second digit shows ones. Ten single objects can be grouped to make one ten.",
  definitions:[["Digit","One of the symbols 0 to 9 used to write numbers."],["Ones","Single objects that have not been grouped into tens."],["Tens","Groups of ten ones."],["Place value","The value a digit has because of its position in a number."]],
  breakdown:["Make a bundle of 10 sticks. This bundle is one ten.","Keep extra sticks separate as ones.","In 14, the 1 means one ten and the 4 means four ones.","One ten and four ones make 14."],
  example:"For 17, make one bundle of ten and place seven single counters beside it. So 17 = 10 + 7 = 1 ten and 7 ones.",
  misconceptions:["The digit 1 in 17 means ten, not one.","The digit 0 in 20 shows there are no extra ones; 20 still has two tens."],
  practice:["Show 13 using tens and ones.","How many tens and ones are in 19?","Write the number made by 1 ten and 6 ones."],
  mcqs:[{q:"How many tens are in 18?",options:["8","1","18"],answer:1,why:"18 has one ten and eight ones."},{q:"One ten and three ones make:",options:["31","13","10"],answer:1,why:"10 + 3 = 13."}],
  summary:["A ten is a group of ten ones.","In a two-digit number, the left digit shows tens.","The right digit shows ones."]
 },
 "Before, after and between":{
  title:"Before, after and between",objectives:["Find the number before a given number","Find the number after a given number","Find a missing number between two numbers"],
  explanation:"Numbers have a fixed order. The number before is one less. The number after is one more. A number between two nearby numbers comes after the smaller number and before the larger number.",
  definitions:[["Before","The number that comes earlier in the counting order."],["After","The number that comes later in the counting order."],["Between","In the middle of two numbers."]],
  breakdown:["Use a number line to see the order of numbers.","Move one step left to find the number before.","Move one step right to find the number after.","Look at both neighbours to find a missing number between them."],
  example:"For 8, the number before is 7 and the number after is 9. The number 8 is between 7 and 9.",
  misconceptions:["The number after 19 is 20, not 110.","The number before 10 is 9."],
  practice:["Write the number before 15.","Write the number after 9.","Fill in the missing number: 12, __, 14."],
  mcqs:[{q:"What comes before 11?",options:["10","12","9"],answer:0,why:"10 is one less than 11."},{q:"Which number is between 5 and 7?",options:["4","6","8"],answer:1,why:"6 comes after 5 and before 7."}],
  summary:["Before means one less.","After means one more.","Between means in the middle."]
 },
 "Comparing and ordering numbers":{
  title:"Comparing and ordering numbers",objectives:["Compare two numbers up to 20","Use more than, less than and equal to","Arrange numbers in increasing and decreasing order"],
  explanation:"Comparing helps us decide which number is bigger or smaller. We can compare groups by matching objects or by looking at their positions on a number line. Increasing order goes from the smallest number to the largest. Decreasing order goes from the largest to the smallest.",
  definitions:[["More than","A greater amount."],["Less than","A smaller amount."],["Equal","The same amount."],["Increasing order","Numbers arranged from smallest to largest."],["Decreasing order","Numbers arranged from largest to smallest."]],
  breakdown:["Compare the number of objects in two groups.","If one group has more objects, its number is greater.","If both groups have the same amount, the numbers are equal.","Use a number line: numbers farther right are greater."],
  example:"Compare 8 and 13. Since 13 is farther right on the number line, 13 is greater than 8. In increasing order they are 8, 13.",
  misconceptions:["A number with two digits is not always bigger than every one-digit number? In this range, every number from 10 to 20 is greater than 1 to 9.","Equal means the amounts are exactly the same."],
  practice:["Put 4, 12 and 9 in increasing order.","Put 3, 15 and 8 in decreasing order.","Use more than or less than: 7 __ 11."],
  mcqs:[{q:"Which number is greatest?",options:["9","14","6"],answer:1,why:"14 is greater than 9 and 6."},{q:"Which sign completes 5 __ 5?",options:["more than","less than","equal to"],answer:2,why:"Both numbers are the same."}],
  summary:["Compare amounts to find which is greater.","Equal amounts have the same value.","Increasing is small to large; decreasing is large to small."]
 },
 "Ordinal numbers (1st–10th)":{
  title:"Ordinal numbers: 1st to 10th",objectives:["Recognise ordinal numbers from first to tenth","Describe the position of an object in a line","Match ordinal words with their written forms"],
  explanation:"Ordinal numbers tell us the position or place of something in an order. They do not tell us how many objects there are. For example, in a race the child who finishes first is in the 1st position.",
  definitions:[["Ordinal number","A number that tells position or order."],["First (1st)","The position at the beginning of an ordered line."],["Tenth (10th)","The tenth position in an ordered line."]],
  breakdown:["Arrange objects in a line.","Count their positions from the beginning: first, second, third and so on.","Use 1st for first, 2nd for second and 3rd for third.","Continue the pattern up to 10th."],
  example:"If five books are placed in a row, the book at the beginning is 1st and the last book is 5th.",
  misconceptions:["Ordinal numbers describe position, not the total number of objects.","The 1st position and one object are different ideas."],
  practice:["Write the ordinal number for the third position.","Which position comes after 6th?","Place four shapes in a row and name the position of each."],
  mcqs:[{q:"Which is the written form of fourth?",options:["4th","14th","40"],answer:0,why:"Fourth is written as 4th."},{q:"What comes after 8th?",options:["7th","9th","10th"],answer:1,why:"9th follows 8th."}],
  summary:["Ordinal numbers show position.","Count positions from the start of the line.","Learn the forms 1st through 10th."]
 },
 "Skip counting in 2s, 3s and 5s":{
  title:"Skip counting in 2s, 3s and 5s",objectives:["Count forward in groups of 2, 3 and 5","Recognise simple counting patterns","Use skip counting to count equal groups"],
  explanation:"Skip counting means counting by adding the same amount each time instead of counting one by one. When we count in 2s, we add 2 each time. When we count in 5s, we add 5 each time.",
  definitions:[["Skip counting","Counting by equal steps such as 2, 4, 6, 8."],["Pattern","A repeated order that follows a rule."],["Equal groups","Groups that contain the same number of objects."]],
  breakdown:["For counting in 2s, start at 2 and add 2: 2, 4, 6, 8, 10.","For counting in 3s, add 3: 3, 6, 9, 12, 15, 18.","For counting in 5s, add 5: 5, 10, 15, 20.","Use pairs or groups of objects to check the pattern."],
  example:"There are 4 pairs of socks. Count by 2s: 2, 4, 6, 8. There are 8 socks.",
  misconceptions:["Counting in 2s is not the same as adding 2 only once; keep adding 2 at every step.","The numbers in a skip-counting pattern must follow the same step each time."],
  practice:["Continue: 2, 4, 6, __, __.","Continue: 3, 6, 9, __, __.","Count four groups of five objects."],
  mcqs:[{q:"What comes next: 5, 10, 15, __?",options:["16","20","25"],answer:1,why:"Add 5 to 15 to get 20."},{q:"Which sequence counts in 2s?",options:["2, 4, 6, 8","1, 3, 6, 10","5, 10, 20, 25"],answer:0,why:"Each number increases by 2."}],
  summary:["Skip counting uses equal steps.","Add 2, 3 or 5 each time.","Equal groups make skip counting easier."]
 },
 "Addition and subtraction stories":{
  title:"Addition and subtraction stories",objectives:["Recognise when a story asks us to join groups","Recognise when a story asks us to take away","Represent a story using pictures or counters"],
  explanation:"A number story describes something that happens to objects. Addition joins groups or tells how many there are altogether. Subtraction takes away or finds how many are left. Pictures and counters help us show what happens in the story.",
  definitions:[["Addition","Putting groups together to find the total."],["Subtraction","Taking away or finding the difference."],["Total","The whole amount after groups are joined."]],
  breakdown:["Read the story and identify what happens first.","If more objects are joined, use addition.","If objects are taken away, use subtraction.","Draw the objects or use counters, then count the answer."],
  example:"Amina has 4 pencils. Her teacher gives her 3 more. The groups join, so add: 4 + 3 = 7 pencils.",
  misconceptions:["Do not choose an operation only because you see a certain word; understand what happens in the story.","The answer should match the question and include the correct object or unit."],
  practice:["Ali has 5 marbles and gets 2 more. How many does he have?","There are 9 birds and 3 fly away. How many remain?","Draw a story that joins 6 objects and 2 objects."],
  mcqs:[{q:"Sara has 3 books and buys 2 more. Which operation is needed?",options:["Addition","Subtraction","Counting backwards"],answer:0,why:"The new books join the first group."},{q:"There are 8 balloons and 2 burst. Which operation is needed?",options:["Addition","Subtraction","Skip counting"],answer:1,why:"Some balloons are taken away."}],
  summary:["Addition joins groups.","Subtraction takes away or compares.","Pictures and counters can show a number story."]
 },
 "Addition to 20":{
  title:"Addition to 20",objectives:["Add two numbers with a total up to 20","Use counters, pictures and number lines","Use known number pairs to add mentally"],
  explanation:"Addition means putting amounts together. The plus sign (+) tells us to add. The answer is called the sum. We can use counters, fingers, pictures or a number line to find the total.",
  definitions:[["Addend","A number that is being added."],["Plus sign (+)","The symbol that tells us to add."],["Sum","The answer to an addition question."]],
  breakdown:["Start with the first number.","Count on by the second number.","On a number line, move to the right for each step.","Check by using counters or reversing the order of the addends."],
  example:"For 8 + 5, start at 8 and count on five steps: 9, 10, 11, 12, 13. The sum is 13.",
  misconceptions:["Do not start counting from the starting number again; count on from the next number.","Adding zero does not change a number."],
  practice:["Calculate 6 + 4.","Calculate 9 + 7.","Use a number line to solve 12 + 3."],
  mcqs:[{q:"What is 7 + 5?",options:["11","12","13"],answer:1,why:"Seven plus five equals twelve."},{q:"What is 10 + 0?",options:["0","1","10"],answer:2,why:"Adding zero leaves the number unchanged."}],
  summary:["Addition joins amounts.","Count on to find the sum.","The plus sign means add."]
 },
 "Subtraction to 20 and mental strategies":{
  title:"Subtraction to 20 and mental strategies",objectives:["Subtract numbers within 20","Use taking away and counting back","Solve simple subtraction mentally"],
  explanation:"Subtraction means taking one amount away from another or finding how many more one amount has than another. The minus sign (−) tells us to subtract. We can use counters, pictures or a number line to find the difference.",
  definitions:[["Minus sign (−)","The symbol that tells us to subtract."],["Difference","The answer to a subtraction question."],["Count back","Move backwards along the number line to subtract."]],
  breakdown:["Begin with the first number.","Take away the number shown after the minus sign.","On a number line, move left to count back.","For mental subtraction, use a known number pair or count back carefully."],
  example:"For 14 − 5, start at 14 and count back five steps: 13, 12, 11, 10, 9. The answer is 9.",
  misconceptions:["Subtraction order matters: 8 − 3 is not the same as 3 − 8 at this level.","Do not count the starting number as the first step when counting back."],
  practice:["Calculate 9 − 4.","Calculate 16 − 7.","Find the missing number: 12 − __ = 8."],
  mcqs:[{q:"What is 13 − 4?",options:["8","9","10"],answer:1,why:"Counting back four steps from 13 gives 9."},{q:"What is 17 − 0?",options:["0","16","17"],answer:2,why:"Taking away zero leaves 17."}],
  summary:["Subtraction takes away or compares.","Count back to find the difference.","The minus sign means subtract."]
 },
 "Pakistani coins and notes up to Rs.100":{
  title:"Pakistani coins and notes up to Rs.100",objectives:["Recognise common Pakistani currency coins and notes","Find the total value of a small group of coins or notes","Make the same amount in different ways"],
  explanation:"Money is used to buy and sell things. Pakistani currency is called the rupee and is written as Rs. Coins and notes can have different values. We can add their values to find the total amount.",
  definitions:[["Currency","The money used in a country."],["Rupee","The basic unit of Pakistani currency."],["Value","The amount of money a coin or note represents."],["Total","The amount after values are added together."]],
  breakdown:["Look at the number printed on a coin or note to identify its value.","Add the values of coins or notes to find the total.","Different combinations can make the same amount.","Use play money for classroom practice; real money should be handled with an adult's guidance."],
  example:"A Rs.10 note and a Rs.5 coin have a total value of Rs.15 because 10 + 5 = 15.",
  misconceptions:["The size of a coin does not tell its value; read the printed amount.","Two different combinations can have the same total value."],
  practice:["Find the total of Rs.10 and Rs.2.","Show two different ways to make Rs.20 using play money.","A toy costs Rs.12. You pay Rs.15. How much change should you receive?"],
  mcqs:[{q:"What is the total of Rs.10 and Rs.5?",options:["Rs.12","Rs.15","Rs.20"],answer:1,why:"10 + 5 = 15."},{q:"Which amount is equal to Rs.20?",options:["Rs.10 + Rs.10","Rs.5 + Rs.5","Rs.10 + Rs.5"],answer:0,why:"10 + 10 = 20."}],
  summary:["Pakistani money is measured in rupees.","Read the value printed on each coin or note.","Add values to find the total."]
 },
 "Comparing length and mass":{
  title:"Comparing length and mass",objectives:["Compare objects by length","Compare objects by mass","Use words such as longer, shorter, heavier and lighter"],
  explanation:"Length tells us how long or tall an object is. Mass tells us how heavy an object is. We can compare two objects by placing them side by side or by carefully lifting them. At this stage, we focus on direct comparison rather than measuring with standard units.",
  definitions:[["Length","How long or tall an object is."],["Mass","How heavy an object is."],["Longer","Having more length than another object."],["Heavier","Having more mass than another object."]],
  breakdown:["Line up two objects at the same starting point to compare length.","The object that reaches farther is longer.","Carefully compare two safe objects by lifting them to decide which is heavier.","Arrange several objects from shortest to longest or lightest to heaviest."],
  example:"Place two pencils with their ends together. If the blue pencil reaches farther, it is longer than the red pencil.",
  misconceptions:["A larger-looking object is not always heavier.","To compare length fairly, line up both objects at the same starting point."],
  practice:["Compare a book and a pencil by length.","Name one classroom object that is heavier than an eraser.","Arrange three pencils from shortest to longest."],
  mcqs:[{q:"Which word describes how heavy an object is?",options:["Length","Mass","Time"],answer:1,why:"Mass tells us how heavy an object is."},{q:"How should you compare the length of two pencils?",options:["Line up one end","Hold them far apart","Compare their colours"],answer:0,why:"Starting from the same point makes the comparison fair."}],
  summary:["Length describes how long or tall something is.","Mass describes how heavy something is.","Compare objects fairly by lining them up or using a safe balance."]
 },
 "Telling time to the hour":{
  title:"Telling time to the hour",objectives:["Recognise the hour hand and minute hand","Read o'clock time on an analogue clock","Match an analogue clock to a digital time"],
  explanation:"A clock helps us know the time. An analogue clock has a short hand and a long hand. When the long minute hand points to 12, the time is an exact hour, or 'o'clock'. The short hour hand points to the hour number.",
  definitions:[["Clock","A tool that shows time."],["Hour hand","The short hand that points to the hour."],["Minute hand","The long hand that shows minutes."],["O'clock","An exact hour when the minute hand points to 12."]],
  breakdown:["Find the number 12 at the top of the clock.","When the long hand points to 12, look at the short hand.","If the short hand points to 3, the time is 3 o'clock.","Digital time shows the hour followed by :00, such as 3:00."],
  example:"If the minute hand points to 12 and the hour hand points to 7, the time is 7 o'clock, written 7:00.",
  misconceptions:["The short hand shows the hour; the long hand shows minutes.","When the long hand points to 12, it does not mean the time is 12 o'clock unless the short hand also points to 12."],
  practice:["Draw a clock showing 4 o'clock.","Write the digital time for 9 o'clock.","What does the long hand point to at an exact hour?"],
  mcqs:[{q:"At an exact hour, where does the minute hand point?",options:["3","6","12"],answer:2,why:"The minute hand points to 12 at o'clock."},{q:"Which hand is usually shorter?",options:["Hour hand","Minute hand","Both are always equal"],answer:0,why:"The hour hand is the shorter hand."}],
  summary:["The short hand shows the hour.","The long hand points to 12 at an exact hour.","Write o'clock times with :00."]
 },
 "Days of the week and daily routines":{
  title:"Days of the week and daily routines",objectives:["Name the seven days in order","Identify the day before and after a given day","Relate daily activities to familiar times and days"],
  explanation:"A week has seven days. The days follow the same order again and again. We use days to plan school, play, rest and other activities. A daily routine is a set of activities we usually do during a day.",
  definitions:[["Week","A period of seven days."],["Day","A period of time in the weekly calendar."],["Routine","Activities that are done regularly."],["Calendar","A chart that shows days, weeks and months."]],
  breakdown:["Say the days in order: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday and Sunday.","After Sunday, the next day is Monday again.","School days and weekend days can be part of a weekly routine.","Use morning, afternoon and evening to describe when activities happen."],
  example:"If today is Tuesday, tomorrow is Wednesday and yesterday was Monday.",
  misconceptions:["A week has seven days, not five; five may be school days in some routines.","The order of days stays the same even when a new week begins."],
  practice:["Write all seven days in order.","Which day comes after Thursday?","Name one activity you usually do in the morning."],
  mcqs:[{q:"How many days are in a week?",options:["5","7","10"],answer:1,why:"A week has seven days."},{q:"Which day comes after Saturday?",options:["Friday","Sunday","Monday"],answer:1,why:"Sunday follows Saturday."}],
  summary:["There are seven days in a week.","Days follow a fixed order.","Daily routines help us organise activities."]
 },
 "Position and directions":{
  title:"Position and directions",objectives:["Describe where an object is","Use inside, outside, above, below, near and far","Give and follow simple left/right and forward/backward directions"],
  explanation:"Position words tell us where something is. Direction words tell us how to move from one place to another. We can use these words to describe objects around us and to follow simple instructions.",
  definitions:[["Position","The place where an object is."],["Direction","The way to move."],["Above","At a higher place than something else."],["Below","At a lower place than something else."],["Near","A short distance away."],["Far","A long distance away."]],
  breakdown:["Place a book above a desk or below a chair and describe its position.","Put a pencil inside a box, then outside it.","Use left and right to describe sides of your body or a page.","Follow a simple path by moving forward and backward."],
  example:"If a ball is under a table, we can say the ball is below the table.",
  misconceptions:["Left and right depend on which way you are facing.","Near and far describe distance, not the size of an object."],
  practice:["Draw a bird above a tree.","Place a toy inside a box and describe its position.","Give a partner two simple directions using left or right."],
  mcqs:[{q:"If a book is on top of a shelf, it is:",options:["Below the shelf","Above the shelf","Inside the shelf"],answer:1,why:"On top means above."},{q:"Which word tells us to move in the direction opposite to forward?",options:["Backward","Near","Outside"],answer:0,why:"Backward is the opposite direction to forward."}],
  summary:["Position words tell where an object is.","Direction words tell how to move.","Use clear words such as above, below, left and right."]
 },
 "Identifying and sorting 2-D shapes":{
  title:"Identifying and sorting 2-D shapes",objectives:["Name a square, rectangle, circle and triangle","Describe sides and corners","Sort shapes by their features and extend simple patterns"],
  explanation:"A 2-D shape is a flat shape. We can draw it on paper. Common 2-D shapes include squares, rectangles, circles and triangles. Shapes can be sorted by their sides, corners and curved edges.",
  definitions:[["2-D shape","A flat shape with length and width."],["Side","A straight edge of a shape."],["Corner","The point where two sides meet."],["Circle","A round flat shape with no straight sides or corners."],["Triangle","A shape with three straight sides."]],
  breakdown:["A triangle has three sides and three corners.","A square has four equal sides and four corners.","A rectangle has four sides and four corners; opposite sides are equal.","A circle is round and has no corners.","Look for shapes in familiar objects such as windows, signs and plates."],
  example:"A square window has four equal sides. A round plate looks like a circle.",
  misconceptions:["A square and a rectangle both have four sides, but a square has all four sides equal.","A circle has no straight sides and no corners."],
  practice:["Draw one triangle and one circle.","Count the corners of a rectangle.","Find two objects that look like squares."],
  mcqs:[{q:"How many sides does a triangle have?",options:["2","3","4"],answer:1,why:"A triangle has three sides."},{q:"Which shape has no corners?",options:["Square","Triangle","Circle"],answer:2,why:"A circle has no corners."}],
  summary:["2-D shapes are flat.","Count sides and corners to describe shapes.","Sort shapes by their features."]
 }
 };
 const pack={};
 Object.entries(lessons).forEach(([topic,lesson])=>pack["Class 1::Federal Board (FBISE)::Mathematics::"+topic]={...base,...lesson});
 window.MINDORA_SCHOOL_LESSONS=Object.assign(window.MINDORA_SCHOOL_LESSONS||{},pack);
})();