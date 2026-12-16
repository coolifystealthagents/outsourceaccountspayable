# Humanizer audit: vendor-invoice-management

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Input (pre-edit): publishing/humanizer/vendor-invoice-management.before.md (7602 bytes, same text as initial working draft).
Final: publishing/2026-12-16/vendor-invoice-management.md (and mirrored prose in app/blog-dec16-batch.ts).

## Humanize pass
Read all 21 headings and all prose. Rewrote for grade-3 plain language while keeping every fact, link target, date and metadata field. Removed the "key" adjective from the step-3 list item ("main fields") and the FAQ question ("What steps help implement..."). Replaced the contrast phrasing in the OpenText steps intro with direct planning language. Kept sentence-case headings and straight quotes; no em dashes, decorative bold labels, or chatbot residue.

## Audit pass
Checked for the strongest Humanizer tells:
- §1 Not X but Y: rewrote "not a promise of a set timeline" and "Do not pick a tool by brand name alone. Pick it by fit." into direct statements.
- §2 closers: kept only consequence sentences with a concrete fact; removed the unverified line "Many firms now use invoice management systems to run this flow."
- §6/§12/§20: removed "key" as an adjective; headings stay sentence case with no decoration.
- Paragraph shape: split 4- and 5-sentence paragraphs at natural idea boundaries so every body paragraph now has 2-3 sentences and clear spacing.
- Simple-language gate: shortened clauses, split long sentences, and kept one idea per sentence. Final metrics from humanizer_gate.metrics: 1,481 words, 176 sentences, average sentence 8.41 words, no sentence over 25 words, estimated Flesch-Kincaid grade 3.85 (target <=3.9).
- Read the complete final article for clarity; every section was reviewed, none left unreviewed.

## Final fix pass
Confirmed the final Markdown headings in order, preserved the single required internal link to https://outsourceaccountspayable.com/services/invoice-data-capture, and preserved first-party product claims:
- OpenText VIM is built for SAP, captures invoices from many sources, matches to SAP records, sends exceptions to the right people, and shows invoice status.
- SAP customers use it to spot gaps in price, date, and quantity and track bills with no purchase order or approval (supported by the two first-party source pages listed in the article).
- Three-way matching checks invoice, purchase order, and receipt; two-way checks invoice and purchase order.
- OCR turns a bill picture into text; some tools use rules to find fields like bill number and due date.
- Setup steps, approval limits, exception rules, duplicate checks, and benefits remain as planning guidance, not measured statistics.
The rendered structured copy in app/blog-dec16-batch.ts was updated to the same final prose so the displayed article matches the reviewed source. No facts dropped or changed.
