/* SOFTWARE PAGES (Task 1)
   Each page starts with page("software", { ... }). To add one, copy an existing page,
   give it a new id, and change the words and code. The README explains each part.
   Put inline code in backticks inside normal "quoted" text, e.g. "Use `while` here". */

/* ---------- Plan ---------- */
page("software", {
  id: "requirements", group: "Plan", title: "Find the inputs, processes and outputs",
  words: "analysis functional requirements purpose ipo",
  intro: "Before you code, pull the functional requirements out of the problem: what goes in, what the program works out, and what comes out.",
  guide: `
<h2>Example problem</h2>
<p>A climbing centre wants a program for group bookings. The user enters the number of climbers, which must be from 1 to 12. The program works out the total cost at £8.50 each and displays it.</p>
<table><thead><tr><th>Type</th><th>Requirement</th><th>How you can tell</th></tr></thead><tbody>
<tr><td>Input</td><td>Number of climbers</td><td>The user types it in</td></tr>
<tr><td>Process</td><td>Check that the number of climbers is from 1 to 12</td><td>The program has to decide something</td></tr>
<tr><td>Process</td><td>Calculate the total cost</td><td>The program works it out</td></tr>
<tr><td>Output</td><td>Total cost</td><td>The user sees it on screen</td></tr>
</tbody></table>
<h2>How to spot each one</h2>
<ul><li><b>Inputs:</b> look for “enter”, “type” or “ask for”.</li>
<li><b>Processes:</b> look for “calculate”, “count”, “check”, “must be” or “decide”. Start your answer with a verb.</li>
<li><b>Outputs:</b> look for “display”, “show” or “print”.</li></ul>`,
  watch: ["The price, £8.50, is not an input here. The user never types it, so it is a fixed value in the program.",
          "Validation counts as a process. It is easy to miss."],
  task: "A cinema program asks for a customer's age and displays the ticket price. Under 16s pay £5 and everyone else pays £9. List the input, process and output.",
  answerText: "Input: age. Process: decide the ticket price using the age. Output: ticket price."
});

page("software", {
  id: "design", group: "Plan", title: "Turn a design into code",
  words: "pseudocode structure diagram flowchart refinement algorithm design",
  intro: "You may be given a design and asked to write the program, or be asked to write the design. Work through it one step at a time, and keep the order the same.",
  guide: `
<h2>Design in pseudocode</h2>
<pre class="plain">1. Get the number of climbers from the user
2. Calculate the total cost
3. Display the total cost

Refine step 1
1.1 Ask the user for the number of climbers
1.2 While the number is less than 1 or more than 12
1.3     Display an error message
1.4     Ask the user for the number again
1.5 End while</pre>
<p>The numbered lines at the top are the main steps. A <b>refinement</b> breaks one of them into detail.</p>
<h2>Design symbols</h2>
<table><thead><tr><th>Meaning</th><th>Flowchart</th><th>Structure diagram</th></tr></thead><tbody>
<tr><td>Process</td><td>Rectangle</td><td>Rectangle</td></tr>
<tr><td>Decision or selection</td><td>Diamond</td><td>Hexagon</td></tr>
<tr><td>Loop</td><td>Diamond with a line going back up</td><td>Rounded box (both ends curved)</td></tr>
<tr><td>Input or output</td><td>Parallelogram</td><td>Rectangle</td></tr>
</tbody></table>
<h2>The same design as a program</h2>`,
  code: String.raw`# 1. Get the number of climbers from the user
climbers = int(input("How many climbers? "))
while climbers < 1 or climbers > 12:
    print("Enter a number from 1 to 12")
    climbers = int(input("How many climbers? "))

# 2. Calculate the total cost
totalCost = climbers * 8.50

# 3. Display the total cost
print("Total cost: £", totalCost)`,
  notes: [[1, "Copying the main steps in as comments keeps you on track."],
          [3, "“While” in the design becomes `while` in Python."],
          [8, "One step in the design can be one line of code."]],
  watch: ["If you are asked to design one part, design only that part. You do not need the whole program.",
          "If a design is supplied, follow it. Tick off each line as you code it."],
  task: "Add a step to the design and the program: groups of 10 or more get £5 off the total.",
  answer: String.raw`climbers = int(input("How many climbers? "))
while climbers < 1 or climbers > 12:
    print("Enter a number from 1 to 12")
    climbers = int(input("How many climbers? "))

totalCost = climbers * 8.50
if climbers >= 10:
    totalCost = totalCost - 5

print("Total cost: £", totalCost)`
});

