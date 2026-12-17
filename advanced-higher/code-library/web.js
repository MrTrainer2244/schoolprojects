/* ADVANCED HIGHER WEB PAGES
   PHP cannot run in a browser, so pages with run: {...} show a saved result from results.js.
   If you change the PHP on one of those pages, change or delete its entry in results.js too. */

/* ---------- Plan ---------- */
page("web", {
  id: "site-design", group: "Plan", title: "Design a site with server-side pages",
  words: "design navigation structure redirect session server-side process pseudocode wireframe",
  intro: "Show every page, the links between them, what data is sent and which session variables are used.",
  guide: drawing(640, 210, "Login page sends a name to Check page, which redirects to Menu, which links to Search, which sends region to Results", [
    box(10, 20, 120, 44, "login.html"), line("130,42 208,42", true), label(169, 32, "POST"), box(210, 20, 120, 44, "check.php"), line("330,42 468,42", true), label(399, 32, "redirect"), box(470, 20, 130, 44, "menu.php"),
    line("535,64 535,138", true), label(526, 106, "link", "end"), box(470, 140, 130, 44, "search.php"), line("470,162 332,162", true), label(401, 152, "GET region"), box(210, 140, 120, 44, "results.php"), line("210,162 132,162", true), label(171, 152, "link"), box(10, 140, 120, 44, "logout.php")]) + `
<h2>Design of a server-side process</h2>
<pre class="plain">results.php
1. Start the session
2. Assign the region from the form to a variable
3. Connect to the database
4. Run the query using the region
5. If there are rows then
6.     Display each row in a table
7. Else
8.     Display “No bothies found”
9. End if
10. Close the connection</pre>
<h2>Session variables</h2>
<table><thead><tr><th>Name</th><th>Holds</th><th>Set in</th><th>Used in</th></tr></thead><tbody><tr><td>visitorName</td><td>The visitor's name</td><td>check.php</td><td>menu.php, results.php</td></tr></tbody></table>`,
  watch: ["Include redirects, as well as links. They are often missing.", "Keep one table of session variables, and make sure your code uses the same names."],
  task: "Why is the visitor's name stored in a session variable here, rather than an ordinary PHP variable?",
  answerText: "An ordinary variable is lost when the page finishes. A session variable stays available to every page until the session ends."
});

/* ---------- Forms ---------- */
page("web", {
  id: "form-action", group: "Forms", title: "Send a form to the server",
  words: "form action method get post name value input",
  intro: "`action` is the page that receives the data. `method` is how it is sent.",
  html: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Find a bothy</title>
</head>
<body>
    <form action="results.php" method="post">
        <p>Region: <input type="text" name="region" maxlength="15" required></p>
        <p>People: <input type="number" name="people" min="1" max="20" required></p>
        <input type="submit" value="Search">
    </form>
</body>
</html>`,
  notes: [[7, "Sends the data to `results.php`."], [8, "The `name` is how PHP finds the value. Here it will be `$_POST[\"region\"]`."], [9, "Range and presence checks, as at Higher."]],
  guideAfter: `<h2>GET or POST?</h2>
<table><thead><tr><th></th><th>GET</th><th>POST</th></tr></thead><tbody><tr><td>Where the data goes</td><td>In the web address, where anyone can see it</td><td>In the request, not in the address</td></tr>
<tr><td>Can it be bookmarked?</td><td>Yes</td><td>No</td></tr><tr><td>Use it for</td><td>Searches</td><td>Passwords, personal details and changes to data</td></tr><tr><td>In PHP</td><td><code>$_GET["region"]</code></td><td><code>$_POST["region"]</code></td></tr></tbody></table>`,
  watch: ["An input with no `name` is not sent at all.", "POST hides data from the address bar, but that alone does not make it secure."],
  task: "Change the form so that it uses GET and sends to `search.php`. What would the address look like for Skye and 4 people?",
  answerText: "<form action=\"search.php\" method=\"get\">. The address would end with search.php?region=Skye&people=4"
});

