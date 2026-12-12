// Shared header and footer. Edit them here and every page updates.
const PAGES = [["index.html","Home"],["team.html","Team"],["season.html","Season"],["robot.html","Robot"],["sponsors.html","Sponsors"],["contact.html","Contact"]];
const here = location.pathname.split("/").pop().replace(/\.html$/, "") || "index";
const links = PAGES.map(([file, name]) =>
  `<a href="${file}"${file === here + ".html" ? ' aria-current="page"' : ""}>${name}</a>`).join("");

document.getElementById("site-header").outerHTML = `
<header>
  <a class="brand" href="index.html"><img src="logo.svg" alt="Usually Functional, home"></a>
  <nav aria-label="Main">${links}</nav>
</header>`;

document.getElementById("site-footer").outerHTML = `
<footer>
  <span class="tile"><img src="mark.svg" alt=""></span>
  <span>&copy; 2026-27 Usually Functional, FTC Team 33943</span>
  <span>Hornsby, Sydney</span>
</footer>`;