/* ---------- Basics ---------- */
page("software", {
  id: "variables", group: "Basics", title: "Store values in variables",
  words: "data types string integer real float boolean character assignment variable",
  intro: "A variable is a named place to keep a value. Every value has a data type.",
  code: String.raw`dogName = "Skye"
size = "M"
age = 4
weight = 18.5
vaccinated = True

print(dogName)
print(weight)
print(vaccinated)`,
  notes: [[1, "**String:** text, always in quotes."],
          [2, "**Character:** one letter, number or symbol. Python stores it as a string."],
          [3, "**Integer:** a whole number, with no quotes."],
          [4, "**Real:** a number with a decimal point. Python calls it a float."],
          [5, "**Boolean:** `True` or `False`, with a capital letter."]],
  watch: ["Use names that say what is stored. `weight` is better than `w`.",
          "`\"4\"` in quotes is a string, so you cannot do arithmetic with it."],
  task: "Create variables for a book: its title, number of pages, price, and whether it is on loan. Print all four.",
  answer: String.raw`bookTitle = "Island Walks"
pages = 212
price = 9.99
onLoan = False

print(bookTitle)
print(pages)
print(price)
print(onLoan)`
});

page("software", {
  id: "input", group: "Basics", title: "Ask the user for information",
  words: "input int float str convert keyboard",
  intro: "`input()` shows a message and waits for the user to type. It always gives you a string, so convert it if you need a number.",
  code: String.raw`owner = input("What is your name? ")
nights = int(input("How many nights? "))
weight = float(input("Weight of your dog in kg? "))

print("Name:", owner)
print("Nights:", nights)
print("Weight:", weight)`,
  notes: [[1, "Text needs no conversion."],
          [2, "`int()` turns the typed text into a whole number."],
          [3, "`float()` turns it into a real number, so 18.5 works."]],
  watch: ["Count the brackets. `int(input(\"...\"))` needs two at the end.",
          "Typing a word when the program expects `int()` causes an execution error and the program stops."],
  task: "Ask for a runner's name, age and best time in seconds (such as 12.8). Display them.",
  answer: String.raw`runner = input("Runner's name? ")
age = int(input("Age? "))
bestTime = float(input("Best time in seconds? "))

print("Runner:", runner)
print("Age:", age)
print("Best time:", bestTime)`
});

page("software", {
  id: "arithmetic", group: "Basics", title: "Do calculations",
  words: "arithmetic add subtract multiply divide power exponentiation maths operators",
  intro: "Store the answer to a calculation in a variable, then display the variable.",
  code: String.raw`length = 6
width = 4

area = length * width
fence = (length + width) * 2
half = area / 2
square = length ** 2

print("Area:", area)
print("Fence needed:", fence)
print("Half the area:", half)
print("Length squared:", square)`,
  notes: [[4, "`*` multiplies."],
          [5, "Brackets are worked out first, as in maths."],
          [6, "`/` divides. The answer is always a real number, so you see 12.0."],
          [7, "`**` means “to the power of”. This is exponentiation."]],
  watch: ["The variable goes on the left of `=` and the calculation goes on the right."],
  task: "A cube-shaped box has sides of 5 cm. Calculate its volume using `**`.",
  answer: String.raw`side = 5
volume = side ** 3
print("Volume:", volume, "cubic cm")`
});

