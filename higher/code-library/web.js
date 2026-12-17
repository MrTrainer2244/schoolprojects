/* HIGHER WEB PAGES
   Media that works in the previews: boat.jpg, harbour.jpg, day.png, night.png, waves.mp3 and trip.mp4. */

/* ---------- Plan ---------- */
page("web", {
  id: "web-requirements", group: "Plan", title: "Write functional requirements with technical detail",
  words: "analysis end-user functional requirements form elements javascript",
  intro: "End-user requirements say what visitors want to do. At Higher, functional requirements name the technology that makes it happen.",
  guide: `
<h2>Example: a kayak hire website</h2>
<table><thead><tr><th>End-user requirement</th><th>Too vague</th><th>Functional requirement</th></tr></thead><tbody>
<tr><td>Visitors want to book a kayak.</td><td>There should be a booking page.</td><td>The booking page should have a form with a text input for the name, and a number input for the hours, from 1 to 8.</td></tr>
<tr><td>Visitors want to see details of one kayak at a time.</td><td>It should be interactive.</td><td>Clicking a kayak's picture should run JavaScript that shows its details and hides the others.</td></tr>
<tr><td>Visitors want to move around the site easily.</td><td>It should have good navigation.</td><td>Each page should have a horizontal navigation bar linking to the home page and the main sections.</td></tr></tbody></table>`,
  watch: ["Name the form element (text, number, radio, select or textarea), the event (`onclick`, `onmouseover`) or the part of the page."],
  task: "Write a functional requirement for: “Visitors want to choose which of four beaches to start from.”",
  answerText: "For example: the booking form should have a select element with four options, one for each beach."
});

page("web", {
  id: "structure", group: "Plan", title: "Design a multi-level website",
  words: "multi-level structure navigation home page design levels",
  intro: "Higher websites can have a home page and two more levels, with up to four pages in a level.",
  guide: drawing(640, 280, "Home page linked to Kayaks, Beaches and Book. Kayaks links to Single and Double. Beaches links to North and South.", [
    box(260, 10, 120, 40, "Home"), line("320,50 320,80 120,80 120,115"), line("320,80 320,115"), line("320,80 530,80 530,115"),
    box(60, 115, 120, 40, "Kayaks"), box(260, 115, 120, 40, "Beaches"), box(470, 115, 120, 40, "Book"),
    line("120,155 120,185 65,185 65,220"), line("120,185 175,185 175,220"), line("320,155 320,185 265,185 265,220"), line("320,185 375,185 375,220"),
    box(20, 220, 90, 40, "Single"), box(130, 220, 90, 40, "Double"), box(240, 220, 80, 40, "North"), box(335, 220, 80, 40, "South")]) +
    `<p>Show the pages that the navigation bar links to. Here, it links to Home, Kayaks, Beaches and Book on every page.</p>`,
  watch: ["Indicate the navigation bar on your diagram, or write what it links to. It is easy to forget.", "Every page needs a way back to the home page, and no page should be left without a link to it."],
  task: "Design a structure for a school website with a home page, three main sections, and two pages below one of the sections.",
  answerText: "Home at the top, three sections on the next level, and two pages under one of them. State that the navigation bar on every page links to Home and the three sections."
});

page("web", {
  id: "wireframe", group: "Plan", title: "Draw a wireframe with a form",
  words: "wireframe user interface low-fidelity prototype layout form margins",
  intro: "Show the horizontal and vertical position of everything, and label what each item is.",
  guide: drawing(620, 400, "Wireframe with header, navigation bar, picture on the left, form on the right, and footer", [
    `<rect x="10" y="10" width="600" height="380"/>`, box(30, 25, 560, 44, "Header: site name and logo (png)"), box(30, 82, 560, 36, "Navigation bar: Home, Kayaks, Beaches, Book"),
    box(30, 135, 250, 190, "Image: harbour.jpg"), `<rect x="300" y="135" width="290" height="190"/>`,
    label(315, 162, "Name: text, required, 30 characters", "start"), label(315, 196, "Hours: number, 1 to 8", "start"), label(315, 230, "Beach: select, 4 options", "start"), label(315, 264, "Comments: textarea", "start"), label(315, 298, "Submit button", "start"),
    box(30, 342, 560, 34, "Footer: contact details")]),
  watch: ["Note the form element and any validation beside each input.", "Write any gap you are told to use, such as 20px between sections, on the wireframe."],
  task: "Draw a wireframe for a page with a picture on the right and a list of opening times on the left.",
  answerText: "Check that you have shown the header, the navigation bar and the footer, and that the picture has a file type."
});

