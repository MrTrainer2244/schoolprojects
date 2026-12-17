/* WEB PAGES (Task 3)
   Works the same way as software.js, but a page has html: and, if it needs one, css:
   Pictures and sounds that work in the preview: boat.jpg, harbour.jpg, day.png, night.png,
   waves.mp3 and trip.mp4. Any other file name shows as a missing file. */

/* ---------- Plan ---------- */
page("web", {
  id: "web-requirements", group: "Plan", title: "Tell end-user and functional requirements apart",
  words: "analysis end-user functional requirements",
  intro: "An end-user requirement is what a person wants to be able to do. A functional requirement is what the website must have or do to make that possible.",
  guide: `
<h2>Example: a boat trip company</h2>
<table><thead><tr><th>End-user requirement</th><th>Functional requirement</th></tr></thead><tbody>
<tr><td>Visitors want to see what the boat looks like.</td><td>The boat page should have a photo of the boat.</td></tr>
<tr><td>Visitors want to find out when trips leave.</td><td>The trips page should have a list of departure times.</td></tr>
<tr><td>Visitors want to get back to the home page easily.</td><td>Each page should have a hyperlink to the home page.</td></tr></tbody></table>
<h2>Quick check</h2>
<ul><li>Starts with a person (“Visitors want to…”): <b>end-user</b>.</li>
<li>Starts with the website or a page (“The page should have…”): <b>functional</b>.</li></ul>`,
  watch: ["If you are asked for a functional requirement, do not copy a sentence about what users want. Turn it into what the site must have."],
  task: "Turn this into a functional requirement: “Visitors want to hear what the harbour sounds like.”",
  answerText: "For example: the home page should have an audio clip of the harbour."
});

page("web", {
  id: "structure", group: "Plan", title: "Plan how pages link together",
  words: "website structure navigation linear hierarchical home page diagram design",
  intro: "A navigation structure shows every page and how you move between them.",
  guide: `
<h2>Hierarchical</h2>
<p>The home page links to each of the other pages. Use it when visitors can look at pages in any order.</p>
<svg class="diagram" viewBox="0 0 520 170" role="img" aria-label="Home at the top, with lines down to Trips, Boats and Contact">
<g class="dl"><path d="M260 50V85M90 120V85H430V120M260 85V120"/></g><g class="db"><rect x="200" y="10" width="120" height="40"/><rect x="30" y="120" width="120" height="40"/><rect x="200" y="120" width="120" height="40"/><rect x="370" y="120" width="120" height="40"/></g>
<g class="dt"><text x="260" y="35">Home</text><text x="90" y="145">Trips</text><text x="260" y="145">Boats</text><text x="430" y="145">Contact</text></g></svg>
<h2>Linear</h2>
<p>Pages follow one another in order. Use it for a story, a quiz or step-by-step instructions.</p>
<svg class="diagram" viewBox="0 0 520 60" role="img" aria-label="Home, Step 1, Step 2 and Step 3 joined in a line">
<g class="dl"><path d="M110 30H140M240 30H270M370 30H400"/></g><g class="db"><rect x="10" y="10" width="100" height="40"/><rect x="140" y="10" width="100" height="40"/><rect x="270" y="10" width="100" height="40"/><rect x="400" y="10" width="100" height="40"/></g>
<g class="dt"><text x="60" y="35">Home</text><text x="190" y="35">Step 1</text><text x="320" y="35">Step 2</text><text x="450" y="35">Step 3</text></g></svg>`,
  watch: ["Draw a box for every page, and label each one.", "Show external links too, if the site has any."],
  task: "Draw a hierarchical structure for a football club site with a home page and pages for fixtures, players and news.",
  answerText: "Home goes at the top, with a separate line down to each of Fixtures, Players and News."
});