page("software", {
  id: "output", group: "Basics", title: "Join text and variables together",
  words: "concatenation string join print display output message str",
  intro: "Joining strings with `+` is called concatenation. Numbers must be turned into strings first.",
  code: String.raw`firstName = "Isla"
surname = "Munro"
points = 37

fullName = firstName + " " + surname
message = fullName + " scored " + str(points) + " points"

print(message)
print(fullName, "scored", points, "points")`,
  notes: [[5, "`+` joins strings. The `\" \"` in the middle adds the space."],
          [6, "`str()` turns the number into text so that it can be joined."],
          [9, "Commas in `print()` also work. They add the spaces and convert numbers for you, but this is not concatenation."]],
  watch: ["`\"Score: \" + 37` causes an execution error. Use `str()` or a comma.",
          "Match the wording, spaces and punctuation of any output you are asked for."],
  task: "Make a username from the first name, the surname and a number, with no spaces. For example: IslaMunro37.",
  answer: String.raw`firstName = "Isla"
surname = "Munro"
number = 37

username = firstName + surname + str(number)
print(username)`
});

page("software", {
  id: "functions", group: "Basics", title: "Round, pick a random number or find a length",
  words: "predefined functions random round length len randint decimal places",
  intro: "Predefined functions are ready-made. You need three: `random`, `round` and `length`, which is `len()` in Python.",
  code: String.raw`import random

dice = random.randint(1, 6)
print("You rolled", dice)

average = 17 / 3
roundedAverage = round(average, 2)
print("Average:", roundedAverage)

postcode = "PA34 4DB"
characters = len(postcode)
print("Characters:", characters)`,
  notes: [[1, "Needed once, at the top, before you use `random`."],
          [3, "Gives a whole number from 1 to 6, including both 1 and 6."],
          [7, "The second number is how many decimal places you want."],
          [11, "`len()` counts every character, including spaces."]],
  watch: ["`round(average, 2)` on its own does nothing useful. Store the result or print it.",
          "`len()` works on strings and arrays, but not on numbers."],
  task: "Pick a random raffle ticket from 1 to 200 and display it. Then ask for the winner's name and display how many letters it has.",
  answer: String.raw`import random

ticket = random.randint(1, 200)
print("Winning ticket:", ticket)

winner = input("Winner's name? ")
print("Letters:", len(winner))`
});

/* ---------- Decisions ---------- */
page("software", {
  id: "if", group: "Decisions", title: "Choose between two options",
  words: "selection if else simple condition comparison operators",
  intro: "An `if` statement runs some code only when a condition is true. This is simple selection.",
  code: String.raw`height = int(input("Height in cm? "))

if height >= 120:
    print("You can go on the zip wire")
else:
    print("Sorry, you must be at least 120 cm")`,
  notes: [[3, "The condition. `>=` means “greater than or equal to”. The line ends with a colon."],
          [4, "Indented, so it runs only when the condition is true."],
          [5, "`else` covers every other case. It has no condition."]],
  guideAfter: `<h2>Comparison operators</h2>
<table><thead><tr><th>In Python</th><th>Meaning</th></tr></thead><tbody>
<tr><td><code>==</code></td><td>equal to</td></tr><tr><td><code>!=</code></td><td>not equal to (≠)</td></tr>
<tr><td><code>&lt;</code> and <code>&gt;</code></td><td>less than, greater than</td></tr>
<tr><td><code>&lt;=</code> and <code>&gt;=</code></td><td>less than or equal to (≤), greater than or equal to (≥)</td></tr></tbody></table>`,
  watch: ["One `=` stores a value. Two, `==`, compare values.",
          "“At least 120” includes 120, so use `>=`. “More than 120” does not, so use `>`."],
  task: "Ask for a test mark out of 40. Display “Pass” for 20 or more and “Resit” for any mark below 20.",
  answer: String.raw`mark = int(input("Mark out of 40? "))

if mark >= 20:
    print("Pass")
else:
    print("Resit")`
});

