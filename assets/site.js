(() => {
  "use strict";
  const journal = document.querySelector(".journal");
  if (!journal) return;

  // Preserve historic rating scales: only replace literal emoji shortcodes,
  // never infer a numerical score from the old symbols.
  for (const paragraph of journal.querySelectorAll("p")) {
    const text = paragraph.textContent.trim();
    if (/^(?:(?:★|☆|✯|⭐)|:star:|\s)+$/.test(text) && text) {
      paragraph.textContent = text.replaceAll(":star:", "★");
      paragraph.classList.add("rating");
    }
  }

  const contents = document.querySelector("#page-contents");
  if (!contents) return;
  let number = 0;
  for (const heading of journal.querySelectorAll("h2, h3")) {
    // Jekyll normally supplies heading IDs. This fallback avoids collisions.
    if (!heading.id) {
      do { number += 1; } while (document.getElementById(`entry-${number}`));
      heading.id = `entry-${number}`;
    }
    const link = document.createElement("a");
    link.href = `#${heading.id}`;
    link.textContent = heading.textContent;
    if (heading.tagName === "H2") link.className = "toc-year";
    contents.append(link);
  }
  if (contents.children.length) document.querySelector(".journal-sidebar").hidden = false;
})();