page("web", {
  id: "wireframe", group: "Plan", title: "Draw a wireframe of a page",
  words: "wireframe user interface design layout low-fidelity prototype",
  intro: "A wireframe shows what goes where. It does not need to look good, but it needs labels.",
  guide: `
<svg class="diagram wire" viewBox="0 0 520 330" role="img" aria-label="Wireframe with navigation links at the top, then a heading, a paragraph, an image and an audio clip">
<g class="db"><rect x="10" y="10" width="500" height="310"/><rect x="30" y="25" width="460" height="34"/><rect x="30" y="72" width="460" height="36"/><rect x="30" y="121" width="460" height="46"/><rect x="30" y="180" width="460" height="80"/><rect x="30" y="273" width="460" height="34"/></g>
<g class="dt"><text x="260" y="47">Links: Home, Trips, Contact (internal)</text><text x="260" y="95">Heading: Trips around the bay</text><text x="260" y="149">Paragraph: what you will see on the trip</text><text x="260" y="225">Image: boat.jpg</text><text x="260" y="295">Audio: waves.mp3, with controls</text></g></svg>
<h2>What to include</h2>
<ul><li>Navigation links, and where each one goes</li><li>Headings and text</li><li>Each image, audio or video clip, with its file type</li><li>The order of everything, from top to bottom</li></ul>`,
  watch: ["Keep the navigation in the same place on every page. That is consistency.",
          "If you build from a supplied wireframe, check your page against it as you go. The order counts."],
  task: "Draw a wireframe for a contact page with links, a heading, an email address and a picture of the office.",
  answerText: "Check that every item has a label, that the links go in the same place as on your other pages, and that the image has a file type."
});

page("web", {
  id: "media", group: "Plan", title: "Choose file formats and stay legal",
  words: "file formats wav mp3 jpeg gif png compression copyright resolution colour depth sampling rate",
  intro: "The format affects file size, quality and how quickly a page loads.",
  guide: `
<table><thead><tr><th>Format</th><th>Good for</th><th>Remember</th></tr></thead><tbody>
<tr><td>JPEG</td><td>Photographs</td><td>Compressed, up to 16.7 million colours, no transparency</td></tr>
<tr><td>PNG</td><td>Logos and graphics</td><td>Allows transparency and many colours, no animation</td></tr>
<tr><td>GIF</td><td>Simple animations</td><td>256 colours at most, allows transparency</td></tr>
<tr><td>MP3</td><td>Sound on web pages</td><td>Compressed, so smaller files with some quality lost</td></tr>
<tr><td>WAV</td><td>Top-quality sound</td><td>Usually uncompressed, so large files</td></tr></tbody></table>
<h2>What makes a file bigger</h2>
<ul><li><b>Images:</b> higher resolution and higher colour depth</li><li><b>Sound:</b> higher sampling rate</li><li>Compression makes files smaller, so pages load faster.</li></ul>
<h2>Copyright</h2>
<p>The Copyright, Designs and Patents Act 1988 covers text, photos, music and video. Use your own, get permission from the owner, or use material with a licence that allows it.</p>`,
  watch: ["Finding a picture on a search engine does not mean that you can use it."],
  task: "A site needs a logo with a see-through background. Which format would you choose, and why?",
  answerText: "PNG, because it allows transparency and can show many colours."
});

