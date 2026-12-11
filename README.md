# armstro.ca

Source for [armstro.ca](https://www.armstro.ca), James Armstrong's blog on engineering leadership and building software.

Built with Jekyll and served by GitHub Pages from `master`.

## Running locally

```sh
bundle install
bundle exec jekyll serve --watch
```

Then open http://localhost:4000/. Use `--drafts` to include posts from `_drafts/`.

If your system Ruby is too old, `docker compose up` runs the same thing in a container.

## Layout

- `_posts/`: published posts, named `YYYY-MM-DD-title.md`
- `_drafts/`: unpublished drafts
- `_ideas/`: short posts pulled from Bluesky by `.github/workflows/fetch-bluesky-posts.yml`
- `_layouts/`, `_includes/`: templates
- `css/main.scss`: all site styles
- `images/`: image assets

## Licence

The site was originally based on the [Jekyll-Uno](https://github.com/joshgerdes/jekyll-uno) theme (MIT, see `LICENSE`). Post content is © James Armstrong.