/* ---------- HTML ---------- */
page("web", {
  id: "sections", group: "HTML", title: "Divide a page with nav, main, section and footer",
  words: "header nav main section footer html semantic tags id",
  intro: "These tags describe what each part of the page is for. They replace many of the divs you used at National 5.",
  html: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Skerry Kayaks</title>
    <style>
        header, footer {background-color: lightsteelblue;}
        #kayaks {background-color: aliceblue;}
        #beaches {background-color: lightyellow;}
    </style>
</head>
<body>
    <header><h1>Skerry Kayaks</h1></header>
    <nav><a href="index.html">Home</a> <a href="book.html">Book</a></nav>
    <main>
        <section id="kayaks">
            <h2>Our kayaks</h2>
            <p>Singles and doubles for hire.</p>
        </section>
        <section id="beaches">
            <h2>Our beaches</h2>
            <p>Start from any of four beaches.</p>
        </section>
    </main>
    <footer><p>Open April to October</p></footer>
</body>
</html>`,
  notes: [[12, "The top of the page, often with a logo or title."], [13, "The navigation links."], [14, "The main content. Use it once on each page."], [15, "One part of the content. The `id` lets you style it on its own."], [24, "The bottom of the page."]],
  watch: ["Close each tag before you close the one that contains it.", "`<header>` is a visible part of the page. `<head>` is not. They are easy to mix up."],
  task: "Add a third section about prices, with its own id and background colour.",
  answer: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Skerry Kayaks</title>
    <style>
        header, footer {background-color: lightsteelblue;}
        #prices {background-color: lavender;}
    </style>
</head>
<body>
    <header><h1>Skerry Kayaks</h1></header>
    <main>
        <section id="prices">
            <h2>Prices</h2>
            <p>£15 for each hour.</p>
        </section>
    </main>
    <footer><p>Open April to October</p></footer>
</body>
</html>`
});

page("web", {
  id: "form", group: "HTML", title: "Build a form",
  words: "form input text textarea submit name value label",
  intro: "A form collects information. Every input needs a `type` and a `name`.",
  html: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Contact us</title>
</head>
<body>
    <h2>Contact us</h2>
    <form>
        Name:<br>
        <input type="text" name="visitor" size="30"><br><br>
        Your question:<br>
        <textarea name="question" rows="4" cols="30"></textarea><br><br>
        <input type="submit" value="Send">
    </form>
</body>
</html>`,
  notes: [[8, "Everything goes between `<form>` and `</form>`."], [10, "A box for one line of text. `size` is how wide it looks."], [12, "A bigger box for several lines. It has a closing tag."], [13, "The button. `value` is the text on it."]],
  watch: ["`<input>` has no closing tag, but `<textarea>` does.", "The submit button must be inside the form."],
  task: "Add a text input for a town, between the name and the question.",
  answer: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Contact us</title>
</head>
<body>
    <h2>Contact us</h2>
    <form>
        Name:<br>
        <input type="text" name="visitor" size="30"><br><br>
        Town:<br>
        <input type="text" name="town" size="30"><br><br>
        Your question:<br>
        <textarea name="question" rows="4" cols="30"></textarea><br><br>
        <input type="submit" value="Send">
    </form>
</body>
</html>`
});

