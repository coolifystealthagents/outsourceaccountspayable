# Humanizer audit: account-payable-three-way-match

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Input (pre-edit): publishing/humanizer/account-payable-three-way-match.before.md (sha256 0aedc39ba5b29505107c1ac9f4c29a17f83dd9699e6f5b9550c9ea92c7ae409c, the article text carried by the reviewed revision at ad6e7a7; the earlier first-draft copy remains in git history at ad6e7a7).
Final: publishing/2026-12-17/account-payable-three-way-match.md (sha256 a6f995bf037f4e45cc83f5086f50fcb100325ffeb2a1c70311513886536932b8, mirrored in app/blog-dec17-batch.ts sections and FAQ).

## Reviewer finding repairs
- Listing card thumbnail: the rendered blog listing card was measuring 421.33 x 630 because `.st-article img` set `aspect-ratio:1.9` without overriding the HTML `height="630"` attribute. Updated `app/studio.css` to `height:auto;aspect-ratio:1200/630`, matching the 1200x630 article thumbnail and keeping the listing card height within the viewport budget.
- Dense paragraphs: the owner audit flagged the three FAQ answers because `app/blog-dec17-batch.ts` rendered each four-sentence answer as one paragraph. Reworked each FAQ answer into three short sentences in both the Markdown article and the structured batch record, preserving every fact and the `faq.answer` JSON-LD text. The FAQ answers now render cleanly as 3-sentence paragraphs.

## Humanize pass
Read the whole pre-edit article and all 10 Markdown headings before changing text. Kept the exact frontmatter, metadata, sheet outline, internal service link, source URLs, and 40-box/$25/$1,000 illustrative example. Changes made for plain, human wording and 2-3 sentence paragraph shape:
- Replaced the stock adjective "key" in the first FAQ answer with "matters", and kept SAP Concur's softer "helps stop" wording.
- Split or merged longer sentences into 2-3 short sentences per paragraph: the opening definition, invoice-matching paragraph, gap-rule example, tolerance limit, part-shipment paragraph, split-systems paragraph, and the fix path.
- Replaced harder wording with familiar words: "near-match item name" became "close item name", "a person for a close look" became "a person looks at the bill", and "the buying team, the books, and accounts payable" became "buying, accounting, and accounts payable" where it stayed clear.
- Kept one idea per sentence, direct verbs, and contractions only where natural.

## Audit pass
Checked the revised article against the strongest Humanizer tells:
- §1 Not X but Y: no residual contrast constructions.
- §2 closers: no one-line closers that only restate the previous paragraph; every closing sentence adds a fact or action.
- §6 triads: kept SAP Concur's three documented benefits (fraud, spending, errors) because each is source-backed and distinct.
- §8 dashes: none in the article; no curly quotes or em/en dashes.
- §12/§19: removed "key" as a filler adjective; no bold labels or decorative formatting added.
- Paragraph shape: every Markdown body paragraph and every rendered FAQ answer is 2-3 sentences; no dense paragraphs remain.
- Simple-language gate: humanizer_gate.metrics reports 1,062 words, 99 sentences, average sentence length 10.73 words, 0 sentences over 25 words, and estimated Flesch-Kincaid grade 3.67 (target <=3.9).
- Read the complete final article for clarity. All 10 headings were reviewed in order; unreviewed_sections is empty.

## Final fix pass
Confirmed the final Markdown headings in order, preserved the exact title/description/slug/date frontmatter, and kept the required internal link target https://outsourceaccountspayable.com/services/three-way-match-support and both first-party source URLs (SAP Concur and Outsource Accounts Payable). Verified every factual claim from the pre-edit article remains: the three-document comparison, fraud and duplicate-invoice prevention, spend control, error reduction, the illustrative 40-box example, two-way versus three-way use cases, the one-to-two-percent tolerance example, regular rule checks, part-shipment issues, missing purchase orders, split systems, and the fix-and-log path. The structured copy in app/blog-dec17-batch.ts was updated to the same final prose so the rendered article, FAQ schema, and Markdown source match. No facts, citations, or link targets were dropped or changed.
