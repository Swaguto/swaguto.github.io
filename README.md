# Rohith Iruku’s portfolio and technical blog

The source for [swaguto.github.io](https://swaguto.github.io/). GitHub Pages builds the Jekyll site from the root of `main`.

## Edit the site

- **Introduction** — Edit `index.html`. Profile links and the public email address are in `_config.yml`.
- **Portrait** — Replace `assets/images/portrait.jpg` with a square photo. To use a different filename, update `portrait` in `index.html`.
- **Projects** — Replace `[]` in `_data/projects.yml` with entries containing `title`, `topic`, `url`, and `description`. The first two appear on the homepage.
- **Writing** — Add a Markdown file to `_posts/` named `YYYY-MM-DD-short-title.md`. The archive and homepage update automatically. Keep the filename stable to preserve its URL.

Use this front matter for a new post.

```yaml
---
title: A descriptive title
description: A short sentence for the writing archive.
---
```

Write the article below the front matter using Markdown. Posts and projects appear under their homepage headings as you add them. The corresponding navigation links appear when each section has entries.

## Preview locally

With Ruby 3.3 and Bundler installed, run:

```sh
bundle install
bundle exec jekyll serve
```

Open `http://localhost:4000`. Push changes to `main` to update the live site.