/* ---------- HTML ---------- */
page("web", {
  id: "skeleton", group: "HTML", title: "Start a web page",
  words: "html head title body skeleton template tags structure",
  intro: "Every page has the same basic structure. Start with this, then add your content to the body.",
  html: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Bay Boat Trips</title>
</head>
<body>
    <h1>Bay Boat Trips</h1>
    <p>Sailing every day from April to October.</p>
</body>
</html>`,
  notes: [[3, "The head holds information about the page."],
          [4, "The title appears on the browser tab, not on the page."],
          [6, "Everything visitors see goes between `<body>` and `</body>`."],
          [9, "Most tags come in pairs. The closing one has a `/`."]],
  watch: ["Save the file with a name that ends in `.html`.", "Close tags in reverse order: the last one opened is the first one closed."],
  task: "Change the tab title to “Home” and add a second paragraph.",
  answer: String.raw`<!DOCTYPE html>
<html>
<head>
    <title>Home</title>
</head>
<body>
    <h1>Bay Boat Trips</h1>
    <p>Sailing every day from April to October.</p>
    <p>Dogs are welcome on board.</p>
</body>
</html>`
});

page("web", {
  id: "headings", group: "HTML", title: "Add headings and paragraphs",
  words: "h1 h2 h3 p heading paragraph text",
  intro: "Headings go from `<h1>`, the biggest, down to `<h6>`. Use `<p>` for ordinary text.",
  html: String.raw`<html>
<head>
    <title>Trips</title>
</head>
<body>
    <h1>Our trips</h1>

    <h2>Seal Island</h2>
    <p>A two-hour trip to see the seals.</p>

    <h2>Sunset cruise</h2>
    <p>An evening sail around the bay.</p>
</body>
</html>`,
  notes: [[6, "One main heading for the page."],
          [8, "Smaller headings for each section."],
          [9, "Each block of text gets its own paragraph."]],
  watch: ["Pressing Enter in your HTML does not start a new line on the page. Use a new `<p>`."],
  task: "Add a third trip with its own heading and paragraph.",
  answer: String.raw`<html>
<head>
    <title>Trips</title>
</head>
<body>
    <h1>Our trips</h1>

    <h2>Seal Island</h2>
    <p>A two-hour trip to see the seals.</p>

    <h2>Sunset cruise</h2>
    <p>An evening sail around the bay.</p>

    <h2>Fishing trip</h2>
    <p>Rods and bait are included.</p>
</body>
</html>`
});

page("web", {
  id: "lists", group: "HTML", title: "Make a list",
  words: "ul ol li ordered unordered bullet numbered list",
  intro: "Use `<ul>` for bullet points and `<ol>` for numbers. Each item goes in an `<li>`.",
  html: String.raw`<html>
<head>
    <title>What to bring</title>
</head>
<body>
    <h2>What to bring</h2>
    <ul>
        <li>Waterproof jacket</li>
        <li>Binoculars</li>
    </ul>

    <h2>How to book</h2>
    <ol>
        <li>Choose a trip</li>
        <li>Phone the office</li>
        <li>Pay on the day</li>
    </ol>
</body>
</html>`,
  notes: [[7, "Unordered list: bullet points, when the order does not matter."],
          [8, "One list item."],
          [13, "Ordered list: numbered for you, when the order does matter."]],
  watch: ["Do not type the numbers yourself. `<ol>` adds them.", "Close the list with `</ul>` or `</ol>`."],
  task: "Make a numbered list of your top 3 islands.",
  answer: String.raw`<html>
<head>
    <title>Islands</title>
</head>
<body>
    <h2>My top 3 islands</h2>
    <ol>
        <li>Mull</li>
        <li>Skye</li>
        <li>Arran</li>
    </ol>
</body>
</html>`
});

page("web", {
  id: "images", group: "HTML", title: "Add a picture at the right size",
  words: "img image src width height picture graphic photo alt",
  intro: "`<img>` shows a picture. Set the width and height in pixels.",
  html: String.raw`<html>
<head>
    <title>Our boat</title>
</head>
<body>
    <h1>Our boat</h1>
    <img src="boat.jpg" alt="A red sailing boat" width="300" height="200">
    <p>The Kestrel carries 12 passengers.</p>
</body>
</html>`,
  notes: [[7, "`src` is the file name. `alt` describes the picture. `width` and `height` are in pixels. There is no closing tag."]],
  watch: ["The file name must match exactly, including the ending and any capital letters.",
          "Keep the picture in the same folder as the page, or include the folder name: `images/boat.jpg`.",
          "Only write the number in `width` and `height`, not “px”."],
  task: "Add a second picture, `harbour.jpg`, 150 pixels wide and 100 pixels high.",
  answer: String.raw`<html>
<head>
    <title>Our boat</title>
</head>
<body>
    <h1>Our boat</h1>
    <img src="boat.jpg" alt="A red sailing boat" width="300" height="200">
    <p>The Kestrel carries 12 passengers.</p>
    <img src="harbour.jpg" alt="The harbour" width="150" height="100">
</body>
</html>`
});

page("web", {
  id: "links", group: "HTML", title: "Link to other pages",
  words: "a href hyperlink anchor internal external relative absolute addressing navigation",
  intro: "The `<a>` tag makes a hyperlink. Internal links go to your own pages. External links go to another website.",
  html: String.raw`<html>
<head>
    <title>Home</title>
</head>
<body>
    <p>
        <a href="trips.html">Trips</a>
        <a href="contact.html">Contact</a>
    </p>
    <h1>Bay Boat Trips</h1>
    <p>Check the <a href="https://www.metoffice.gov.uk">weather forecast</a>.</p>
    <a href="trips.html"><img src="boat.jpg" alt="See our trips" width="150" height="100"></a>
</body>
</html>`,
  notes: [[7, "**Internal link, relative address:** just the file name, because the page is in the same folder."],
          [11, "**External link, absolute address:** the full address, starting with `https://`."],
          [12, "Put an image inside the `<a>` tag to make it a link."]],
  watch: ["Without `https://`, the browser looks for a file with that name in your own folder.",
          "The words between the tags are what visitors click. Do not leave them empty."],
  task: "Add an internal link to `boats.html` and an external link to `https://www.nature.scot`.",
  answer: String.raw`<html>
<head>
    <title>Home</title>
</head>
<body>
    <p>
        <a href="trips.html">Trips</a>
        <a href="contact.html">Contact</a>
        <a href="boats.html">Boats</a>
    </p>
    <h1>Bay Boat Trips</h1>
    <p>Read about <a href="https://www.nature.scot">Scottish wildlife</a>.</p>
</body>
</html>`
});