page("web", {
  id: "form-choices", group: "HTML", title: "Let visitors choose from options",
  words: "form radio button select option drop-down number input",
  intro: "Use radio buttons for a few options that should all be seen. Use a select for a longer list.",
  html: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Book a kayak</title>
</head>
<body>
    <form>
        <p>Kayak type:<br>
            <input type="radio" name="kayak" value="single"> Single<br>
            <input type="radio" name="kayak" value="double"> Double</p>
        <p>Beach:
            <select name="beach">
                <option value="north">North Bay</option>
                <option value="south">South Sands</option>
                <option value="east">East Cove</option>
            </select></p>
        <p>Hours: <input type="number" name="hours" min="1" max="8"></p>
        <input type="submit" value="Book">
    </form>
</body>
</html>`,
  notes: [[9, "Radio buttons with the same `name` form one group, so only one can be chosen."], [12, "Starts the drop-down list."], [13, "`value` is what is sent. The text between the tags is what visitors see."], [17, "Allows numbers only."]],
  watch: ["If radio buttons have different names, visitors can choose all of them.", "Add `multiple` and `size=\"3\"` to the select if visitors may choose more than one option."],
  task: "Add a third radio button for “Paddleboard” and a fourth beach.",
  answer: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Book a kayak</title>
</head>
<body>
    <form>
        <p>Type:<br>
            <input type="radio" name="kayak" value="single"> Single<br>
            <input type="radio" name="kayak" value="double"> Double<br>
            <input type="radio" name="kayak" value="paddleboard"> Paddleboard</p>
        <p>Beach:
            <select name="beach">
                <option value="north">North Bay</option>
                <option value="south">South Sands</option>
                <option value="east">East Cove</option>
                <option value="west">West Strand</option>
            </select></p>
        <input type="submit" value="Book">
    </form>
</body>
</html>`
});

page("web", {
  id: "form-validation", group: "HTML", title: "Validate what visitors type",
  words: "form validation presence length range required maxlength min max",
  intro: "The browser can check a form before it is sent. Press Book in the preview to see each check in turn.",
  html: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Book a kayak</title>
</head>
<body>
    <form>
        <p>Name: <input type="text" name="visitor" maxlength="30" required></p>
        <p>Hours: <input type="number" name="hours" min="1" max="8" required></p>
        <p><input type="radio" name="kayak" value="single" required> Single
           <input type="radio" name="kayak" value="double"> Double</p>
        <input type="submit" value="Book">
    </form>
</body>
</html>`,
  notes: [[8, "**Length check:** `maxlength` stops any more typing after 30 characters. **Presence check:** `required` means that it cannot be left empty."], [9, "**Range check:** `min` and `max` are the limits, and both are allowed."], [10, "One `required` is enough for the whole radio group."]],
  watch: ["`size` changes how wide the box looks. `maxlength` is the one that limits the length.", "`min` and `max` do not stop an empty box. Add `required` as well."],
  task: "Add a text input for a postcode that is required and has no more than 8 characters.",
  answer: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Book a kayak</title>
</head>
<body>
    <form>
        <p>Name: <input type="text" name="visitor" maxlength="30" required></p>
        <p>Postcode: <input type="text" name="postcode" maxlength="8" required></p>
        <input type="submit" value="Book">
    </form>
</body>
</html>`
});

/* ---------- CSS ---------- */
page("web", {
  id: "selectors", group: "CSS", title: "Use grouping and descendant selectors",
  words: "css selector grouping descendant comma space efficient",
  intro: "A comma styles several things in the same way. A space picks out elements that are inside another.",
  html: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Skerry Kayaks</title>
    <style>
        h1, h2 {color: navy; font-family: Georgia;}
        section p {color: darkgreen;}
        #offers p {background-color: gold;}
    </style>
</head>
<body>
    <h1>Skerry Kayaks</h1>
    <p>Kayak hire on the west coast.</p>
    <section>
        <h2>Beaches</h2>
        <p>Four to choose from.</p>
    </section>
    <section id="offers">
        <h2>Offers</h2>
        <p>Two hours for the price of one.</p>
    </section>
</body>
</html>`,
  notes: [[6, "**Grouping:** applies to every h1 **and** every h2."], [7, "**Descendant:** only paragraphs that are inside a section."], [8, "Only paragraphs inside the element with the id `offers`."]],
  watch: ["`h1, h2` and `h1 h2` mean different things. The second looks for an h2 inside an h1.", "Grouping avoids repeating the same rule, which makes the CSS more efficient."],
  task: "Make the text of every `h2` that is inside a section red, using one descendant selector.",
  answerFile: "css", answer: String.raw`section h2 {color: red;}`
});

