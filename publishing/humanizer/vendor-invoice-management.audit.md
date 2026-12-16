# Humanizer audit: vendor-invoice-management

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Input (pre-edit): publishing/humanizer/vendor-invoice-management.before.md (sha256 2e9971c77023c3169670cc2ded20cd79e752b1e90069305a00e42bfb5bc939f0, the article text carried by the reviewed revision at 94cb30b; the earlier first-draft copy remains in git history at 94cb30b).
Final: publishing/2026-12-16/vendor-invoice-management.md (sha256 e90789e51c5b810f266057614a515ce28531fb77e250802b4a32ac5035dc793e, mirrored in app/blog-dec16-batch.ts).

## Humanize pass
Read all 21 headings and every prose section in the pre-edit article before changing text. The article was already in short 2-3 sentence paragraphs, so the rewrite kept that shape, frontmatter, metadata, the single required internal link, and every product and workflow claim. Changes made for plain, human wording:
- "Tools to boost invoice handling capabilities": changed "One well-known tool is OpenText VIM. The name stands for Vendor Invoice Management." to "One common tool is OpenText VIM. VIM stands for Vendor Invoice Management." This names the abbreviation directly and drops a stock modifier.
- "Benefits of streamlined vendor invoice management": replaced the mechanical "The first benefit... second... third... fourth... fifth..." openers with direct subject-led sentences. The five benefits (speed, fewer errors, vendor relations, visibility, audit trail) and their supporting facts remain in the same order.
- "Common challenges and solutions": changed "Here are the common ones and simple fixes." to "Most of these problems have simple fixes." This removes a staged list lead-in.
- "Next steps": changed "A focused capture service can be a smart first move. You can add deeper workflow tools later." to "A capture service can be a simple first step. You can add more workflow tools later." This removes sales-flavored wording while keeping the same advice.

## Audit pass
Re-read the complete revised article against the Blader Humanizer patterns and the plain-language owner rule:
- Checked for not-X-but-Y contrasts, one-line closers, forced triads, dashes, inflated claims, stock AI words, bold labels, and chatbot residue. None remain in the revised prose.
- Structured benefit openers were the strongest surviving template tell, so they were rewritten in the humanize pass rather than just relabeled.
- Sentence and paragraph shape stayed within the owner rule. No body paragraph gained more than three sentences, and the 2-3 sentence pattern was kept in every section.
- Curly quotes and em/en dashes are absent. Headings keep sentence case. Markdown headings and frontmatter are unchanged.
- Final humanizer_gate.metrics on the actual Markdown file: 1,482 words, 176 sentences, average sentence 8.42 words, 0 sentences over 25 words, estimated Flesch-Kincaid grade 3.75 (target <=3.9).
- All 21 Markdown headings were reviewed in order; unreviewed_sections is empty.

## Final fix pass
Verified the final Markdown headings in order, preserved the exact title/description/slug/date frontmatter, and kept the required link target https://outsourceaccountspayable.com/services/invoice-data-capture unchanged. Checked factual preservation against the pre-edit article and the first-party references:
- OpenText VIM is built for SAP, captures invoices from many sources, matches them to SAP records, sends exceptions to the right people, and shows where each invoice stands.
- SAP customers use it to spot gaps in price, date, and quantity and to track bills with no purchase order or approval (supported by the two first-party source pages listed in the article data).
- Three-way matching checks invoice, purchase order, and receipt; two-way checks invoice and purchase order.
- OCR turns a bill picture into text; some tools use rules to find fields like bill number and due date.
- Setup steps, approval limits, exception rules, duplicate checks, and benefits remain planning guidance, not measured statistics.
- Frontmatter metadata, step list, FAQ answers, source list, and the required internal link are untouched.
The same revised prose was copied into the structured article data in app/blog-dec16-batch.ts so the rendered article matches the reviewed Markdown source. No facts were dropped or changed.


## Publisher correction pass
The duplicate-content gate flagged ten paragraphs shared with another site's article. Rewrote those ten paragraphs in publishing/2026-12-16/vendor-invoice-management.md and mirrored the same text in app/blog-dec16-batch.ts. The rewrites keep the same facts and section order: seller bills, purchase order price check, invoices sitting in inboxes/desks/shared folders, late payments and duplicate or mispriced bills, one route and one owner per bill, tracing an invoice from arrival to payment, listing current tools, naming one owner with backups, starting with a small change, and keeping each handoff visible. Frontmatter, title, headings, internal link, steps, FAQs, sources, and metadata are unchanged. Rechecked plain-language metrics on the final article: 1,488 words, 175 sentences, average 8.50 words, estimated grade 3.78, 0 long sentences. No facts were dropped or added. Final sha256: e90789e51c5b810f266057614a515ce28531fb77e250802b4a32ac5035dc793e.