page("web", {
  id: "audio-video", group: "HTML", title: "Add sound and video",
  words: "audio video controls source mp3 mp4 media",
  intro: "`<audio>` and `<video>` work in almost the same way. Remember `controls`, so that visitors can press play.",
  html: String.raw`<html>
<head>
    <title>Sights and sounds</title>
</head>
<body>
    <h2>Listen to the waves</h2>
    <audio controls>
        <source src="waves.mp3" type="audio/mpeg">
    </audio>

    <h2>Watch a trip</h2>
    <video width="320" height="180" controls>
        <source src="trip.mp4" type="video/mp4">
    </video>
</body>
</html>`,
  notes: [[7, "`controls` shows the play button and volume."],
          [8, "The sound file and its type."],
          [12, "A video can have a width and height, like an image."]],
  watch: ["Without `controls`, an audio clip is invisible.",
          "These tags need closing: `</audio>` and `</video>`.",
          "`<audio src=\"waves.mp3\" controls></audio>` on one line works too."],
  task: "Change the video so that it is 480 pixels wide and 270 pixels high.",
  answer: String.raw`<html>
<head>
    <title>Sights and sounds</title>
</head>
<body>
    <h2>Watch a trip</h2>
    <video width="480" height="270" controls>
        <source src="trip.mp4" type="video/mp4">
    </video>
</body>
</html>`
});

page("web", {
  id: "divs", group: "HTML", title: "Group parts of a page with div",
  words: "div division section id group",
  intro: "A `<div>` is a container. It marks off part of a page so that you can style it with CSS.",
  html: String.raw`<html>
<head>
    <title>Bay Boat Trips</title>
    <style>
        #welcome {background-color: lightblue;}
        #prices {background-color: lightyellow;}
    </style>
</head>
<body>
    <div id="welcome">
        <h1>Welcome aboard</h1>
        <p>Boat trips for all ages.</p>
    </div>

    <div id="prices">
        <h2>Prices</h2>
        <p>Adults £18, children £9.</p>
    </div>
</body>
</html>`,
  notes: [[5, "Styles everything inside the div with the id `welcome`."],
          [10, "Starts a section and gives it a name."],
          [13, "Ends that section."]],
  watch: ["Every `<div>` needs its own `</div>`. Indent what is inside, so that you can see which is which.",
          "On its own, a div looks like nothing. You see it only when CSS is applied."],
  task: "Add a third div with the id `opening` for opening times, and give it a background colour.",
  answer: String.raw`<html>
<head>
    <title>Bay Boat Trips</title>
    <style>
        #welcome {background-color: lightblue;}
        #opening {background-color: lightgreen;}
    </style>
</head>
<body>
    <div id="welcome">
        <h1>Welcome aboard</h1>
        <p>Boat trips for all ages.</p>
    </div>

    <div id="opening">
        <h2>Opening times</h2>
        <p>Every day from 9am to 5pm.</p>
    </div>
</body>
</html>`
});