page("software", {
  id: "elif", group: "Decisions", title: "Choose from several options",
  words: "selection elif else if nested grade bands complex",
  intro: "Use `elif` (short for “else if”) when there are more than two outcomes. Python stops at the first condition that is true.",
  code: String.raw`weight = float(input("Parcel weight in kg? "))

if weight <= 2:
    price = 3.50
elif weight <= 10:
    price = 6.00
elif weight <= 20:
    price = 11.00
else:
    price = 25.00

print("Postage: £", price)`,
  notes: [[3, "Checked first."],
          [5, "Only reached when the weight is over 2, so you do not need to check that again."],
          [9, "Everything over 20 ends up here."],
          [12, "Not indented, so it runs whichever price was chosen."]],
  watch: ["Order matters. If `weight <= 20` came first, a 1 kg parcel would cost £11.",
          "Several separate `if` statements check every condition, even after one is true. Using `elif` is more efficient, which is a good point for your evaluation."],
  task: "Ask for a temperature. Display “Freezing” for 0 or below, “Cold” up to 10, “Mild” up to 20 and “Warm” above that.",
  answer: String.raw`temperature = int(input("Temperature? "))

if temperature <= 0:
    print("Freezing")
elif temperature <= 10:
    print("Cold")
elif temperature <= 20:
    print("Mild")
else:
    print("Warm")`
});

page("software", {
  id: "and-or-not", group: "Decisions", title: "Check two things at once",
  words: "and or not logical operators complex condition selection",
  intro: "Join conditions with `and`, `or` and `not`. This is complex selection.",
  code: String.raw`age = int(input("Age? "))
member = input("Are you a member? (yes/no) ")

if age >= 5 and age <= 15:
    print("Junior swimmer")

if age < 5 or age > 65:
    print("You swim for free")

if not member == "yes":
    print("Ask at reception about joining")`,
  notes: [[4, "`and`: both sides must be true. Use it for “between”."],
          [7, "`or`: at least one side must be true. Use it for “outside”."],
          [10, "`not` flips the answer. This line means “if they are not a member”."]],
  watch: ["Write the variable on both sides: `age >= 5 and age <= 15`, not `age >= 5 and <= 15`.",
          "`age < 5 and age > 65` can never be true. Nobody is both."],
  task: "A bus ticket is free for anyone under 22 or over 59. Ask for an age and display “Free” or “Pay the driver”.",
  answer: String.raw`age = int(input("Age? "))

if age < 22 or age > 59:
    print("Free")
else:
    print("Pay the driver")`
});

/* ---------- Loops ---------- */
page("software", {
  id: "fixed-loop", group: "Loops", title: "Repeat a set number of times",
  words: "fixed loop for range repetition iteration",
  intro: "Use a fixed loop when you know how many times to repeat before the loop starts.",
  code: String.raw`for lap in range(5):
    print("Lap", lap + 1)

print("Finished")`,
  notes: [[1, "Repeats 5 times. `lap` takes the values 0, 1, 2, 3 and 4."],
          [2, "Adding 1 makes the display start from 1 instead of 0."],
          [4, "Not indented, so it runs once, after the loop."]],
  watch: ["`range(5)` stops at 4, not 5.",
          "Indent everything you want repeated, and nothing else."],
  task: "Ask the user for 3 pet names, one at a time, using a fixed loop. Greet each pet as it is entered.",
  answer: String.raw`for counter in range(3):
    pet = input("Name of pet? ")
    print("Hello", pet)`
});

page("software", {
  id: "conditional-loop", group: "Loops", title: "Repeat until something changes",
  words: "conditional loop while repetition iteration until",
  intro: "Use a conditional loop when you do not know how many times it will repeat. It carries on while its condition is true.",
  code: String.raw`savings = 0
weeks = 0

while savings < 50:
    amount = int(input("How much did you save this week? £"))
    savings = savings + amount
    weeks = weeks + 1

print("You reached £50 in", weeks, "weeks")`,
  notes: [[1, "Give the variable a value before the loop tests it."],
          [4, "Tested before every repeat. When it is false, the loop ends."],
          [6, "Something inside the loop must change the condition, or it never ends."]],
  watch: ["If your program never stops, check that the variable in the `while` line changes inside the loop.",
          "The condition says when to keep going, not when to stop."],
  task: "Keep asking the user for a password until they type “heron”. Then display “Unlocked”.",
  answer: String.raw`password = input("Password? ")
while password != "heron":
    print("Wrong password")
    password = input("Password? ")

print("Unlocked")`
});