page("web", {
  id: "inline-css", group: "CSS", title: "Choose between inline, internal and external CSS",
  words: "inline internal external css stylesheet style attribute priority",
  intro: "The same style can be written in three places. Inline CSS is used ahead of the other two.",
  html: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Skerry Kayaks</title>
    <link rel="stylesheet" type="text/css" href="styles.css">
    <style>
        h2 {color: green;}
    </style>
</head>
<body>
    <h1>External</h1>
    <h2>Internal</h2>
    <h2 style="color: red;">Inline</h2>
</body>
</html>`,
  css: String.raw`h1 {color: blue;}
h2 {color: blue;}`,
  notes: [[5, "**External:** one file for the whole site."], [7, "**Internal:** for this page only. It comes after the link, so it replaces the external h2 rule."], [13, "**Inline:** for this one element only."]],
  watch: ["Use external CSS for anything that appears on more than one page.", "Inline CSS has to be changed everywhere that it appears, so it is harder to maintain."],
  task: "Remove the inline style, then the internal one. Watch which colour each h2 becomes.",
  answerText: "Without the inline style, both are green. Without the internal rule as well, both are blue, from the external stylesheet."
});

page("web", {
  id: "spacing", group: "CSS", title: "Control size, margins and padding",
  words: "margin padding height width gap spacing box model px",
  intro: "Padding is space inside an element. Margin is space outside it.",
  html: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Spacing</title>
    <style>
        section {width: 260px; background-color: lightblue;}
        #padded {padding: 20px;}
        #spaced {margin-top: 30px;}
    </style>
</head>
<body>
    <section>Plain section</section>
    <section id="padded">20px of padding inside</section>
    <section id="spaced">30px of margin above</section>
</body>
</html>`,
  notes: [[6, "Sets how wide each section is."], [7, "Adds space between the edge and the text. The colour fills it."], [8, "Adds space above this section only. The colour does not fill it."]],
  guideAfter: `<h2>One side or all four</h2>
<table><thead><tr><th>CSS</th><th>Where the space goes</th></tr></thead><tbody>
<tr><td><code>margin: 10px;</code></td><td>All four sides</td></tr>
<tr><td><code>margin-left: 10px;</code></td><td>Left only. Also <code>-right</code>, <code>-top</code> and <code>-bottom</code></td></tr>
<tr><td><code>margin: auto;</code></td><td>Shares the space at the sides, so a block with a width is centred</td></tr></tbody></table>`,
  watch: ["Padding is added to the width. A 260px section with 20px of padding is 300px wide.",
          "For a 15px gap between two items side by side, put the margin on **one** of them. If both have it, the gap is 30px. This is a common mistake."],
  task: "Make a section 200 pixels wide and 80 pixels high, with 10 pixels of padding, in the centre of the page.",
  answer: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Spacing</title>
    <style>
        section {
            width: 200px;
            height: 80px;
            padding: 10px;
            margin: auto;
            background-color: lightblue;
        }
    </style>
</head>
<body>
    <section>Centred section</section>
</body>
</html>`
});

page("web", {
  id: "float", group: "CSS", title: "Put things side by side",
  words: "float left right clear both columns layout side by side",
  intro: "`float` moves an element to the left or right, and lets the next thing sit beside it.",
  html: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Layout</title>
    <style>
        #picture {float: left; width: 150px; height: 120px; background-color: lightblue;}
        #details {float: left; width: 150px; height: 120px; margin-left: 15px; background-color: lightyellow;}
        footer {clear: both; background-color: lightgrey;}
    </style>
</head>
<body>
    <section id="picture"><img src="boat.jpg" alt="A boat" width="150" height="100"></section>
    <section id="details">Kayaks, boats and paddleboards for hire.</section>
    <footer>Open April to October</footer>
</body>
</html>`,
  notes: [[6, "Moves to the left edge."], [7, "Sits beside the picture. The margin is on this section only, so the gap is exactly 15px."], [8, "`clear: both` starts below anything that has been floated."]],
  watch: ["If there is not enough room, the second item drops below the first. Add up the widths, padding and margins.", "If the footer jumps up beside your sections, it needs `clear: both`."],
  task: "Swap the sides, so that the picture is on the right.",
  answerFile: "css", answer: String.raw`#picture {float: right; width: 150px; height: 120px; background-color: lightblue;}
#details {float: right; width: 150px; height: 120px; margin-right: 15px; background-color: lightyellow;}`
});