/* ---------- CSS ---------- */
page("web", {
  id: "css-rule", group: "CSS", title: "Write a complete CSS rule",
  words: "css rule selector property value colour font size family align background text",
  intro: "A rule says which part of the page to style and how. These five properties cover most of what you need.",
  html: String.raw`<html>
<head>
    <title>Trips</title>
    <style>
        body {background-color: aliceblue;}
        h1 {
            font-family: Verdana;
            font-size: 32px;
            color: darkblue;
            text-align: center;
        }
        p {font-family: Arial; font-size: 18px;}
    </style>
</head>
<body>
    <h1>Our trips</h1>
    <p>Choose from three trips around the bay.</p>
</body>
</html>`,
  notes: [[4, "An **internal** stylesheet goes in `<style>`, inside the head."],
          [5, "Styling `body` affects the whole page."],
          [6, "The **selector** says what to style: every `<h1>`."],
          [8, "**Property**, colon, **value**, semicolon. Sizes need `px`."],
          [9, "`color` is the text colour. Use the American spelling."],
          [11, "The closing bracket ends the rule."]],
  watch: ["Tick off every property you were asked for. Colour and font without the size is an incomplete rule, and can lose the mark.",
          "Use a colon in CSS, not an equals sign: `color: red;`.",
          "No space between the number and `px`."],
  task: "Style `h2` in Georgia, 24 pixels, dark green and aligned to the right. Add an `<h2>` to test it.",
  answer: String.raw`<html>
<head>
    <title>Trips</title>
    <style>
        h2 {
            font-family: Georgia;
            font-size: 24px;
            color: darkgreen;
            text-align: right;
        }
    </style>
</head>
<body>
    <h2>Seal Island</h2>
    <p>A two-hour trip to see the seals.</p>
</body>
</html>`
});

page("web", {
  id: "external-css", group: "CSS", title: "Use one stylesheet for every page",
  words: "external stylesheet link rel href css file",
  intro: "An external stylesheet is a separate `.css` file. Link every page to it, and one change updates the whole site.",
  html: String.raw`<html>
<head>
    <title>Home</title>
    <link rel="stylesheet" type="text/css" href="styles.css">
</head>
<body>
    <h1>Bay Boat Trips</h1>
    <p>Sailing every day from April to October.</p>
</body>
</html>`,
  css: String.raw`body {background-color: lightyellow;}
h1 {font-family: Tahoma; font-size: 36px; color: teal;}
p {font-family: Tahoma; font-size: 16px; color: black;}`,
  notes: [[4, "Goes in the head. `href` is the name of your CSS file."]],
  cssNotes: [[1, "No `<style>` tags in this file. It contains only rules."]],
  watch: ["If no styles appear, check the `<link>` line first: the spelling of `stylesheet`, and the file name.",
          "The CSS file name must end in `.css`."],
  task: "In the CSS, change the background to lavender and the heading to purple. Then break the `href` on purpose to see what happens.",
  answerFile: "css",
  answer: String.raw`body {background-color: lavender;}
h1 {font-family: Tahoma; font-size: 36px; color: purple;}
p {font-family: Tahoma; font-size: 16px; color: black;}`
});