/* ---------- Arrays ---------- */
page("software", {
  id: "arrays", group: "Arrays", title: "Store a list of values in an array",
  words: "array list 1-d index element create",
  intro: "An array keeps several values of the same type under one name. Python uses a list. Each value has an index, starting from 0.",
  code: String.raw`islands = ["Arran", "Bute", "Mull", "Skye"]
ferryTimes = [55, 35, 46, 30]

print(islands[0])
print(islands[3])
print(ferryTimes[2])

ferryTimes[2] = 50
print(ferryTimes[2])`,
  notes: [[1, "An array of strings. Square brackets, with commas between the values."],
          [2, "An array of integers."],
          [4, "Index 0 is the first value, so this displays Arran."],
          [8, "Changes one value in the array."]],
  watch: ["Four values have indexes 0 to 3. `islands[4]` causes an execution error.",
          "Give arrays plural names, so it is clear that they hold more than one value."],
  task: "Create an array of five test marks. Display the first and the last.",
  answer: String.raw`marks = [14, 18, 11, 20, 16]
print("First:", marks[0])
print("Last:", marks[4])`
});

page("software", {
  id: "fill-array", group: "Arrays", title: "Fill an array from the keyboard",
  words: "array list input loop store several values",
  intro: "Create the array first, then use a fixed loop to put one value in each position.",
  code: String.raw`players = [""] * 4
goals = [0] * 4

for counter in range(4):
    players[counter] = input("Player's name? ")
    goals[counter] = int(input("Goals scored? "))

print(players)
print(goals)`,
  notes: [[1, "An array with 4 empty strings, ready to be filled."],
          [2, "An array with 4 zeros."],
          [5, "`counter` is 0, then 1, 2 and 3, so each name goes in the next position."]],
  watch: ["`players = input(...)` without `[counter]` replaces the whole array with one name.",
          "Make the array the right size first. With `[\"\"] * 4`, the loop must repeat 4 times."],
  task: "Fill an array with the temperature at noon for 3 days, then display the array.",
  answer: String.raw`temperatures = [0.0] * 3

for day in range(3):
    temperatures[day] = float(input("Temperature at noon? "))

print(temperatures)`
});

/* ---------- Standard algorithms ---------- */
page("software", {
  id: "input-validation", group: "Standard algorithms", title: "Keep asking until the input is valid",
  words: "input validation range check while conditional loop standard algorithm error message number",
  intro: "Input validation uses a conditional loop to ask again and again until the user enters something acceptable.",
  code: String.raw`nights = int(input("How many nights? (1 to 14) "))

while nights < 1 or nights > 14:
    print("Error: enter a number from 1 to 14")
    nights = int(input("How many nights? (1 to 14) "))

print("Booked for", nights, "nights")`,
  notes: [[1, "Ask once, before the loop."],
          [3, "The loop runs while the input is **wrong**. Use `or`, because it is wrong if it is too low or too high."],
          [4, "Tell the user what went wrong."],
          [5, "Ask again inside the loop, storing the answer in the same variable."],
          [7, "The program gets here only with a valid number."]],
  watch: ["Use `while`, never `if`. This is a common way to lose marks, in the design and in the code.",
          "`and` is wrong here. No number is below 1 and above 14 at once, so nothing would ever be rejected."],
  more: [{ title: "What goes wrong with an if statement",
    text: "Run this and enter 20, then 99. The `if` checks only once, so the second mistake gets through.",
    code: String.raw`nights = int(input("How many nights? (1 to 14) "))

if nights < 1 or nights > 14:
    print("Error: enter a number from 1 to 14")
    nights = int(input("How many nights? (1 to 14) "))

print("Booked for", nights, "nights")` }],
  task: "Ask for a month number from 1 to 12. Keep asking until it is valid, then display it.",
  answer: String.raw`month = int(input("Month number? "))

while month < 1 or month > 12:
    print("Error: enter a number from 1 to 12")
    month = int(input("Month number? "))

print("Month", month)`
});