/* ---------- PHP ---------- */
page("web", {
  id: "php-form", group: "PHP", title: "Use form data in PHP",
  words: "php form data $_post $_get variable assign echo",
  intro: "PHP runs on the server and builds the page. The visitor receives only the finished HTML.",
  blocks: [{ name: "results.php", lang: "php", code: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Results</title>
</head>
<body>
<?php
    $region = $_POST["region"];
    $people = $_POST["people"];

    echo "<h2>Your search</h2>";
    echo "<p>Bothies in $region for $people people</p>";
?>
</body>
</html>`, notes: [[7, "PHP code starts here. The file name must end in `.php`."], [8, "Takes the value from the form. The name must match the input's `name`."], [11, "`echo` sends text or HTML to the page."], [12, "Inside double quotes, variables are replaced by their values."], [13, "Back to ordinary HTML."]] }],
  run: { file: "results.php", post: { region: "Highlands", people: "4" } },
  shows: "The visitor entered Highlands and 4.",
  watch: ["Every PHP variable starts with `$`, and every statement ends with a semicolon.", "`$_POST` works only if the form uses `method=\"post\"`.", "Single quotes do not replace variables: `'$region'` would show the word `$region`."],
  task: "A form has an input called `email` and uses GET. Write the line that stores it in a variable.",
  answerFile: "php", answer: String.raw`$email = $_GET["email"];`
});

page("web", {
  id: "php-decisions", group: "PHP", title: "Make decisions and repeat in PHP",
  words: "php selection repetition if else while for loop function local global variable",
  intro: "The ideas are the ones you know from Python. Brackets and braces replace the colon and the indentation.",
  blocks: [{ name: "cost.php", lang: "php", code: String.raw`<?php
    function calculateCost($nights, $price) {
        $cost = $nights * $price;
        return $cost;
    }

    $nights = $_POST["nights"];

    if ($nights >= 7) {
        echo "<p>You get the weekly price.</p>";
        $price = 18;
    } else {
        $price = 22;
    }

    for ($count = 1; $count <= $nights; $count++) {
        echo "Night $count: £$price<br>";
    }

    echo "<p>Total: £" . calculateCost($nights, $price) . "</p>";
?>`, notes: [[2, "`$cost` is local to this function. Everything it needs is passed in."], [9, "The condition goes in brackets, and braces hold the code."], [16, "Start value, condition, then change. `$count++` adds 1."], [20, "A dot joins strings."]] }],
  run: { file: "cost.php", post: { nights: "3" } },
  shows: "The visitor entered 3 nights.",
  watch: ["Use `==` to compare. One `=` stores a value, and the condition is then nearly always true.", "Use a dot to join strings, not `+`."],
  task: "Rewrite the `for` loop as a `while` loop.",
  answerFile: "php", answer: String.raw`$count = 1;
while ($count <= $nights) {
    echo "Night $count: £$price<br>";
    $count = $count + 1;
}`
});

page("web", {
  id: "php-connect", group: "PHP", title: "Connect to a database and show the results",
  words: "php mysqli_connect mysqli_query mysqli_fetch_array mysqli_num_rows mysqli_close die table",
  intro: "Connect, run the query, display each row, close. The results go in an HTML table.",
  blocks: [{ name: "bothies.php", lang: "php", code: String.raw`<?php
    $connection = mysqli_connect("localhost", "root", "", "outdoors")
        or die("Could not connect to the database");

    $query = "SELECT name, sleeps FROM Bothy ORDER BY name";
    $result = mysqli_query($connection, $query);

    if (mysqli_num_rows($result) > 0) {
        echo "<table border='1'>";
        echo "<tr><th>Bothy</th><th>Places</th></tr>";
        while ($row = mysqli_fetch_array($result)) {
            echo "<tr><td>" . $row["name"] . "</td>";
            echo "<td>" . $row["sleeps"] . "</td></tr>";
        }
        echo "</table>";
    } else {
        echo "<p>No bothies found</p>";
    }

    mysqli_close($connection);
?>`, notes: [[2, "Server, user name, password, database: always in that order."], [3, "Stops the page with a message if the connection fails."], [6, "Connection first, then the query."], [8, "Checks that there is something to show."], [11, "Takes one row each time, until there are none left."], [12, "Use the field name from the SELECT."], [20, "Always close the connection."]] }],
  run: { file: "bothies.php" },
  shows: "This is the result with the practice table.",
  watch: ["Put the table's opening and closing tags **outside** the loop, and the row inside it.", "`tr` is a row, `th` is a heading and `td` is a data cell.", "If nothing appears, display `$query` with `echo` and test it in your database software."],
  task: "Add a third column for the height.",
  answerText: "Add height to the SELECT, a third <th>, and another echo inside the loop for $row[\"height\"]."
});

page("web", {
  id: "php-query", group: "PHP", title: "Use form values in a query",
  words: "php query form values where variable quotes sql",
  intro: "Put the PHP variable into the query string. Text needs quotes round it, as in any SQL.",
  blocks: [{ name: "results.php", lang: "php", code: String.raw`<?php
    $region = $_POST["region"];

    $connection = mysqli_connect("localhost", "root", "", "outdoors")
        or die("Could not connect to the database");

    $query = "SELECT name, height FROM Bothy WHERE region = '$region'";
    $result = mysqli_query($connection, $query);

    echo "<p>" . mysqli_num_rows($result) . " found in $region</p>";
    while ($row = mysqli_fetch_array($result)) {
        echo "<p>" . $row["name"] . ", " . $row["height"] . " metres</p>";
    }

    mysqli_close($connection);
?>`, notes: [[2, "Store the form value first."], [7, "Single quotes round a text value, inside the double quotes of the string."], [10, "The number of rows found."]] }],
  run: { file: "results.php", post: { region: "Galloway" } },
  shows: "The visitor entered Galloway.",
  guideAfter: `<h2>With a number</h2><p>A number needs no quotes: <code>WHERE sleeps &gt;= $people</code>. For two values, join the conditions with <code>AND</code>.</p>`,
  watch: ["This is the approach used in the course. On a real site it is unsafe, because a visitor could type SQL into the form. Professional sites use prepared statements.", "The HTML form can be bypassed, so checking the value again in PHP makes the site more robust."],
  task: "Write a query that uses `$people` to find bothies with at least that many places.",
  answerFile: "php", answer: String.raw`$query = "SELECT name, sleeps FROM Bothy WHERE sleeps >= $people";`
});

page("web", {
  id: "php-change", group: "PHP", title: "Add, change or delete data from a page",
  words: "php insert update delete mysqli_query form",
  intro: "The same steps as a SELECT, but there are no rows to fetch. `mysqli_query()` tells you whether it worked.",
  blocks: [{ name: "change.php", lang: "php", code: String.raw`<?php
    $name = $_POST["name"];
    $sleeps = $_POST["sleeps"];

    $connection = mysqli_connect("localhost", "root", "", "outdoors")
        or die("Could not connect to the database");

    $query = "UPDATE Bothy SET sleeps = $sleeps WHERE name = '$name'";

    if (mysqli_query($connection, $query)) {
        echo "<p>$name now sleeps $sleeps</p>";
    } else {
        echo "<p>Nothing was changed</p>";
    }

    mysqli_close($connection);
?>`, notes: [[8, "UPDATE, because the row already exists. INSERT would add another."], [10, "True if the query ran without an error."]] }],
  run: { file: "change.php", post: { name: "Corrour", sleeps: "9" } },
  shows: "The visitor entered Corrour and 9.",
  watch: ["“Ran without an error” does not mean that a row changed. If the name is not in the table, the query still runs.", "Send changes with POST, not GET."],
  task: "Write a query to delete the bothy whose name is in `$name`.",
  answerFile: "php", answer: String.raw`$query = "DELETE FROM Bothy WHERE name = '$name'";`
});

/* ---------- Sessions ---------- */
page("web", {
  id: "sessions", group: "Sessions", title: "Remember a visitor between pages",
  words: "php session_start session variable $_session remember login",
  intro: "Session variables are kept on the server, and every page in the site can use them until the session ends.",
  blocks: [
    { name: "check.php", lang: "php", code: String.raw`<?php
    session_start();
    $_SESSION["visitorName"] = $_POST["visitor"];
    header("Location: menu.php");
?>`, notes: [[2, "Must be at the very top, before any HTML."], [3, "Stores the value under a name that you choose."], [4, "Sends the visitor to another page."]] },
    { name: "menu.php", lang: "php", code: String.raw`<?php
    session_start();
?>
<!DOCTYPE html>
<html>
<head>
    <title>Menu</title>
</head>
<body>
<?php
    if (isset($_SESSION["visitorName"])) {
        echo "<h2>Hello " . $_SESSION["visitorName"] . "</h2>";
        echo "<p><a href='search.php'>Find a bothy</a></p>";
        echo "<p><a href='logout.php'>Log out</a></p>";
    } else {
        echo "<p>Please <a href='login.html'>log in</a> first.</p>";
    }
?>
</body>
</html>`, notes: [[2, "Needed on **every** page that uses the session."], [11, "Checks that the visitor has come through the login page."], [12, "The value that was stored by the other page."]] }],
  run: { file: "menu.php", session: { visitorName: "Eilidh" } },
  shows: "The visitor has logged in as Eilidh.",
  watch: ["Even a blank line before `<?php` can stop `session_start()` and `header()` from working.", "The name in square brackets must be the same on every page."],
  task: "Write the two lines that store a region from a form in a session variable.",
  answerFile: "php", answer: String.raw`session_start();
$_SESSION["region"] = $_POST["region"];`
});

page("web", {
  id: "session-end", group: "Sessions", title: "End a session",
  words: "php session_destroy logout session_start end",
  intro: "`session_destroy()` removes the data stored for the visitor. Use it on a log out page.",
  blocks: [{ name: "logout.php", lang: "php", code: String.raw`<?php
    session_start();
    session_destroy();
?>
<!DOCTYPE html>
<html>
<head>
    <title>Logged out</title>
</head>
<body>
    <p>You have been logged out.</p>
    <p><a href="login.html">Log in again</a></p>
</body>
</html>`, notes: [[2, "You have to start, or rejoin, the session before you can end it."], [3, "Removes the session data from the server."]] }],
  run: { file: "logout.php", session: { visitorName: "Eilidh" } },
  shows: "The visitor selected Log out.",
  watch: ["To test it, log out, then type the address of `menu.php` yourself. You should be asked to log in."],
  task: "What would happen on `menu.php` if a visitor opened it after logging out?",
  answerText: "The session variable is no longer set, so isset() is false and the page asks the visitor to log in."
});

/* ---------- CSS ---------- */
page("web", {
  id: "media-query", group: "Responsive design", title: "Change the layout on small screens",
  words: "css media query screen max-width responsive phone",
  intro: "A media query applies extra CSS only when its condition is true. Use the buttons under the preview to change the width.",
  widths: [900, 450],
  html: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Bothies</title>
    <link rel="stylesheet" type="text/css" href="styles.css">
</head>
<body>
    <section id="photo"><img src="harbour.jpg" alt="The harbour" width="300" height="200"></section>
    <section id="details">
        <h1>Find a bothy</h1>
        <p>Simple shelters across Scotland.</p>
    </section>
</body>
</html>`,
  css: String.raw`#photo {float: left; width: 320px;}
#details {float: left; width: 400px; background-color: lightblue;}
h1 {font-size: 40px;}

@media only screen and (max-width: 600px) {
    #photo {float: none; width: 100%;}
    #details {float: none; width: 100%; background-color: gold;}
    h1 {font-size: 26px;}
}`,
  notes: [[5, "The same file for every page, so the whole site is responsive."]],
  cssNotes: [[1, "The ordinary CSS comes first."], [5, "True when the screen is 600px wide **or less**."], [6, "Write only what changes. Everything else stays the same."], [9, "Closes the media query. Each rule inside has its own brackets."]],
  watch: ["Put the media query **after** the ordinary CSS. If it comes first, the ordinary rules replace it.", "Link the stylesheet on every page, so that the site behaves consistently.", "Check that you have closed both the last rule and the media query."],
  task: "Hide the photo on screens of 450px or less.",
  answerFile: "css", answer: String.raw`@media only screen and (max-width: 450px) {
    #photo {display: none;}
}`
});

page("web", {
  id: "print-query", group: "Responsive design", title: "Make a page that prints well",
  words: "css media print query hide navigation",
  intro: "Use the media type `print` for rules that apply only on paper. To test it, open your own page and select Print.",
  blocks: [{ name: "styles.css", lang: "css", code: String.raw`body {background-color: navy; color: white;}
nav {height: 40px; background-color: gold;}

@media only print {
    body {background-color: white; color: black; font-size: 12pt;}
    nav, form, video {display: none;}
}`, notes: [[4, "Only when the page is printed."], [5, "Dark text on white saves ink."], [6, "Nobody can click a link on paper, so hide these."]] }],
  watch: ["The print preview in your browser shows the result without using any paper."],
  task: "Write a rule that hides every image when the page is printed.",
  answerFile: "css", answer: String.raw`@media only print {
    img {display: none;}
}`
});

/* ---------- Test and evaluate ---------- */
page("web", {
  id: "web-testing", group: "Test and evaluate", title: "Test a server-side website",
  words: "testing integrative usability final end-user session form database persona",
  intro: "Test the parts as you build them, then the finished site against its requirements.",
  guide: `
<table><thead><tr><th>What to test</th><th>How</th><th>Expected result</th></tr></thead><tbody>
<tr><td>Form data reaches PHP</td><td>Temporary code: <code>echo $region;</code></td><td>The region that was entered appears</td></tr>
<tr><td>The query</td><td>Enter Galloway, then compare with the table</td><td>The same 2 bothies</td></tr>
<tr><td>No results</td><td>Enter Orkney</td><td>“No bothies found”</td></tr>
<tr><td>Validation, 1 to 20 people</td><td>8, then 1 and 20, then 0 and 21</td><td>The first three are accepted. 0 and 21 are rejected</td></tr>
<tr><td>Sessions</td><td>Log in, visit each page, log out, then try <code>menu.php</code></td><td>The name appears on each page, then the site asks for a log in</td></tr>
<tr><td>Media query</td><td>Open every page at 700px and at 500px</td><td>All the pages change layout at 600px</td></tr></tbody></table>`,
  watch: ["Show the database table next to the page's output, so that the result can be checked.", "Remove your temporary `echo` lines when you have finished, but keep the evidence that you used them."],
  task: "How would you test that an UPDATE from a web page has worked?",
  answerText: "Show the row in the database before, submit the form, then show the row again. Check that the right row changed and that no others did."
});

page("web", {
  id: "evaluate-site", group: "Test and evaluate", title: "Evaluate a server-side website",
  words: "evaluation fitness purpose maintainability robustness usability perfective corrective adaptive",
  intro: "Base each point on your own pages and test results.",
  guide: `
<table><thead><tr><th>Asked about</th><th>Example</th></tr></thead><tbody>
<tr><td>Fitness for purpose</td><td>The requirement to search by region is met. Testing with Galloway displayed the same 2 bothies as the table.</td></tr>
<tr><td>Maintainability</td><td>All pages use one stylesheet, so perfective maintenance, such as new colours, means changing one file. The database details are repeated in three PHP files, which makes adaptive maintenance slower.</td></tr>
<tr><td>Robustness</td><td>The form rejects 0 and 21, but someone could send a value straight to <code>results.php</code>, which does not check it again.</td></tr></tbody></table>`,
  watch: ["Say which type of maintenance you mean, and what would have to change."],
  task: "A visitor opens `results.php` without using the form, and sees an error. Evaluate the robustness of the page.",
  answerText: "The page is not robust in this case, because it assumes that the form data exists. Checking it with isset() first would let the page show a helpful message."
});