page("web", {
  id: "class-id", group: "CSS", title: "Style only some parts of a page",
  words: "class id selector dot hash css",
  intro: "Use a class for a style that you want in several places. Use an id for one particular part of the page.",
  html: String.raw`<html>
<head>
    <title>Trips</title>
    <link rel="stylesheet" type="text/css" href="styles.css">
</head>
<body>
    <p id="offer">Half price this weekend!</p>

    <p class="trip">Seal Island</p>
    <p>Two hours, leaving at 10am.</p>

    <p class="trip">Sunset cruise</p>
    <p>Three hours, leaving at 7pm.</p>
</body>
</html>`,
  css: String.raw`#offer {
    background-color: gold;
    font-size: 24px;
    text-align: center;
}

.trip {
    color: darkred;
    font-family: Georgia;
    font-size: 20px;
}`,
  notes: [[7, "`id` names one element. Use each id once on a page."],
          [9, "`class` can be used as many times as you like."],
          [12, "The same class again, so it gets the same style."]],
  cssNotes: [[1, "A **hash** for an id."], [7, "A **dot** for a class."]],
  watch: ["The dot or hash goes in the CSS only. In the HTML write `class=\"trip\"`, not `class=\".trip\"`.",
          "Writing the CSS is half the job. You must also add the class or id to the HTML.",
          "If you are given a stylesheet, find out what each id and class is for before you change anything."],
  task: "Add a class called `time` with grey text, 14 pixels, in Verdana. Apply it to both lines that give times.",
  answer: String.raw`<html>
<head>
    <title>Trips</title>
    <style>
        .time {color: grey; font-size: 14px; font-family: Verdana;}
    </style>
</head>
<body>
    <p>Seal Island</p>
    <p class="time">Two hours, leaving at 10am.</p>

    <p>Sunset cruise</p>
    <p class="time">Three hours, leaving at 7pm.</p>
</body>
</html>`
});

/* ---------- JavaScript ---------- */
page("web", {
  id: "mouse-image", group: "JavaScript", title: "Swap a picture when the mouse is over it",
  words: "javascript onmouseover onmouseout rollover image src interactive",
  intro: "JavaScript reacts to what the visitor does. You need two mouse events: `onmouseover` and `onmouseout`.",
  html: String.raw`<html>
<head>
    <title>Day and night</title>
</head>
<body>
    <h2>Move your mouse over the picture</h2>
    <img src="day.png" alt="The bay" width="300" height="200"
         onmouseover="this.src='night.png'"
         onmouseout="this.src='day.png'">
</body>
</html>`,
  notes: [[7, "The picture shown to begin with."],
          [8, "When the mouse moves onto the picture, `this` picture's source changes."],
          [9, "When the mouse moves off, it changes back."]],
  watch: ["Use single quotes inside double quotes, or the code ends too early.",
          "Include both events. Without `onmouseout`, the picture never changes back.",
          "If you are asked to explain the JavaScript, describe what happens on your own page: which picture changes, and when."],
  task: "Start with the night picture and change to day when the mouse is over it.",
  answer: String.raw`<html>
<head>
    <title>Night and day</title>
</head>
<body>
    <img src="night.png" alt="The bay" width="300" height="200"
         onmouseover="this.src='day.png'"
         onmouseout="this.src='night.png'">
</body>
</html>`
});

page("web", {
  id: "mouse-style", group: "JavaScript", title: "Change text when the mouse is over it",
  words: "javascript onmouseover onmouseout style colour size text interactive",
  intro: "The same two events can change the colour or size of text.",
  html: String.raw`<html>
<head>
    <title>Book now</title>
</head>
<body>
    <h2 onmouseover="this.style.color='red'"
        onmouseout="this.style.color='black'">Book your trip today</h2>

    <p onmouseover="this.style.fontSize='28px'"
       onmouseout="this.style.fontSize='16px'">Phone the office to reserve a seat.</p>
</body>
</html>`,
  notes: [[6, "Turns the heading red while the mouse is over it."],
          [7, "Turns it black again."],
          [9, "In JavaScript, `font-size` is written `fontSize`."]],
  watch: ["Capital letters matter: `fontSize`, not `fontsize`.", "There is no hyphen in JavaScript: `backgroundColor`, not `background-color`."],
  task: "Make the paragraph's background turn yellow when the mouse is over it, and white again when it leaves.",
  answer: String.raw`<html>
<head>
    <title>Book now</title>
</head>
<body>
    <p onmouseover="this.style.backgroundColor='yellow'"
       onmouseout="this.style.backgroundColor='white'">Phone the office to reserve a seat.</p>
</body>
</html>`
});