page("software", {
  id: "text-validation", group: "Standard algorithms", title: "Check that text is valid",
  words: "input validation length check restricted choice string yes no while len standard algorithm",
  intro: "The same algorithm works for text. Only the condition changes.",
  code: String.raw`size = input("Dog size? (S, M or L) ")
while size != "S" and size != "M" and size != "L":
    print("Error: type S, M or L")
    size = input("Dog size? (S, M or L) ")

code = input("6-character booking code? ")
while len(code) != 6:
    print("Error: the code must have 6 characters")
    code = input("6-character booking code? ")

print("Thank you. Size", size, "and code", code)`,
  notes: [[2, "**Restricted choice.** It is invalid when it is not S **and** not M **and** not L."],
          [7, "**Length check.** `len()` counts the characters."]],
  watch: ["For a list of choices use `!=` with `and`. For a range of numbers use `<` and `>` with `or`.",
          "Capital letters matter. “s” is not the same as “S”."],
  task: "Ask for a surname and make sure that it is not left blank. A blank string has a length of 0.",
  answer: String.raw`surname = input("Surname? ")

while len(surname) == 0:
    print("Error: you must enter a surname")
    surname = input("Surname? ")

print("Hello", surname)`
});

page("software", {
  id: "running-total", group: "Standard algorithms", title: "Add up values as you go",
  words: "running total within a loop sum add standard algorithm average",
  intro: "A running total starts at 0. Each time round the loop, the new value is added to it.",
  code: String.raw`total = 0

for counter in range(4):
    distance = float(input("Distance walked today in km? "))
    total = total + distance

print("Total distance:", total, "km")
print("Average per day:", total / 4, "km")`,
  notes: [[1, "Set the total to 0 **before** the loop."],
          [5, "New total = old total + new value. This line goes **inside** the loop."],
          [7, "Display the total **after** the loop, when it is complete."]],
  watch: ["If `total = 0` is inside the loop, it is reset every time and you get only the last value.",
          "If `print` is indented, you see the total four times instead of once."],
  task: "Ask for the price of 3 items in a shop and display the total cost.",
  answer: String.raw`totalCost = 0

for item in range(3):
    price = float(input("Price? £"))
    totalCost = totalCost + price

print("Total cost: £", round(totalCost, 2))`
});

page("software", {
  id: "traverse", group: "Standard algorithms", title: "Go through every value in an array",
  words: "traverse traversing 1-d array standard algorithm loop display each",
  intro: "Traversing an array means visiting each value in turn, from the first to the last, using a fixed loop.",
  code: String.raw`birds = ["Puffin", "Gannet", "Osprey", "Heron"]

for index in range(len(birds)):
    print(birds[index])`,
  notes: [[3, "`len(birds)` is 4, so the loop repeats once for each value. It still works if you add more birds."],
          [4, "`index` picks out one value at a time."]],
  watch: ["Display `birds[index]`, not `birds`. Without the index, you print the whole array every time.",
          "If you need to display several values, you need a loop."],
  task: "Display each bird with its position in front, such as “1 Puffin”.",
  answer: String.raw`birds = ["Puffin", "Gannet", "Osprey", "Heron"]

for index in range(len(birds)):
    print(index + 1, birds[index])`
});

/* ---------- Combine ---------- */
page("software", {
  id: "array-total", group: "Combine ideas", title: "Find the total and average of an array",
  words: "running total array average traverse mean round",
  intro: "This combines two standard algorithms: traverse the array and keep a running total.",
  code: String.raw`rainfall = [12.5, 3.0, 0.0, 8.2, 21.4]
total = 0

for index in range(len(rainfall)):
    total = total + rainfall[index]

average = total / len(rainfall)
print("Total rainfall:", round(total, 1), "mm")
print("Average:", round(average, 1), "mm")`,
  notes: [[2, "Start the running total at 0."],
          [5, "Add the value at this position to the total."],
          [7, "Work out the average after the loop, when the total is complete."]],
  watch: ["Divide by `len(rainfall)` instead of typing 5. The program then still works if the array changes."],
  task: "Make an array of 4 quiz scores. Display the total and the average, rounded to 2 decimal places.",
  answer: String.raw`scores = [7, 9, 6, 10]
total = 0

for index in range(len(scores)):
    total = total + scores[index]

average = total / len(scores)
print("Total:", total)
print("Average:", round(average, 2))`
});

