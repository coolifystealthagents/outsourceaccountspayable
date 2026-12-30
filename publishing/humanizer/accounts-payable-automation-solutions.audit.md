# Humanizer audit: accounts-payable-automation-solutions

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Input (pre-edit): publishing/humanizer/accounts-payable-automation-solutions.before.md (sha256 7e282ceeeb8c1d90f31712bfddb7800b00f79ea33e94fa7bcee40ace7aa2e19d)
Final: publishing/2026-12-30/accounts-payable-automation-solutions.md (sha256 c7c50e9a1794a533ac99f938ebc21ff05a603f33af42a19976c26c05446cc789)
Structured mirror: app/blog-dec30-batch.ts (the same final prose in shortAnswer, sections, table, banners, FAQ answers and source notes).

## Humanize pass

Read the whole pre-edit draft and listed every heading in order. The draft was already mostly short sentences, so the pass focused on filler, dated notes and claims that the cited vendor page does not carry. The opening sentence lost the filler phrase "are tools that" and now states directly that accounts payable automation solutions help a team handle bills with less hand work. The bookkeeping-record sentence now starts with "It also keeps" rather than "And it keeps".

The vendor section no longer carries an inline "checked on December 29, 2026" date. The attribution sentence was merged into the plain note that each description comes from the vendor's own public page, which still tells the reader where the product facts come from without dating the prose. Medius is now split into two short paragraphs: one says what the tool is and what inputs its page lists, and the next says it matches bills to orders, receipts and contracts, routes approvals, syncs with ERP systems and handles payments. Tipalti now matches its page wording ("built-in two-way and three-way PO matching", supplier management, global payments, tax compliance). Melio is split into two paragraphs so the payment methods and the international, tax-form and integration details each get their own space. The ROI sentence reads "sums up" and the table cells for Medius and Tipalti were aligned with the corrected vendor wording. All five sheet outline headings, the required AP inbox management link (twice, in How AP Automation Works and Choosing the Right Solution for Your Business), the illustrative ROI example and the ROI comparison table were kept.

## Audit pass

Read the final article from frontmatter through References, all 11 Markdown headings, and compared every paragraph and table row with the structured batch record. Checked the Humanizer tells: no "not X but Y" contrast, no one-line closer that repeats the point, no forced triads, no dashed connectors, no inflated significance, no sales language, no chatbot residue and no decorative bold labels. Each body paragraph is 2-3 sentences. The processed prose measured 1,437 words, 140 sentences, average sentence length 10.26 words, estimated Flesch-Kincaid grade 3.64, and 0 sentences over 25 words. The pre-edit draft measured 1,444 words, average 10.31 words, grade 3.66. No em dashes were present.

## Final fix pass

No further sentence rewrite was needed after the audit. The one factual correction is explained here: the pre-edit draft attributed a "97% auto-match rate" and "4x faster approvals" to Medius. The current first-party Medius AP automation page does not state either figure, so those two unverified statistics were replaced with the features the page does state. No verified fact, number, link, table row, source URL, example or caveat was dropped. The ROI example arithmetic was rechecked ($1,000 bills x $9 = $9,000 a month; 40% of $108,000 a year is $43,200; less $18,000 is $25,200 net; $25,200 / $18,000 = 140%). The table's cost band and year-one labels stay labeled as rough editorial estimates, not vendor quotes.

## Plain-language review

Independent read of the complete final article for clarity: each niche term is explained at first use (accounts payable, OCR, two-way match, three-way match, purchase order, ROI), one idea lands per sentence, and the direct-answer opener, FAQ answers and vendor notes use familiar words and contractions where natural. No personal experience, quotes, results or customer claims were invented.

## Metadata refresh

The 2026-12-30 publishing-window refresh moved the article to `publishing/2026-12-30/accounts-payable-automation-solutions.md`, renamed the structured mirror to `app/blog-dec30-batch.ts`, and changed only the publication date metadata (`date`, `published`, `modified`) plus the matching thumbnail folder. The reviewed prose, headings, links, table and sources are byte-for-byte the same apart from the frontmatter date, so the Humanizer metrics above still describe the final file. The final sha256 in `accounts-payable-automation-solutions.json` was regenerated for the refreshed file.

## Result

All 11 sections reviewed, none left unreviewed. Plain-language review true; verified facts preserved (with the single unverified vendor-stat removal documented above).