page("web", {
  id: "display", group: "CSS", title: "Change how an element is displayed",
  words: "display block inline none hidden",
  intro: "`display` decides whether an element takes a whole line, sits in a line of text, or is not shown at all.",
  html: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Display</title>
    <style>
        .box {background-color: lightblue;}
        #one {display: block;}
        #two, #three {display: inline;}
        #four {display: none;}
    </style>
</head>
<body>
    <p class="box" id="one">Block</p>
    <p class="box" id="two">Inline</p>
    <p class="box" id="three">Inline</p>
    <p class="box" id="four">You cannot see this</p>
</body>
</html>`,
  notes: [[7, "Starts on a new line and takes the full width."], [8, "Sits beside the next inline element, and is only as wide as its content."], [9, "Not shown, and no space is left for it."]],
  watch: ["Width and height do not work on inline elements.", "`display: none` is what JavaScript uses to show and hide parts of a page."],
  task: "Change the CSS so that all four can be seen, side by side.",
  answerFile: "css", answer: String.raw`.box {background-color: lightblue; display: inline;}`
});

page("web", {
  id: "nav-bar", group: "CSS", title: "Make a horizontal navigation bar",
  words: "navigation bar nav ul li horizontal hover list-style-type float",
  intro: "Start with a list of links, take away the bullets, and float the items so that they sit in a row.",
  html: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Skerry Kayaks</title>
    <link rel="stylesheet" type="text/css" href="styles.css">
</head>
<body>
    <nav>
        <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="kayaks.html">Kayaks</a></li>
            <li><a href="book.html">Book</a></li>
        </ul>
    </nav>
    <h1>Skerry Kayaks</h1>
</body>
</html>`,
  css: String.raw`nav {height: 40px; background-color: navy;}
nav ul {list-style-type: none; margin: 0; padding: 0;}
nav ul li {float: left; width: 90px; text-align: center;}
nav ul li a {display: block; padding: 10px; color: white;}
nav ul li a:hover {background-color: gold; color: black;}
h1 {clear: both;}`,
  notes: [[9, "The links are a list inside `<nav>`."]],
  cssNotes: [[2, "Removes the bullets, and the space the browser leaves around a list."], [3, "Puts the items in a row, each the same width."], [4, "`block` makes the whole area clickable, not just the word."], [5, "Changes the colours while the mouse is over a link."]],
  watch: ["There is no space before `:hover`.", "Use `nav ul li`, not just `li`, so that other lists on the page are not affected."],
  task: "Add a fourth link to `beaches.html`, and make the bar dark green.",
  answerText: "In the HTML, add <li><a href=\"beaches.html\">Beaches</a></li>. In the CSS, change the nav rule to background-color: darkgreen;"
});

/* ---------- JavaScript ---------- */
page("web", {
  id: "js-function", group: "JavaScript", title: "Write a function for a mouse event",
  words: "javascript function onmouseover onmouseout this parameter reuse",
  intro: "Put the code in a function, and any element can use it. `this` tells the function which element was used.",
  html: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Skerry Kayaks</title>
    <script>
        function highlight(item) {
            item.style.backgroundColor = "gold";
            item.style.fontSize = "24px";
        }
        function normal(item) {
            item.style.backgroundColor = "white";
            item.style.fontSize = "16px";
        }
    </script>
</head>
<body>
    <p onmouseover="highlight(this)" onmouseout="normal(this)">Single kayak</p>
    <p onmouseover="highlight(this)" onmouseout="normal(this)">Double kayak</p>
</body>
</html>`,
  notes: [[5, "JavaScript goes in a `<script>`, in the head."], [6, "`item` is the parameter. It stands for whichever element called the function."], [7, "End each statement with a semicolon."], [17, "`this` passes in this paragraph."], [18, "The same function, reused."]],
  watch: ["Call the function with brackets: `highlight(this)`, not `highlight`.", "The name in the event must match the function exactly, including capital letters.", "When you explain it, say which element, which event and what the visitor sees."],
  task: "Write one function that swaps `day.png` for `night.png` when an image is clicked.",
  answer: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Night</title>
    <script>
        function showNight(picture) {
            picture.src = "night.png";
        }
    </script>
</head>
<body>
    <img src="day.png" alt="The bay" width="300" height="200" onclick="showNight(this)">
</body>
</html>`
});

