/* HIGHER SOFTWARE PAGES
   Each page starts with page("software", { ... }). See code-library/README.md for what each part does. */
LIBRARY.hint = "Try “record”, “maximum” or “file”";
{
const WALKS = "Glen Rosa,Arran,9.5\nConic Hill,Balmaha,4\nFalls of Bruar,Perthshire,3.5\nWest Sands,St Andrews,5\nThe Cobbler,Arrochar,11.5\nCadzow Glen,Hamilton,2.5\n";

/* ---------- Plan ---------- */
page("software", {
  id: "requirements", group: "Plan", title: "Write the requirements of a program",
  words: "analysis purpose scope boundaries functional requirements inputs processes outputs assumptions",
  intro: "At Higher, say where each input comes from and what exactly is processed. Data that is read from a file is an input too.",
  guide: `
<h2>Example problem</h2>
<p>A walking club keeps the name, area and distance of 6 walks in a CSV file. It wants a program to display the longest walk, and to write the number of walks under 5 km to a text file.</p>
<table><thead><tr><th>Part</th><th>Example</th></tr></thead><tbody>
<tr><td>Purpose</td><td>To find the longest walk and count the walks under 5 km</td></tr>
<tr><td>Scope</td><td>The work to be handed over: a design, a tested program, a test plan with results, and an evaluation</td></tr>
<tr><td>Boundaries</td><td>The limits: the file holds exactly 6 walks, and the data in it is correct</td></tr>
<tr><td>Inputs</td><td>The name, area and distance of each walk, <b>read from the file</b></td></tr>
<tr><td>Processes</td><td>Find the longest walk. Count the walks under 5 km</td></tr>
<tr><td>Outputs</td><td>The name and distance of the longest walk, on screen. The count, written to a text file</td></tr></tbody></table>`,
  watch: ["Say that the data comes from the file. Leaving that out is a common way to lose a mark.",
          "Scope is what you will deliver. Boundaries are what the program will and will not do."],
  task: "A cinema stores film titles and running times in a file. The user enters a title and the program displays its running time. List the inputs, process and output.",
  answerText: "Inputs: film titles and running times from the file, and the title entered by the user. Process: search for the title. Output: the running time of that film."
});

page("software", {
  id: "data-flow", group: "Plan", title: "Show the data flow in a design",
  words: "top-level design data flow in out parameters structure diagram modular sub-programs",
  intro: "Data flow shows what each step needs (IN) and what it gives back (OUT). Every IN becomes a parameter, and every OUT becomes something returned.",
  guide: `
<h2>Top-level design with data flow</h2>
<table><thead><tr><th>Step</th><th>IN</th><th>OUT</th></tr></thead><tbody>
<tr><td>1. Read the walks from the file</td><td></td><td>names(), distances()</td></tr>
<tr><td>2. Find the position of the longest walk</td><td>distances()</td><td>position</td></tr>
<tr><td>3. Display the longest walk</td><td>names(), distances(), position</td><td></td></tr></tbody></table>
<h2>The same design as a structure diagram</h2>
${drawing(690, 190, "Walks program at the top, with three steps below it. Data passed in points down and data passed out points up.", [
  box(235, 10, 170, 40, "Walks program"), line("320,50 320,80 105,80 105,130"), line("320,50 320,130"), line("320,80 535,80 535,130"),
  box(20, 130, 170, 44, "Read the walks"), box(235, 130, 170, 44, "Find the longest"), box(450, 130, 170, 44, "Display the walk"),
label(113, 103, "OUT: names,", "start"), label(113, 121, "distances", "start"), label(328, 103, "IN: distances", "start"), label(328, 121, "OUT: position", "start"), label(543, 103, "IN: names,", "start"), label(543, 121, "distances, position", "start")])}
<h2>How it becomes code</h2>`,
  code: String.raw`def findLongest(distances):
    position = 0
    for index in range(1, len(distances)):
        if distances[index] > distances[position]:
            position = index
    return position


# Main program
distances = [9.5, 4.0, 3.5, 5.0]
position = findLongest(distances)
print("Longest walk is at position", position)`,
  notes: [[1, "IN: `distances` is the parameter."], [6, "OUT: `position` is returned."], [11, "The main program passes the array in and stores what comes back."]],
  watch: ["Pass in only what a step uses. Extra parameters in the data flow lose marks.",
          "The OUT of one step is often the IN of a step further down. Check that they match."],
  task: "Add step 4, “Count the walks under 5 km”. What goes in and what comes out?",
  answerText: "IN: distances(). OUT: count. The names are not needed, so they should not be passed in."
});

page("software", {
  id: "refine", group: "Plan", title: "Design an algorithm in pseudocode",
  words: "pseudocode refinement design algorithm step",
  intro: "Refine one step from the top-level design into enough detail that someone else could code it.",
  guide: `
<h2>Refining “Count the walks under 5 km”</h2>
<pre class="plain">4.1  Set count to 0
4.2  Start fixed loop for each distance in the array
4.3      If the current distance is less than 5 then
4.4          Add 1 to count
4.5      End if
4.6  End fixed loop
4.7  Return count</pre>
<h2>Check your design</h2>
<ul><li>Does every variable have a starting value?</li><li>Have you included <b>every</b> condition in the problem?</li>
<li>Does it say what is returned? It should match the OUT in the data flow.</li><li>Is there an “end” for every loop and every “if”?</li></ul>`,
  watch: ["Design only the step you are asked for.", "Missing one condition, or forgetting to return the result, is a common way to drop a mark."],
  task: "Refine a step that counts the walks from 5 km to 10 km, including both.",
  answerText: "Set count to 0. Loop for each distance. If the current distance >= 5 and the current distance <= 10 then add 1 to count. End if. End loop. Return count."
});

/* ---------- Sub-programs ---------- */
page("software", {
  id: "procedure", group: "Sub-programs", title: "Write a procedure with parameters",
  words: "procedure parameter passing formal actual argument def sub-program modular",
  intro: "A procedure carries out a task but does not return a value. Parameters pass data into it.",
  code: String.raw`def displayWalk(name, distance):
    print("Walk:", name)
    print("Distance:", distance, "km")


# Main program
walkName = "Glen Rosa"
walkDistance = 9.5
displayWalk(walkName, walkDistance)
displayWalk("Conic Hill", 4.0)`,
  notes: [[1, "**Formal parameters:** the names used inside the sub-program."],
          [9, "**Actual parameters:** the values passed in when you call it."],
          [10, "The same procedure, used again with different data."]],
  watch: ["The order matters. The first actual parameter goes to the first formal parameter.",
          "Defining a procedure does not run it. You have to call it.",
          "The names do not need to match. `walkName` is passed in and is called `name` inside."],
  task: "Write a procedure called `displayTicket` with two parameters, a film title and a price. Call it twice.",
  answer: String.raw`def displayTicket(title, price):
    print("Film:", title)
    print("Price: £" + str(price))


# Main program
displayTicket("Northern Lights", 7.5)
displayTicket("The Last Ferry", 5)`
});

page("software", {
  id: "function", group: "Sub-programs", title: "Write a function that returns a value",
  words: "function return value parameter def sub-program",
  intro: "A function works something out and returns the answer to the place where it was called.",
  code: String.raw`def calculateTime(distance, speed):
    hours = distance / speed
    return round(hours, 1)


# Main program
walkDistance = float(input("Distance in km? "))
walkTime = calculateTime(walkDistance, 4)
print("Time needed:", walkTime, "hours")`,
  notes: [[3, "Sends the answer back and ends the function."],
          [8, "Stores the returned value. Without `walkTime =` the answer would be lost."]],
  watch: ["Return the answer rather than printing it. The main program can then decide what to do with it.",
          "Put `return` after the loop, not inside it, unless you really want to stop early."],
  task: "Write a function that takes a price and a percentage discount and returns the new price.",
  answer: String.raw`def applyDiscount(price, percentage):
    newPrice = price - price * percentage / 100
    return round(newPrice, 2)


# Main program
salePrice = applyDiscount(40, 15)
print("Sale price: £" + str(salePrice))`
});

page("software", {
  id: "return-several", group: "Sub-programs", title: "Return more than one value",
  words: "function return multiple values two arrays",
  intro: "Use this when a step in your design has more than one OUT.",
  code: String.raw`def getWalker():
    name = input("Name? ")
    age = int(input("Age? "))
    return name, age


# Main program
walkerName, walkerAge = getWalker()
print(walkerName, "is", walkerAge)`,
  notes: [[4, "Return the values in order, with a comma between them."], [8, "Receive them in the same order."]],
  watch: ["If the order is different, the values end up in the wrong variables and Python gives no error.",
          "Receive every value that is returned, or the program stops with an error."],
  task: "Write a function that takes a number of minutes and returns the hours and the minutes left over. Use `//` and `%`.",
  answer: String.raw`def splitTime(totalMinutes):
    hours = totalMinutes // 60
    minutes = totalMinutes % 60
    return hours, minutes


# Main program
filmHours, filmMinutes = splitTime(135)
print(filmHours, "hours", filmMinutes, "minutes")`
});

page("software", {
  id: "valid-function", group: "Sub-programs", title: "Reuse input validation in a function",
  words: "input validation function reusable range while parameters",
  intro: "Put the National 5 algorithm in a function and you can use it for any range.",
  code: String.raw`def getValidNumber(prompt, minimum, maximum):
    number = int(input(prompt))
    while number < minimum or number > maximum:
        print("Error: enter a number from", minimum, "to", maximum)
        number = int(input(prompt))
    return number


# Main program
groupSize = getValidNumber("How many walkers? ", 1, 12)
month = getValidNumber("Which month? ", 1, 12)
print(groupSize, "walkers in month", month)`,
  notes: [[1, "The limits are parameters, so nothing is fixed inside the function."],
          [6, "Only a valid number can be returned."],
          [10, "One function, called twice. This is a good point for your evaluation."]],
  watch: ["Use `while`, not `if`, so that every attempt is checked."],
  task: "Use the same function to get a test mark from 0 to 60.",
  answer: String.raw`def getValidNumber(prompt, minimum, maximum):
    number = int(input(prompt))
    while number < minimum or number > maximum:
        print("Error: enter a number from", minimum, "to", maximum)
        number = int(input(prompt))
    return number


# Main program
mark = getValidNumber("Mark out of 60? ", 0, 60)
print("Mark:", mark)`
});

page("software", {
  id: "scope", group: "Sub-programs", title: "Use local and global variables",
  words: "scope local global variable",
  intro: "The scope of a variable is the part of the program where it can be used.",
  code: String.raw`def addBooking(places):
    remaining = places - 1
    print("Inside the function:", remaining)
    return remaining


# Main program
places = 20
places = addBooking(places)
print("In the main program:", places)`,
  notes: [[2, "**Local:** `remaining` exists only while the function runs."],
          [8, "**Global:** `places` is created in the main program."],
          [9, "The new value comes back because it is returned."]],
  more: [{ title: "Using a local variable outside its sub-program", text: "Run this. `remaining` does not exist in the main program.", broken: true,
    code: String.raw`def addBooking(places):
    remaining = places - 1


# Main program
addBooking(20)
print(remaining)` }],
  watch: ["Pass data in with parameters and out with `return`. This keeps each sub-program independent, so it is easier to test and reuse.",
          "Two sub-programs can each have a local variable called `total` without affecting one another."],
  task: "Fix the second program so that it displays 19.",
  answer: String.raw`def addBooking(places):
    remaining = places - 1
    return remaining


# Main program
remaining = addBooking(20)
print(remaining)`
});

/* ---------- Text and numbers ---------- */
page("software", {
  id: "substrings", group: "Text and numbers", title: "Take part of a string",
  words: "substring slice characters string index predefined function",
  intro: "A substring is part of a string. Give the first position you want and the one after the last.",
  code: String.raw`date = "14/08/2027"

day = date[0:2]
month = date[3:5]
year = date[6:10]
firstCharacter = date[0]

print(day, month, year)
print(firstCharacter)`,
  notes: [[3, "Positions 0 and 1. It stops **before** position 2."], [4, "Positions 3 and 4."], [6, "One position gives one character."]],
  watch: ["Count from 0, and include spaces and punctuation.", "A substring is still a string. Use `int(year)` before doing arithmetic."],
  task: "From the product code `GLA-2048-X`, take out the first three letters and the four-digit number.",
  answer: String.raw`productCode = "GLA-2048-X"

place = productCode[0:3]
number = int(productCode[4:8])

print(place)
print(number)`
});

page("software", {
  id: "ascii", group: "Text and numbers", title: "Convert between characters and ASCII",
  words: "ascii ord chr character code predefined function",
  intro: "`ord()` gives the ASCII code of a character. `chr()` gives the character for a code.",
  code: String.raw`code = ord("A")
print(code)

letter = chr(67)
print(letter)

choice = input("Pick a row from A to F: ")
row = ord(choice) - ord("A") + 1
print("That is row number", row)`,
  notes: [[1, "Capital A is 65."], [4, "67 is capital C."], [8, "The codes run in order, so subtracting the code for A gives a position."]],
  watch: ["`ord()` works on one character only.", "Capital and small letters have different codes: A is 65 and a is 97."],
  task: "Ask for a single character and say whether it is a capital letter. Their codes run from 65 to 90.",
  answer: String.raw`character = input("Type one character: ")
code = ord(character)

if code >= 65 and code <= 90:
    print("That is a capital letter")
else:
    print("That is not a capital letter")`
});

page("software", {
  id: "modulus", group: "Text and numbers", title: "Find a remainder or a whole number",
  words: "modulus mod remainder int floating-point to integer predefined function even odd",
  intro: "Modulus gives the remainder after dividing. `int()` cuts a real number down to a whole number.",
  code: String.raw`walkers = 29
minibusSeats = 8

fullMinibuses = int(walkers / minibusSeats)
leftOver = walkers % minibusSeats

print("Full minibuses:", fullMinibuses)
print("Walkers left over:", leftOver)

if walkers % 2 == 0:
    print("Everyone can walk in pairs")
else:
    print("One group of three is needed")`,
  notes: [[4, "29 / 8 is 3.625, and `int()` keeps only the 3."], [5, "`%` is modulus: 29 divided by 8 leaves 5."], [10, "An even number has no remainder when it is divided by 2."]],
  watch: ["`int()` does not round. `int(3.9)` is 3.", "`%` has nothing to do with percentages."],
  task: "Eggs are packed in boxes of 6. For 100 eggs, display how many full boxes there are and how many eggs are left.",
  answer: String.raw`eggs = 100

fullBoxes = int(eggs / 6)
leftOver = eggs % 6

print("Full boxes:", fullBoxes)
print("Eggs left:", leftOver)`
});

/* ---------- Data structures ---------- */
page("software", {
  id: "parallel-arrays", group: "Arrays and records", title: "Use parallel arrays with sub-programs",
  words: "parallel 1-d arrays index parameter passing",
  intro: "Parallel arrays hold related data. Position 2 in one array belongs with position 2 in the others.",
  code: String.raw`def displayWalks(names, distances):
    for index in range(len(names)):
        print(names[index], distances[index], "km")


# Main program
names = ["Glen Rosa", "Conic Hill", "West Sands"]
distances = [9.5, 4.0, 5.0]
displayWalks(names, distances)`,
  notes: [[1, "Whole arrays are passed in as parameters."], [3, "The same index is used for both arrays."], [9, "Pass the array name on its own, with no square brackets."]],
  watch: ["If you change the order of one array, the others must change in the same way or the data no longer matches."],
  task: "Add a third array of areas, pass it in, and display it as well.",
  answer: String.raw`def displayWalks(names, areas, distances):
    for index in range(len(names)):
        print(names[index], "in", areas[index], distances[index], "km")


# Main program
names = ["Glen Rosa", "Conic Hill", "West Sands"]
areas = ["Arran", "Balmaha", "St Andrews"]
distances = [9.5, 4.0, 5.0]
displayWalks(names, areas, distances)`
});

page("software", {
  id: "record", group: "Arrays and records", title: "Create a record",
  words: "record dataclass field structure data type",
  intro: "A record keeps related data of different types under one name. Each part is called a field.",
  code: String.raw`from dataclasses import dataclass


@dataclass
class Walk:
    name: str = ""
    area: str = ""
    distance: float = 0.0


# Main program
favourite = Walk("Glen Rosa", "Arran", 9.5)
print(favourite.name)

favourite.distance = 10.2
print(favourite.distance)`,
  notes: [[4, "Tells Python that this is a record."], [5, "The name of the record, starting with a capital letter."],
          [6, "A field: its name, its type and a starting value."], [12, "Creates one record. The values go in the same order as the fields."],
          [13, "Use a dot to get one field."]],
  watch: ["`Walk` is the design of the record. `favourite` is an actual record.", "Remember the `import` line at the top."],
  task: "Create a record structure for a song with a title, an artist and a length in seconds. Make one song and display its title and length.",
  answer: String.raw`from dataclasses import dataclass


@dataclass
class Song:
    title: str = ""
    artist: str = ""
    length: int = 0


# Main program
anthem = Song("Harbour Lights", "The Skerries", 214)
print(anthem.title)
print(anthem.length, "seconds")`
});

page("software", {
  id: "array-of-records", group: "Arrays and records", title: "Create an array of records",
  words: "array of records dataclass index field loop",
  intro: "An array of records holds many records in one structure. It replaces a set of parallel arrays.",
  code: String.raw`from dataclasses import dataclass


@dataclass
class Walk:
    name: str = ""
    distance: float = 0.0


# Main program
walks = [Walk() for index in range(3)]

for index in range(len(walks)):
    walks[index].name = input("Name of walk? ")
    walks[index].distance = float(input("Distance in km? "))

for index in range(len(walks)):
    print(walks[index].name, walks[index].distance, "km")`,
  notes: [[11, "Makes an array of 3 empty records, ready to be filled."], [14, "Array name, then the index, then a dot and the field."], [17, "Traverse it like any other array."]],
  watch: ["The index goes straight after the array: `walks[index].name`, not `walks.name[index]`.",
          "`walks` is the array. `walks[0]` is one record. `walks[0].name` is one field."],
  task: "Create an array of 2 records for pets, each with a name and an age. Fill it from the keyboard and display it.",
  answer: String.raw`from dataclasses import dataclass


@dataclass
class Pet:
    name: str = ""
    age: int = 0


# Main program
pets = [Pet() for index in range(2)]

for index in range(len(pets)):
    pets[index].name = input("Name? ")
    pets[index].age = int(input("Age? "))

for index in range(len(pets)):
    print(pets[index].name, "is", pets[index].age)`
});

/* ---------- Files ---------- */
page("software", {
  id: "read-arrays", group: "Files", title: "Read a CSV file into parallel arrays",
  words: "read file csv open close parallel arrays strip split sequential",
  intro: "In a CSV file, each line holds one set of data, with commas between the values.",
  files: { "walks.csv": WALKS },
  code: String.raw`def readWalks(filename, size):
    names = [""] * size
    areas = [""] * size
    distances = [0.0] * size
    file = open(filename, "r")
    for index in range(size):
        line = file.readline()
        fields = line.strip().split(",")
        names[index] = fields[0]
        areas[index] = fields[1]
        distances[index] = float(fields[2])
    file.close()
    return names, areas, distances


# Main program
names, areas, distances = readWalks("walks.csv", 6)
for index in range(len(names)):
    print(names[index], areas[index], distances[index])`,
  notes: [[2, "Arrays of the right size, ready to be filled."], [5, "`\"r\"` opens the file for reading."], [7, "Reads the next line as one string."],
          [8, "`strip()` removes the new line at the end. `split(\",\")` separates the values at the commas."],
          [11, "Everything in a file is text, so convert numbers."], [12, "Close the file when you have finished."], [13, "Return the arrays in the order shown in the data flow."]],
  watch: ["The data file must be in the same folder as your program, and the name must match exactly.",
          "The size must match the number of lines in the file.",
          "Close the file after the loop, not inside it."],
  task: "Change the program to display only the walks over 5 km.",
  answer: String.raw`def readWalks(filename, size):
    names = [""] * size
    areas = [""] * size
    distances = [0.0] * size
    file = open(filename, "r")
    for index in range(size):
        line = file.readline()
        fields = line.strip().split(",")
        names[index] = fields[0]
        areas[index] = fields[1]
        distances[index] = float(fields[2])
    file.close()
    return names, areas, distances


# Main program
names, areas, distances = readWalks("walks.csv", 6)
for index in range(len(names)):
    if distances[index] > 5:
        print(names[index], distances[index], "km")`
});

page("software", {
  id: "read-records", group: "Files", title: "Read a CSV file into an array of records",
  words: "read file csv array of records dataclass open close strip split",
  intro: "The same steps as for parallel arrays, but each line of the file fills one record.",
  files: { "walks.csv": WALKS },
  code: String.raw`from dataclasses import dataclass


@dataclass
class Walk:
    name: str = ""
    area: str = ""
    distance: float = 0.0


def readWalks(filename, size):
    walks = [Walk() for index in range(size)]
    file = open(filename, "r")
    for index in range(size):
        line = file.readline()
        fields = line.strip().split(",")
        walks[index].name = fields[0]
        walks[index].area = fields[1]
        walks[index].distance = float(fields[2])
    file.close()
    return walks


# Main program
walks = readWalks("walks.csv", 6)
for index in range(len(walks)):
    print(walks[index].name, "-", walks[index].distance, "km")`,
  notes: [[12, "An array of empty records."], [17, "The first value on the line goes in the first field."], [19, "Convert to a real number before storing it."], [21, "One structure to return instead of three arrays."]],
  watch: ["Put the record structure at the top, before any sub-program that uses it.", "`walks[index].name` is right. `walks.name[index]` is not."],
  task: "Display only the names of the walks that start with the letter C.",
  answer: String.raw`from dataclasses import dataclass


@dataclass
class Walk:
    name: str = ""
    area: str = ""
    distance: float = 0.0


def readWalks(filename, size):
    walks = [Walk() for index in range(size)]
    file = open(filename, "r")
    for index in range(size):
        line = file.readline()
        fields = line.strip().split(",")
        walks[index].name = fields[0]
        walks[index].area = fields[1]
        walks[index].distance = float(fields[2])
    file.close()
    return walks


# Main program
walks = readWalks("walks.csv", 6)
for index in range(len(walks)):
    if walks[index].name[0] == "C":
        print(walks[index].name)`
});

page("software", {
  id: "write-file", group: "Files", title: "Write results to a file",
  words: "write create file open close csv txt newline",
  intro: "Opening a file with `\"w\"` creates it, or replaces it if it already exists.",
  writes: ["short-walks.csv"],
  code: String.raw`def writeShortWalks(filename, names, distances):
    file = open(filename, "w")
    for index in range(len(names)):
        if distances[index] < 5:
            file.write(names[index] + "," + str(distances[index]) + "\n")
    file.close()


# Main program
names = ["Glen Rosa", "Conic Hill", "Falls of Bruar", "West Sands"]
distances = [9.5, 4.0, 3.5, 5.0]
writeShortWalks("short-walks.csv", names, distances)
print("File written")`,
  notes: [[2, "`\"w\"` opens the file for writing."], [5, "Join the values with a comma. `str()` is needed for numbers, and `\\n` starts a new line."], [6, "Closing the file makes sure that everything is saved."]],
  watch: ["Opening an existing file with `\"w\"` deletes what was in it.", "`write()` takes one string. It does not add spaces or a new line for you."],
  task: "Write all four names to the file, numbered from 1, such as “1,Glen Rosa”.",
  answer: String.raw`def writeNames(filename, names):
    file = open(filename, "w")
    for index in range(len(names)):
        file.write(str(index + 1) + "," + names[index] + "\n")
    file.close()


# Main program
names = ["Glen Rosa", "Conic Hill", "Falls of Bruar", "West Sands"]
writeNames("short-walks.csv", names)
print("File written")`
});

/* ---------- Standard algorithms ---------- */
page("software", {
  id: "linear-search", group: "Standard algorithms", title: "Search for one item",
  words: "linear search find position found target standard algorithm while",
  intro: "A linear search checks each item in turn and stops as soon as it finds the one you want.",
  code: String.raw`def findPosition(names, target):
    position = -1
    index = 0
    found = False
    while not found and index < len(names):
        if names[index] == target:
            found = True
            position = index
        index = index + 1
    return position


# Main program
names = ["Glen Rosa", "Conic Hill", "West Sands", "The Cobbler"]
distances = [9.5, 4.0, 5.0, 11.5]

target = input("Which walk? ")
position = findPosition(names, target)

if position == -1:
    print("That walk is not in the list")
else:
    print(target, "is", distances[position], "km")`,
  notes: [[2, "-1 means “not found yet”. It can never be a real position."], [5, "Stops when the item is found **or** when there is nothing left to check."],
          [8, "Remember where it was."], [20, "Always deal with the item not being there."], [23, "Use the position to get data from another array."]],
  watch: ["With an array of records, compare one field: `walks[index].name == target`.",
          "`index = index + 1` is inside the loop but outside the `if`. In the wrong place, the loop may never end.",
          "A fixed loop would carry on after finding the item. The conditional loop is more efficient."],
  task: "Change the program to search for a distance instead, and display the name of the walk.",
  answer: String.raw`def findPosition(values, target):
    position = -1
    index = 0
    found = False
    while not found and index < len(values):
        if values[index] == target:
            found = True
            position = index
        index = index + 1
    return position


# Main program
names = ["Glen Rosa", "Conic Hill", "West Sands", "The Cobbler"]
distances = [9.5, 4.0, 5.0, 11.5]

target = float(input("Which distance? "))
position = findPosition(distances, target)

if position == -1:
    print("No walk has that distance")
else:
    print(names[position])`
});

page("software", {
  id: "max-min", group: "Standard algorithms", title: "Find the maximum or minimum value",
  words: "find maximum minimum largest smallest longest standard algorithm position",
  intro: "Start by assuming that the first value is the best. Compare each of the others with the best so far.",
  code: String.raw`def findMaximum(distances):
    maximum = distances[0]
    for index in range(1, len(distances)):
        if distances[index] > maximum:
            maximum = distances[index]
    return maximum


def findMinimum(distances):
    minimum = distances[0]
    for index in range(1, len(distances)):
        if distances[index] < minimum:
            minimum = distances[index]
    return minimum


# Main program
distances = [9.5, 4.0, 3.5, 5.0, 11.5]
print("Longest:", findMaximum(distances), "km")
print("Shortest:", findMinimum(distances), "km")`,
  notes: [[2, "Start with the first value, not with 0."], [3, "The loop can start at 1, because value 0 has been used."], [4, "Better than the best so far?"], [12, "For the minimum, only the sign changes."]],
  more: [{ title: "Finding the position instead",
    text: "If you need other details, such as the name of the longest walk, remember the **position** rather than the value.",
    code: String.raw`def findLongest(distances):
    position = 0
    for index in range(1, len(distances)):
        if distances[index] > distances[position]:
            position = index
    return position


# Main program
names = ["Glen Rosa", "Conic Hill", "The Cobbler"]
distances = [9.5, 4.0, 11.5]
position = findLongest(distances)
print(names[position], distances[position])` }],
  watch: ["Starting the minimum at 0 fails, because no distance is below 0.", "Decide whether you need the value or the position. Check the OUT in the data flow."],
  task: "Find the name of the coldest place: Braemar -11, Oban 2, Wick -1.",
  answer: String.raw`def findColdest(temperatures):
    position = 0
    for index in range(1, len(temperatures)):
        if temperatures[index] < temperatures[position]:
            position = index
    return position


# Main program
places = ["Braemar", "Oban", "Wick"]
temperatures = [-11, 2, -1]
position = findColdest(temperatures)
print("Coldest:", places[position])`
});

page("software", {
  id: "count", group: "Standard algorithms", title: "Count how often something occurs",
  words: "count occurrences standard algorithm counter how many",
  intro: "Go through the whole array and add 1 each time the condition is true.",
  code: String.raw`def countArea(areas, target):
    count = 0
    for index in range(len(areas)):
        if areas[index] == target:
            count = count + 1
    return count


# Main program
areas = ["Arran", "Fife", "Arran", "Skye", "Fife", "Arran"]
print("Walks on Arran:", countArea(areas, "Arran"))
print("Walks in Fife:", countArea(areas, "Fife"))`,
  notes: [[2, "Start at 0."], [4, "The value to look for is a parameter."], [11, "Call the same function again instead of writing a second one."]],
  watch: ["Write one function and call it twice. Two almost identical functions are less efficient, and can lose marks.",
          "Every item has to be checked, so use a fixed loop here.", "“At least 5” means `>= 5`. Check the condition carefully."],
  task: "Write a function to count the distances of at least 5 km in `[9.5, 4.0, 3.5, 5.0]`. The answer should be 2.",
  answer: String.raw`def countAtLeast(distances, limit):
    count = 0
    for index in range(len(distances)):
        if distances[index] >= limit:
            count = count + 1
    return count


# Main program
distances = [9.5, 4.0, 3.5, 5.0]
print(countAtLeast(distances, 5))`
});

/* ---------- Combine ---------- */
page("software", {
  id: "modular", group: "Combine ideas", title: "Put a modular program together",
  words: "modular program complete example main file records maximum write",
  intro: "Each step of the design is its own sub-program. The main program only calls them, in order.",
  files: { "walks.csv": WALKS }, writes: ["longest.txt"],
  code: String.raw`from dataclasses import dataclass


@dataclass
class Walk:
    name: str = ""
    area: str = ""
    distance: float = 0.0


# Read the file into an array of records
def readWalks(filename, size):
    walks = [Walk() for index in range(size)]
    file = open(filename, "r")
    for index in range(size):
        fields = file.readline().strip().split(",")
        walks[index].name = fields[0]
        walks[index].area = fields[1]
        walks[index].distance = float(fields[2])
    file.close()
    return walks


# Find the position of the longest walk
def findLongest(walks):
    position = 0
    for index in range(1, len(walks)):
        if walks[index].distance > walks[position].distance:
            position = index
    return position


# Write the details of one walk to a text file
def writeWalk(filename, walk):
    file = open(filename, "w")
    file.write(walk.name + "\n")
    file.write(str(walk.distance) + " km\n")
    file.close()


# Main program
walks = readWalks("walks.csv", 6)
longest = findLongest(walks)
writeWalk("longest.txt", walks[longest])
print("Longest walk:", walks[longest].name)`,
  notes: [[11, "A comment above each sub-program says what it does."], [28, "Compare one field of each record."], [34, "Only one record is needed, so only one is passed in."], [41, "The main program reads like the top-level design."]],
  watch: ["Write and test one sub-program at a time.", "Comments, sensible names, white space and indentation all count towards maintainability."],
  task: "Add a function that counts the walks under 5 km, and display the result from the main program.",
  answer: String.raw`# Count the walks below a limit
def countShort(walks, limit):
    count = 0
    for index in range(len(walks)):
        if walks[index].distance < limit:
            count = count + 1
    return count


# Put this line at the end of the main program
# print("Walks under 5 km:", countShort(walks, 5))`
});

/* ---------- Test and evaluate ---------- */
page("software", {
  id: "test-plan", group: "Test and evaluate", title: "Write a comprehensive test plan",
  words: "testing final test plan functional requirements normal extreme exceptional",
  intro: "A final test plan should show that every functional requirement is met, not just that the program runs.",
  guide: `
<h2>Example for the walks program</h2>
<table><thead><tr><th>Requirement</th><th>Test</th><th>Expected result</th></tr></thead><tbody>
<tr><td>Read the walks from the file</td><td>Display the first and last records after reading</td><td>Glen Rosa, Arran, 9.5 and Cadzow Glen, Hamilton, 2.5</td></tr>
<tr><td>Find the longest walk</td><td>Use the supplied file</td><td>The Cobbler</td></tr>
<tr><td>Find the longest walk</td><td>Move the longest walk to the first line of the file, then to the last</td><td>The Cobbler, both times</td></tr>
<tr><td>Find a walk by name</td><td>Enter “Ben Nevis”, which is not in the file</td><td>That walk is not in the list</td></tr>
<tr><td>Write the result to a file</td><td>Open the file after running the program</td><td>It holds the correct name and distance</td></tr></tbody></table>
<p>For anything the user types in, include normal, extreme and exceptional data.</p>`,
  watch: ["Choose test data that could catch a mistake. Put the target first, last and missing.",
          "Work out the expected result from the data, not by running the program."],
  task: "Write two tests for a function that counts walks of at least 5 km.",
  answerText: "For example: distances 4.9, 5 and 5.1 should give 2, which checks the edge of the condition. Distances 1, 2 and 3 should give 0, which checks that nothing is counted by mistake."
});

page("software", {
  id: "debugging", group: "Test and evaluate", title: "Find a mistake with a trace table",
  words: "debugging dry run trace table breakpoint watchpoint logic error",
  intro: "This function should return the maximum, but it gives the wrong answer. A dry run shows why.",
  code: String.raw`def findMaximum(values):
    maximum = 0
    for index in range(len(values)):
        if values[index] > maximum:
            maximum = values[index]
    return maximum


# Main program
temperatures = [-6, -2, -9]
print(findMaximum(temperatures))`,
  notes: [[2, "The mistake: 0 is higher than every value in the array."], [4, "So this is never true."]],
  guideAfter: `<h2>Trace table</h2>
<table><thead><tr><th>index</th><th>values[index]</th><th>values[index] &gt; maximum</th><th>maximum</th></tr></thead><tbody>
<tr><td></td><td></td><td></td><td>0</td></tr><tr><td>0</td><td>−6</td><td>False</td><td>0</td></tr><tr><td>1</td><td>−2</td><td>False</td><td>0</td></tr><tr><td>2</td><td>−9</td><td>False</td><td>0</td></tr></tbody></table>
<h2>Debugging techniques</h2>
<table><thead><tr><th>Technique</th><th>What it is</th></tr></thead><tbody>
<tr><td>Dry run</td><td>Working through the code on paper, one line at a time</td></tr>
<tr><td>Trace table</td><td>A table that records the value of each variable as it changes</td></tr>
<tr><td>Breakpoint</td><td>Stops the program at a chosen line, so that you can check the variables</td></tr>
<tr><td>Watchpoint</td><td>Stops the program when a chosen variable changes, or meets a condition</td></tr></tbody></table>`,
  watch: ["A breakpoint is linked to a **line**. A watchpoint is linked to a **variable**.", "Fill in a new row each time round the loop."],
  task: "Fix the function so that it returns -2.",
  answer: String.raw`def findMaximum(values):
    maximum = values[0]
    for index in range(1, len(values)):
        if values[index] > maximum:
            maximum = values[index]
    return maximum


# Main program
temperatures = [-6, -2, -9]
print(findMaximum(temperatures))`
});

page("software", {
  id: "evaluate", group: "Test and evaluate", title: "Evaluate your program at Higher level",
  words: "evaluation fitness for purpose efficient usability maintainability robustness",
  intro: "Answer about your own code, name the line or sub-program, and use Higher ideas. A National 5 answer, such as “I used a loop”, is not enough.",
  guide: `
<table><thead><tr><th>Word</th><th>What to look for</th><th>Example from the walks program</th></tr></thead><tbody>
<tr><td>Fit for purpose</td><td>Does it meet each functional requirement?</td><td>The requirement to find the longest walk is met, because <code>findLongest()</code> returns its position and the name is displayed.</td></tr>
<tr><td>Efficient</td><td>One function called twice, a search that stops early, an array of records in place of several arrays</td><td><code>findPosition()</code> uses a conditional loop, so it stops when the walk is found and does not check the rest.</td></tr>
<tr><td>Maintainable</td><td>Modular code, parameters, comments, sensible names</td><td><code>countShort()</code> takes the limit as a parameter, so the limit can be changed without editing the function.</td></tr>
<tr><td>Robust</td><td>What happens with unexpected input?</td><td>If the walk is not in the file, the program displays a message. It would still crash if the file had fewer than 6 lines.</td></tr>
<tr><td>Usable</td><td>Are the prompts and messages clear to the user?</td><td>The message says the walk is not in the list, but it does not list the walks, so the user has to guess again.</td></tr></tbody></table>`,
  watch: ["Make a judgement and give the reason. “The program displays a message” is only a fact. Say why that helps, or does not help, the user.",
          "Answer the aspect you are asked about. Do not write about readability when the question says efficiency.",
          "If you are asked about one sub-program, write only about that one."],
  task: "Evaluate the efficiency of this choice: a program has two functions, one counting walks on Arran and one counting walks in Fife.",
  answerText: "It is not efficient, because the two functions contain almost the same code. One function with the area as a parameter could be called twice."
});
}
