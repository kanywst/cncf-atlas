<img src="assets/banner.svg" alt="CNCF Atlas: every CNCF project on one map" width="100%" />

# CNCF Atlas

[![CI](https://img.shields.io/github/actions/workflow/status/kanywst/cncf-atlas/ci.yml?style=flat-square&label=CI)](https://github.com/kanywst/cncf-atlas/actions/workflows/ci.yml)

CNCF Atlas is a site that explains CNCF projects: what each one is, how it works and when to use it.

**Site: <https://kanywst.github.io/cncf-atlas/>** (English, with Japanese at [/ja/](https://kanywst.github.io/cncf-atlas/ja/)) · [日本語の README](./README.ja.md)

Every Graduated and Incubating project, and some Sandbox ones, has a deep-dive written from the project's source at a pinned commit. The other Sandbox projects are one-line cards that link to their repositories.

Each deep-dive has the same six sections:

| Section | Contents |
| --- | --- |
| Overview | What it is, when to use it, the key facts |
| History | Where it came from |
| Architecture | The components and how a request flows through them |
| Adoption & Ecosystem | Who runs it (with sources), related projects, alternatives |
| Internals | The code paths that matter, quoted from the source |
| Getting Started | Installing it and getting a first setup working |

Found a mistake? Open an [issue](https://github.com/kanywst/cncf-atlas/issues), ideally with a link to the source.

## Run it locally

```bash
npm install
npm run docs:dev      # http://localhost:5173
npm run docs:build    # production build into docs/.vitepress/dist
npm test              # validate the catalog registry against the files on disk
```

## Add a project

1. Clone the upstream, pin a commit, and collect notes and sources in `research/<tool>/`.
2. Write the six sections in English and Japanese from the skeletons in `templates/tool-doc/`, then register the project in `docs/.vitepress/tools.ts`. The sidebar and the catalog are built from that file.

```text
docs/                      VitePress site
  .vitepress/
    config.ts              i18n (English root + Japanese), sidebar built from tools.ts
    tools.ts               the catalog registry
    theme/                 custom theme: catalog cards, brand styling
  index.md                 English home
  tools/<slug>/            English deep-dive (6 pages)
  ja/                      Japanese mirror
templates/tool-doc/        English and Japanese section skeletons the writer copies
research/<tool>/           per-project working area (notes, sources; src/ is gitignored)
scripts/check-tools.mjs    CI check: every catalog entry has all its pages
```

## License

[MIT](./LICENSE)
