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
- The nine `198x.md`–`2026.md` files are the journal pages. Edit their Markdown below the YAML front matter.
- Keep the YAML front matter and the `{% raw %}` / `{% endraw %}` markers intact; write journal content between those markers.
- Keep game entries at H3 (`###`); decade year sections use H2 (`##`). Ratings remain separate paragraphs.
- Images live in `Images/`. Existing thumbnails link to the full-size originals. Use relative image paths and URL-encode spaces/parentheses when adding filenames.
- Use `.html` for website page links, including anchors where needed.
- To add a year, copy an existing yearly page, change its title and permalink, and add its link and entry count to `periods` in `_config.yml`.
- Update the summary counts in `index.md` when adding entries.
- Theme files are `_layouts/default.html`, `assets/site.css`, and `assets/site.js`.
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