page("web", {
  id: "show-hide", group: "JavaScript", title: "Show one section and hide the others",
  words: "javascript onclick getElementById display none block show hide",
  intro: "`document.getElementById()` finds any element on the page, so a click in one place can change another.",
  html: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Kayaks</title>
    <style>
        #single, #double {display: none;}
    </style>
    <script>
        function showSingle() {
            document.getElementById("single").style.display = "block";
            document.getElementById("double").style.display = "none";
        }
        function showDouble() {
            document.getElementById("single").style.display = "none";
            document.getElementById("double").style.display = "block";
        }
    </script>
</head>
<body>
    <h2 onclick="showSingle()">Single kayak</h2>
    <h2 onclick="showDouble()">Double kayak</h2>
    <section id="single"><p>One seat. £15 an hour.</p></section>
    <section id="double"><p>Two seats. £22 an hour.</p></section>
</body>
</html>`,
  notes: [[6, "Both sections are hidden to begin with."], [10, "Finds the section with the id `single` and shows it."], [11, "Hides the other, in case it was open."], [20, "Runs the function when the heading is clicked."]],
  watch: ["Each function must hide **every** other section. Test them in a different order to check.", "The id in the JavaScript must match the id in the HTML, with quote marks round it."],
  task: "Add a third heading and section for paddleboards. How many lines will each function need?",
  answerText: "Three lines: one to show its own section and two to hide the others. The new section also needs display: none in the CSS."
});

/* ---------- Combine ---------- */
page("web", {
  id: "whole-page", group: "Combine ideas", title: "See a whole page put together",
  words: "complete example navigation bar float form hover layout",
  intro: "A navigation bar, two columns and a footer. Build a page in this order: HTML first, then the layout, then the details.",
  html: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Beaches</title>
    <link rel="stylesheet" type="text/css" href="styles.css">
</head>
<body>
    <header><h1>Skerry Kayaks</h1></header>
    <nav>
        <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="book.html">Book</a></li>
        </ul>
    </nav>
    <main>
        <section id="photo">
            <img src="harbour.jpg" alt="The harbour" width="180" height="120">
        </section>
        <section id="info">
            <h2>North Bay</h2>
            <p>Calm water, good for beginners.</p>
        </section>
    </main>
    <footer><p>Open April to October</p></footer>
</body>
</html>`,
  css: String.raw`header, footer {background-color: lightsteelblue; padding: 5px;}
nav {height: 40px; background-color: navy;}
nav ul {list-style-type: none; margin: 0; padding: 0;}
nav ul li {float: left; width: 80px; text-align: center;}
nav ul li a {display: block; padding: 10px; color: white;}
nav ul li a:hover {background-color: gold; color: black;}
#photo {float: left; width: 180px; margin-top: 20px;}
#info {float: left; width: 130px; margin-top: 20px; margin-left: 20px;}
footer {clear: both;}`,
  notes: [[9, "The navigation bar is the same on every page."], [16, "Two sections with ids, so that each can be placed."]],
  cssNotes: [[1, "A grouping selector saves writing this twice."], [8, "The 20px gap comes from one margin only."], [9, "Keeps the footer below both columns."]],
  watch: ["Compare your page with the wireframe, including the gaps. A page that displays is not always a page that is correct."],
  task: "Swap the columns, so that the information is on the left.",
  answerFile: "css", answer: String.raw`#photo {float: right; width: 180px; margin-top: 20px;}
#info {float: right; width: 130px; margin-top: 20px; margin-right: 20px;}`
});

