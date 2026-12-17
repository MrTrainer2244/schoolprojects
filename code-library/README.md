# Code libraries

Three libraries of short examples: `national-5/code-library`, `higher/code-library` and `advanced-higher/code-library`.
They share the files in this folder, so keep it in place. Nothing needs installing, and they work without an internet connection.

## Change or add a page

In each library, `software.js` and `web.js` hold the pages.

- On GitHub, open the file, select the pencil, edit, and select **Commit changes**.
- To add a page, copy an existing `page(...)` block and change it. Each `id` must be different.
- To remove a page, delete its whole block, from `page(` to `});`. Check whether another page links to it.

| Part | What it does |
|---|---|
| `id` | The end of the page's address, such as `#running-total` |
| `group` | The heading it is listed under |
| `title`, `intro` | The heading and the first sentence |
| `words` | Extra words that the search should find |
| `code` | Python to run. Web pages use `html` and, if needed, `css`. Queries use `sql` |
| `notes` | Highlighted lines: `[line number, "explanation"]`. For the CSS, use `cssNotes` |
| `files`, `writes` | Data files that the program reads, and files that it writes |
| `setup`, `table` | The practice database |
| `blocks` | Code that is shown but not run, such as PHP |
| `watch` | The points under "Watch out" |
| `task`, `answer`, `answerText` | The task, with an answer in code or in words |

If a library goes blank after an edit, look for a missing comma, quote mark or bracket. **History** on GitHub shows the earlier version.

## Good to know

- PHP cannot run in a browser. The Advanced Higher pages show saved results, kept in `advanced-higher/code-library/results.js`. If you change the PHP, update or delete the matching result.
- The practice database uses SQLite, which runs every query here in the same way as MySQL. Some other MySQL features are not available.
- To use the libraries from a shared drive, copy the whole repository and open `index.html`.
- The examples are general on purpose. Do not add pages based on a live assessment task.

## Credits

[Skulpt](https://skulpt.org) runs the Python and [sql.js](https://sql.js.org) runs the SQL. The typeface is Atkinson Hyperlegible Next. Their licences are in `lib`.
