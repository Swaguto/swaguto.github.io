# Rohith Iruku’s portfolio and technical blog

The source for [swaguto.github.io](https://swaguto.github.io/). GitHub Pages builds the Jekyll site from the root of `main`.

## Edit the site

- **Introduction** — Edit `index.html`. Profile links and the public email address are in `_config.yml`.
- **Projects** — Update `_data/projects.yml`. The first two appear on the homepage.
- **Writing** — Add a Markdown file to `_posts/` named `YYYY-MM-DD-short-title.md`. The archive and homepage update automatically. Keep the filename stable to preserve its URL.

Use this front matter for a new post.

```yaml
---
title: A descriptive title
description: A short sentence for the writing archive.
---
```

The three initial posts use `sample: true` to display their status. Remove those files when you replace the examples with your writing. Use normal Markdown for headings and fenced code blocks. The softmax example shows how to include MathML for display equations.

## Preview locally

With Ruby 3.3 and Bundler installed, run:

```sh
bundle install
bundle exec jekyll serve
```

Open `http://localhost:4000`. Push changes to `main` to update the live site.
