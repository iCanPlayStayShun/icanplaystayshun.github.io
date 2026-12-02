# iCanPlayStayShun's video game history

This is a trip down (my) memory lane. I keep track of the games I played.

Born '77 the earliest games I can remember playing start in the sweet 80s.

## Website

The site is prepared for <https://icanplaystayshun.github.io/> using GitHub Pages and Jekyll. It publishes the gaming journal only, with local images and a custom dark, mobile-friendly theme. It does not include the private whole-blog archive.

### Publish

1. Commit and push these files to the branch you want to publish.
2. In GitHub, open **Settings → Pages**.
3. Select **Deploy from a branch**, choose that branch, and select **/ (root)**.
4. Save and wait for GitHub's Pages build to finish.

No custom Actions workflow, paid hosting, analytics, or external fonts are required.

### Maintain

- This directory is the authoritative journal: make all new entries, corrections, and image additions here. The parent project's `Games/` directory is preserved original input, not an editing location; the former `Wiki/` copy has been retired. There is no synchronization with `Games/`.
- The eleven decade/year Markdown files (`198x.md`–`201x.md` and `2020.md`–`2026.md`) are the journal pages. The 2010s page includes 2018 and 2019 as year sections. Edit their Markdown below the YAML front matter.
- Keep the YAML front matter and the `{% raw %}` / `{% endraw %}` markers intact; write journal content between those markers.
- Keep game entries at H3 (`###`); decade year sections use H2 (`##`). Ratings remain separate paragraphs.
- Entries from 2010 onward follow the order played; preserve their current order rather than alphabetizing them.
- Images live in `Images/`. Existing thumbnails link to the full-size originals. Use relative image paths and URL-encode spaces/parentheses when adding filenames.
- Standalone journal images automatically link to their original image files when JavaScript is enabled; existing thumbnail links are preserved. For clickable images without JavaScript, use `[![Description](Images/local/cover.jpg)](Images/local/cover.jpg)`.
- Use `.html` for website page links, including anchors where needed.
- Previous/next links at the bottom of journal pages are generated automatically by `_includes/journal-pagination.html` from the chronological `periods` list in `_config.yml`.
- To add a year, copy an existing yearly page, change its title and permalink, keep `journal: true`, and add its label and link to `periods` in `_config.yml`. Update the latest-journal link and displayed year range in `index.md` as needed, then restart the local preview after changing `_config.yml`.
- Entry counts and the journal-page count are calculated automatically at build time. Each H3 (`###`) heading counts as one entry, including hardware, DLCs, and replays; H2 year headings do not count. Use `###` only for entry titles. No manual count updates are needed.
- Theme files are `_layouts/default.html`, `assets/site.css`, and `assets/site.js`; `_includes/entry-count.html` calculates entry counts using built-in Liquid and Markdown rendering, without a custom plugin.
- `about.md` describes the rating systems; older ratings should not be silently converted to five-star scores.
- `image-archive.md` preserves the original image download verification record and is excluded from the published website.

Original game notes and ratings are preserved, including replays, missing ratings, and uncertain title/cover choices. Some old blog references may no longer be publicly accessible.

### Preview locally

With Ruby and Bundler installed:

```sh
bundle install
bundle exec jekyll serve
```

Open <http://localhost:4000/>. The site is built by GitHub Pages; serving the raw repository with a plain HTTP server does not process Markdown or Liquid templates.