page("software", {
  id: "array-decision", group: "Combine ideas", title: "Pick out or count values in an array",
  words: "traverse array if selection count counter parallel arrays search",
  intro: "Put an `if` inside the loop to act on only some of the values. Two arrays can be used together when their positions match.",
  code: String.raw`boats = ["Kestrel", "Otter", "Merlin", "Tern"]
seats = [12, 4, 30, 8]
count = 0

for index in range(len(boats)):
    if seats[index] >= 10:
        print(boats[index], "has", seats[index], "seats")
        count = count + 1

print(count, "boats are big enough")`,
  notes: [[2, "Position 0 in `seats` belongs to position 0 in `boats`, and so on."],
          [3, "A counter starts at 0, like a running total."],
          [6, "Tests one value each time round the loop."],
          [8, "Adds 1 only when the condition is true. Look at the indentation."]],
  watch: ["There are two levels of indentation: one for the loop and one more for the `if`.",
          "A counter adds 1. A running total adds the value."],
  task: "Using the same arrays, display and count the boats with fewer than 10 seats.",
  answer: String.raw`boats = ["Kestrel", "Otter", "Merlin", "Tern"]
seats = [12, 4, 30, 8]
count = 0

for index in range(len(boats)):
    if seats[index] < 10:
        print(boats[index], "has", seats[index], "seats")
        count = count + 1

print(count, "small boats")`
});

/* ---------- Test and evaluate ---------- */
page("software", {
  id: "test-table", group: "Test and evaluate", title: "Write a test table",
  words: "testing normal extreme exceptional test data expected result actual",
  intro: "Work out what should happen before you run the program, then compare it with what does happen.",
  guide: `
<h2>Three types of test data</h2>
<p>These examples are for a program that accepts a number of nights from 1 to 14.</p>
<table><thead><tr><th>Type</th><th>What it means</th><th>Examples</th></tr></thead><tbody>
<tr><td>Normal</td><td>Sensible values inside the range</td><td>5, 9</td></tr>
<tr><td>Extreme</td><td>The values at the very edge of the range, which should be accepted</td><td>1, 14</td></tr>
<tr><td>Exceptional</td><td>Values that should be rejected</td><td>0, 15, −3</td></tr></tbody></table>
<h2>Example test table</h2>
<table><thead><tr><th>Type</th><th>Input</th><th>Expected result</th><th>Actual result</th></tr></thead><tbody>
<tr><td>Normal</td><td>5</td><td>Booked for 5 nights</td><td>Booked for 5 nights</td></tr>
<tr><td>Extreme</td><td>14</td><td>Booked for 14 nights</td><td>Booked for 14 nights</td></tr>
<tr><td>Exceptional</td><td>15</td><td>Error: enter a number from 1 to 14</td><td>Error: enter a number from 1 to 14</td></tr></tbody></table>
<p>Try these on <a href="#input-validation">Keep asking until the input is valid</a>.</p>`,
  watch: ["Work out expected results from the problem, not by running your program. If the program is wrong, you would copy its mistake.",
          "Write the exact output, including the words around a number.",
          "0 and 15 are exceptional, not extreme. Extreme data is still valid."],
  task: "A program accepts a mark from 0 to 50. Give one normal, two extreme and one exceptional value.",
  answerText: "For example: normal 32, extreme 0 and 50, exceptional 51."
});

page("software", {
  id: "errors", group: "Test and evaluate", title: "Find out why your program is not working",
  words: "errors syntax execution runtime logic debug bug fix crash",
  intro: "There are three types of error. Run each program below, then fix it.",
  guide: `<table><thead><tr><th>Type</th><th>What happens</th></tr></thead><tbody>
<tr><td>Syntax</td><td>The code breaks the rules of Python, so it does not start</td></tr>
<tr><td>Execution</td><td>The program starts, then stops with an error while it is running</td></tr>
<tr><td>Logic</td><td>The program runs to the end but gives the wrong result</td></tr></tbody></table>`,
  more: [
    { title: "Syntax error", text: "Something is missing on line 3.", broken: true,
      code: String.raw`mark = 25

if mark >= 20
    print("Pass")` },
    { title: "Execution error", text: "The array has 3 values. How many times does the loop repeat?", broken: true,
      code: String.raw`trees = ["Oak", "Rowan", "Birch"]

for index in range(4):
    print(trees[index])` },
    { title: "Logic error", text: "The average of 10 and 20 should be 15. Which part is worked out first?",
      code: String.raw`first = 10
second = 20

average = first + second / 2
print("Average:", average)` }],
  watch: ["The line number in a syntax error is where Python got stuck. The mistake is often on the line above.",
          "Error messages here may be worded differently from the ones in your own Python editor."],
  task: "Fix all three programs.",
  answerText: "Syntax: add a colon at the end of line 3. Execution: use range(3) or, better, range(len(trees)). Logic: use brackets, (first + second) / 2."
});

