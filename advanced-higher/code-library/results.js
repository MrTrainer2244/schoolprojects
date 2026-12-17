/* What each PHP page sends to the visitor. Saved by running the PHP on the web pages once. */
const RESULTS = {
  "php-form": "<!DOCTYPE html>\n<html>\n<head>\n    <title>Results</title>\n</head>\n<body>\n<h2>Your search</h2><p>Bothies in Highlands for 4 people</p></body>\n</html>",
  "php-decisions": "Night 1: £22<br>Night 2: £22<br>Night 3: £22<br><p>Total: £66</p>",
  "php-connect": "<table border='1'><tr><th>Bothy</th><th>Places</th></tr><tr><td>Corrour</td><td>8</td></tr><tr><td>Hutchison</td><td>10</td></tr><tr><td>Lairig Leacach</td><td>6</td></tr><tr><td>Shenavall</td><td>14</td></tr><tr><td>Tunskeen</td><td>6</td></tr><tr><td>White Laggan</td><td>12</td></tr></table>",
  "php-query": "<p>2 found in Galloway</p><p>Tunskeen, 420 metres</p><p>White Laggan, 260 metres</p>",
  "php-change": "<p>Corrour now sleeps 9</p>",
  "sessions": "<!DOCTYPE html>\n<html>\n<head>\n    <title>Menu</title>\n</head>\n<body>\n<h2>Hello Eilidh</h2><p><a href='search.php'>Find a bothy</a></p><p><a href='logout.php'>Log out</a></p></body>\n</html>",
  "session-end": "<!DOCTYPE html>\n<html>\n<head>\n    <title>Logged out</title>\n</head>\n<body>\n    <p>You have been logged out.</p>\n    <p><a href=\"login.html\">Log in again</a></p>\n</body>\n</html>"
};