/* ---------- Combine ---------- */
page("web", {
  id: "whole-page", group: "Combine ideas", title: "See a whole page put together",
  words: "complete example page html css link div image list audio javascript",
  intro: "This page uses most of the ideas in this section. Change one thing at a time and watch the preview.",
  html: String.raw`<html>
<head>
    <title>Trips</title>
    <link rel="stylesheet" type="text/css" href="styles.css">
</head>
<body>
    <div id="menu">
        <a href="index.html">Home</a>
        <a href="contact.html">Contact</a>
    </div>

    <div id="main">
        <h1>Seal Island trip</h1>
        <img src="boat.jpg" alt="Our boat" width="240" height="160">
        <p class="price"
           onmouseover="this.style.color='green'"
           onmouseout="this.style.color='black'">Adults £18, children £9</p>
        <h2>What you may see</h2>
        <ul>
            <li>Grey seals</li>
            <li>Gannets</li>
        </ul>
    </div>
</body>
</html>`,
  css: String.raw`body {background-color: white; font-family: Verdana;}

#menu {background-color: lightsteelblue; text-align: right;}

#main {background-color: aliceblue;}

h1 {color: navy; font-size: 30px;}
h2 {color: navy; font-size: 20px;}

.price {font-size: 18px; text-align: left;}`,
  notes: [[4, "Joins the page to its stylesheet."], [7, "The navigation has its own div, so it can be styled separately."],
          [8, "Internal links."], [15, "One element can have a class and mouse events."]],
  cssNotes: [[1, "Setting the font on `body` saves repeating it in every rule."], [3, "Matches `id=\"menu\"` in the HTML."]],
  watch: ["Build in small steps and check the preview after each one. It is much easier to find a mistake in two new lines than in twenty."],
  task: "Add a second picture, `harbour.jpg`, below the list. Then give both headings a different colour in the CSS.",
  answerText: "Put <img src=\"harbour.jpg\" alt=\"The harbour\" width=\"240\" height=\"160\"> after </ul>, then change navy in the h1 and h2 rules."
});

/* ---------- Test and evaluate ---------- */
page("web", {
  id: "web-testing", group: "Test and evaluate", title: "Test a website",
  words: "testing links navigation media consistency matches design",
  intro: "Say exactly what you would do and what you expect to see.",
  guide: `
<table><thead><tr><th>What to check</th><th>Example test</th><th>Expected result</th></tr></thead><tbody>
<tr><td>Matches the design</td><td>Compare the trips page with its wireframe</td><td>The image is above the paragraph, as in the wireframe</td></tr>
<tr><td>Links and navigation</td><td>Click “Contact” on the home page</td><td>The contact page opens</td></tr>
<tr><td>Media</td><td>Press play on the audio clip</td><td>The waves sound plays</td></tr>
<tr><td>Consistency</td><td>Open every page in turn</td><td>The menu is in the same place, with the same colours and fonts</td></tr>
<tr><td>Mouse events</td><td>Move the mouse on and off the picture</td><td>It changes to night, then back to day</td></tr></tbody></table>`,
  watch: ["“Check that it works” is too vague. Name the link, image or clip."],
  task: "Write a test for the external link on a page, with its expected result.",
  answerText: "For example: click “weather forecast” on the home page. Expected result: the Met Office website opens."
});

page("web", {
  id: "evaluate-site", group: "Test and evaluate", title: "Evaluate your website",
  words: "evaluation fitness for purpose functional requirements",
  intro: "A website is fit for purpose if it meets its requirements. Take them one at a time and say how your page meets each one, or does not.",
  guide: `
<table><thead><tr><th>Requirement</th><th>Too general</th><th>Better</th></tr></thead><tbody>
<tr><td>The trips page should have a photo of the boat</td><td>My website is good and has images.</td><td>It is met: <code>boat.jpg</code> is under the main heading on the trips page.</td></tr>
<tr><td>Each page should link to the home page</td><td>The links work.</td><td>It is partly met: the trips page has a link to <code>index.html</code>, but the contact page does not.</td></tr></tbody></table>
<h2>A pattern that works</h2>
<ol><li>State the requirement.</li><li>Say whether it is met.</li><li>Point to the part of your page that proves it.</li></ol>`,
  watch: ["“It looks nice” is an opinion, not an evaluation against the requirements.",
          "Saying that a requirement is not met is fine, as long as it is true and you explain it."],
  task: "Write an evaluation for this requirement, using the page in “See a whole page put together”: “The page should have a list of wildlife.”",
  answerText: "For example: this is met, because the page has an unordered list under “What you may see” with grey seals and gannets."
});