/* ---------- Test and evaluate ---------- */
page("web", {
  id: "usability", group: "Test and evaluate", title: "Test with personas, test cases and scenarios",
  words: "usability testing persona test case scenario low-fidelity prototype",
  intro: "Usability testing checks whether real people can use a design. At Higher, you do it on a low-fidelity prototype, before any code is written.",
  guide: `
<table><thead><tr><th>Part</th><th>What it is</th><th>Example</th></tr></thead><tbody>
<tr><td>Persona</td><td>A made-up but realistic user</td><td>Morag, 67, has never kayaked and does not often buy things online</td></tr>
<tr><td>Scenario</td><td>The situation she is in</td><td>Morag wants to book a double kayak for herself and her grandson on Saturday</td></tr>
<tr><td>Test case</td><td>One thing to do, to check a feature</td><td>Find the price of a double kayak, starting from the home page</td></tr></tbody></table>
<h2>What to record</h2>
<p>Note whether the tester finished the task, where they hesitated, and what should change in the design.</p>`,
  watch: ["Make the persona fit the website. Their age, experience and needs should affect how they use it."],
  task: "Write a persona and one test case for a school website.",
  answerText: "For example: Dan, 41, is a parent who uses the site on his phone while travelling to work. Test case: starting from the home page, find the date of the next parents' evening."
});

page("web", {
  id: "web-testing", group: "Test and evaluate", title: "Test a finished website",
  words: "testing input validation navigation compatibility browsers devices select",
  intro: "Describe each test so clearly that someone else could carry it out.",
  guide: `
<table><thead><tr><th>Type</th><th>Example test</th><th>Expected result</th></tr></thead><tbody>
<tr><td>Navigation</td><td>Click each link in the navigation bar, on every page</td><td>The right page opens each time, and Home can always be reached</td></tr>
<tr><td>Number input, 1 to 8</td><td>Enter 5, then 1 and 8, then 0 and 9</td><td>5, 1 and 8 are accepted. 0 and 9 are rejected with a message</td></tr>
<tr><td>Required text input</td><td>Leave it empty and press Submit</td><td>A message asks for the box to be filled in</td></tr>
<tr><td>Select</td><td>Open the list, check every option, then choose each one in turn</td><td>All the options are there and spelled correctly, and each can be chosen</td></tr>
<tr><td>JavaScript</td><td>Click each heading, in more than one order</td><td>Only the matching section is shown</td></tr>
<tr><td>Compatibility</td><td>Open the site in different browsers, and on a phone, a tablet and a desktop</td><td>The layout and features are the same, or still work well</td></tr></tbody></table>`,
  watch: ["“Click the drop-down” is not a full test of a select. Say what you check about the options."],
  task: "Describe how to fully test three radio buttons in one group.",
  answerText: "Choose each button in turn, and check that the one chosen before is cleared, so that only one can be selected. Then submit with none selected, to check that a message appears if one is required."
});

page("web", {
  id: "evaluate-site", group: "Test and evaluate", title: "Evaluate fitness for purpose and usability",
  words: "evaluation fitness for purpose usability requirements",
  intro: "Fitness for purpose is about meeting the requirements. Usability is about how easy the site is to use.",
  guide: `
<table><thead><tr><th>Asked about</th><th>Too general</th><th>Better</th></tr></thead><tbody>
<tr><td>Fitness for purpose</td><td>The site has a form.</td><td>It is not fully fit for purpose: the number of hours should be from 1 to 8, but the input has no <code>max</code>, so 50 would be accepted.</td></tr>
<tr><td>Usability</td><td>It is easy to use.</td><td>The navigation bar is in the same place on every page, so visitors can always find their way back to the home page.</td></tr></tbody></table>`,
  watch: ["Match each point to one requirement, and give evidence from the page.", "If you are asked for reasons why a site is **not** fit for purpose, check every requirement and report only the ones it fails."],
  task: "Visitors want to see details of one kayak at a time. On the site, clicking a second kayak leaves the first one open. Evaluate this.",
  answerText: "It is not fit for purpose, because both sets of details are shown together. The function for the second kayak does not set the first section to display: none."
});
