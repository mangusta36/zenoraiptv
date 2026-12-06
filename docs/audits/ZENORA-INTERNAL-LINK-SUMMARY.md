# Zenora Internal Link Audit Summary

This summary and `ZENORA-INTERNAL-LINK-AUDIT.csv` are generated in the same run by `scripts/validate-internal-links.mjs`. The canonical dataset contains deduplicated, rendered internal links whose source is one of the 44 indexable sitemap routes. The 7 noindex routes are validated but excluded as link sources.

## Canonical dataset

- Indexable source routes: 44
- Unique rendered internal links: 1941
- CSV SHA-256: `60904e89f755ece328d7a74a3a6380da12fcddaecfe2d37af4348a5aca69988b`

## Link contexts

| Context | Links |
| --- | ---: |
| article-body | 167 |
| footer | 704 |
| navigation | 440 |
| page-content | 473 |
| related-content | 82 |
| topic-journey | 75 |
| **Total** | **1941** |

## Reproduction

Run `npm run validate:links` against a production build. The output is deterministic for an unchanged rendered site: route scope, context classification, deduplication key, and sort order are fixed in the generator.