page("software", {
  id: "readable", group: "Test and evaluate", title: "Make your code easy to read",
  words: "readability comments internal commentary meaningful identifiers indentation white space",
  intro: "Readable code is easier to fix and change. There are four things to check.",
  code: String.raw`# Work out the cost of a group climbing session
PRICE = 8.50

# Get the size of the group
climbers = int(input("How many climbers? "))

# Larger groups get money off
totalCost = climbers * PRICE
if climbers >= 10:
    totalCost = totalCost - 5

print("Total cost: £", totalCost)`,
  notes: [[1, "**Internal commentary:** comments that explain what a section does."],
          [3, "**White space:** blank lines separate the sections."],
          [8, "**Meaningful identifiers:** `totalCost` says what it stores. `x` would not."],
          [10, "**Indentation:** shows which lines belong to the `if`."]],
  watch: ["Comment on why or what, not on every line. `# add 1 to count` tells nobody anything new."],
  task: "Rewrite this so that it is readable: `a=6`, `b=4.25`, `c=a*b`, `print(c)`. It works out the cost of 6 sandwiches.",
  answer: String.raw`# Work out the cost of a sandwich order
sandwiches = 6
price = 4.25

totalCost = sandwiches * price
print("Total cost: £", totalCost)`
});

page("software", {
  id: "evaluate-code", group: "Test and evaluate", title: "Evaluate your program",
  words: "evaluation fitness for purpose efficient robust robustness readability constructs",
  intro: "Write about your own program. Name a variable, a line or a loop from it every time. A general answer that could be about anyone's program does not get the marks.",
  guide: `
<h2>What each word means</h2>
<table><thead><tr><th>Word</th><th>Question to answer</th><th>Where to look in your code</th></tr></thead><tbody>
<tr><td>Fit for purpose</td><td>Does it do everything it was asked to do?</td><td>Check each functional requirement</td></tr>
<tr><td>Efficient</td><td>Does it avoid repeated code and wasted steps?</td><td>Loops, arrays, <code>elif</code></td></tr>
<tr><td>Robust</td><td>Does it cope with bad input without crashing?</td><td>Input validation</td></tr>
<tr><td>Readable</td><td>Could someone else follow it?</td><td>Names, comments, indentation, white space</td></tr></tbody></table>
<h2>Too general, and better</h2>
<p>The better answers are about the boats program in <a href="#array-decision">Pick out or count values in an array</a> and the kennel program in <a href="#input-validation">Keep asking until the input is valid</a>.</p>
<table><thead><tr><th>Too general</th><th>Better</th></tr></thead><tbody>
<tr><td>My code is efficient because I used a loop.</td><td>I used a fixed loop to check all 4 boats, so I wrote one <code>if</code> statement instead of four.</td></tr>
<tr><td>My code is robust because it works.</td><td>If the user enters 20 nights, the <code>while</code> loop shows an error and asks again until the number is from 1 to 14.</td></tr>
<tr><td>My code is readable because I used good names.</td><td>The array is called <code>seats</code>, so it is clear that it stores the number of seats on each boat.</td></tr></tbody></table>`,
  watch: ["You can say that something is not efficient or not robust, as long as you explain why. An honest weakness is a valid evaluation.",
          "Be careful with “it never crashes”. Typing a word when `int()` expects a number will still stop the program."],
  task: "Take any program on this site. Write one sentence on its efficiency and one on its robustness, naming a line of code in each.",
  answerText: "Check your sentences: could they be about a different program? If so, add a variable name, a line of code or an example value."
});
