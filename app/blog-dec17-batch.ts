export const dec17BlogPosts = [
  {
    slug: 'account-payable-three-way-match',
    title: "Account Payable Three-Way Match",
    excerpt: 'Explore account payable three way match with practical steps, examples, and checks for deciding how to apply it to your workflow.',
    minutes: 5,
  },
];

export const dec17BlogDetails = {
  'account-payable-three-way-match': {
    mainKeyword: 'account payable three way match',
    published: '2026-12-17',
    modified: '2026-12-17',
    thumbnail: '/dec17-heroes/account-payable-three-way-match.webp',
    shortAnswer: 'An account payable three way match compares the invoice, the purchase order, and the receipt before a bill is paid. If all three agree, the bill moves on. If not, a person checks it first.',
    shortAnswerTitle: 'What three-way matching means',
    faqHeading: 'Frequently asked questions',
    sourcesHeading: 'References',
    includeSourcesInToc: false,
    legacyFooterNotes: false,
    sections: [
      {
        title: "Definition and importance of three-way matching",
        paragraphs: [
          "An account payable three way match checks three papers before a company pays a vendor bill. The team compares the invoice, the purchase order, and the receipt. If all three agree, the bill moves on to payment.",
          "If any detail does not match, a person looks at it first. This simple check protects cash. It catches a wrong price, a short shipment, or a bill for goods that never came.",
          "It also gives the accounts payable team a clear trail. The trail shows why a bill was paid. Invoice matching is a core control for any company that buys on credit.",
        ],
      },
      {
        title: "Components: invoice, purchase order, and receipt",
        paragraphs: [
          "Three-way matching compares three records. Each one comes from a different step in the buying process. SAP Concur calls this check a way to test if a bill should be paid ([SAP Concur](https://www.concur.com/blog/article/three-way-matching-accounts-payable)).",
          "The invoice is the bill from the seller. It asks for payment and lists what the seller says it sent.",
          "The purchase order is the buyer's plan to buy. The buyer sends it to the seller before the goods ship.",
          "It lists the items, the count, the price, and the terms. It is the buyer's formal, approved promise to buy.",
          "The receipt is proof of what came. It may be a goods receipt, a packing slip, or a dock report. Receipt verification shows what the seller really sent.",
          "Invoice matching checks that all three records agree. Item names, counts, prices, and totals should line up. If one record is missing or does not match, a person looks at the bill.",
        ],
      },
      {
        title: "How three-way matching prevents errors and fraud",
        paragraphs: [
          "The main goal is to stop bad payments before they leave the bank. SAP Concur lists three clear gains from this check ([SAP Concur](https://www.concur.com/blog/article/three-way-matching-accounts-payable)).",
          "First, it helps prevent fraud. A fake bill or a double bill has a hard time passing. The team must see proof that the goods came before pay goes out.",
          "Second, it protects spending. The check shows the buy went through the right sign-off path. It also cuts the chance of paying too much.",
          "Third, it cuts errors. A wrong count, a wrong price, or a double charge gets flagged early. Fixing a bill before payment is much easier than getting money back later.",
          "Here is a simple made-up example. A buyer orders 40 boxes at $25 each, so the purchase order total is $1,000. The receipt shows 35 boxes came, but the invoice asks for 40 boxes at $1,000.",
          "The counts do not match. The team holds the bill until the seller fixes the bill or the rest of the boxes arrive.",
          "Three-way matching fits best when a firm buys physical goods or when the order cost is high. A two-way match checks only the invoice and the purchase order. That check is common for low-cost items or some services.",
        ],
      },
      {
        title: "Implementation best practices",
        paragraphs: [
          "A strong match flow starts with clean records. SAP Concur shares a few steps. They help teams cut messy holds ([SAP Concur](https://www.concur.com/blog/article/three-way-matching-accounts-payable)).",
          "Make the purchase order the rule. Set a rule that any buy above a set dollar amount needs a purchase order first. That gives the team a record to match from the start.",
          "Link the systems. When buying, the dock, and accounts payable share data, staff do not retype the same facts. A linked flow also cuts the wait for paper files.",
          "Let software do the match where it helps. A tool can compare records and flag only the bills that need a person. Staff then spend their time on real snags.",
          "Set clear gap rules. Small gaps, like a few cents, can slow the whole queue. A firm may auto-approve small gaps under a set limit, like one to two percent of the order.",
          "That limit is an example. Each team should pick a level. It should fit its own controls.",
          "Check the rules on a set date. Look at the match rules, the limits, and the rate of held bills. If one seller keeps causing errors, look at that seller first.",
          "Some teams hand off part of this check work. You can see how [three-way match support](https://outsourceaccountspayable.com/services/three-way-match-support) fits a busy accounts payable desk. Clear rules and named owners still keep the final call with your team.",
        ],
      },
      {
        title: "Common challenges and troubleshooting",
        paragraphs: [
          "Even with good rules, some bills will not match on the first try. SAP Concur notes a few common causes ([SAP Concur](https://www.concur.com/blog/article/three-way-matching-accounts-payable)).",
          "Hand matching takes time. The invoice, the purchase order, and the receipt often come from three groups. Small gaps, like a rounded total or a close item name, can cause a check when nothing is wrong.",
          "Part shipments cause trouble too. A large order may come in parts. The bill may ask for the full order while the receipts show a few small drops.",
          "Staff need to check all receipts for that order. They should do this before they approve the bill. That step stops a team from paying for goods that have not arrived yet.",
          "Missing purchase orders are a common stop too. At times a worker buys without a purchase order. The team should send that bill to a named owner who can check the spend.",
          "Split systems add extra work. When buying, accounting, and accounts payable do not share data, staff must compare printouts or hunt through screens. Linking those systems cuts the wait and the error rate.",
          "A simple fix path helps. Find which record is missing or wrong.",
          "Then ask the right person to fix it. That may be the buyer, the dock team, or the seller. Log the cause so the team can spot a trend later.",
        ],
      },
    ],
    banners: [
      {
        eyebrow: "Three-way match support",
        title: "Hand off the first match check",
        text: "Give every invoice, purchase order, and receipt one clear path and a named owner.",
        label: "See three-way match support",
        href: "/services/three-way-match-support",
      },
      {
        eyebrow: "AP staffing intake",
        title: "Clear the held-bill queue",
        text: "Match invoices to orders and receipts before your team reviews the gaps.",
        label: "Explore three-way match support",
        href: "/services/three-way-match-support",
      },
      {
        eyebrow: "Plan the handoff",
        title: "Map your matching flow",
        text: "Share your queue, tools, and review rules to shape a practical AP support brief.",
        label: "Contact Us",
        href: "/contact-us",
      },
    ],
    faqs: [
      {
        question: "Why is three-way matching critical in AP?",
        answer: "Three-way matching matters because it checks a bill before the firm pays it. It shows the order was approved, the goods came, and the price and count match. SAP Concur says it helps stop fraud, double bills, and overpaying, and it leaves a clear record for each pay.",
      },
      {
        question: "What is the difference between two-way and three-way matching?",
        answer: "Two-way matching checks the invoice and purchase order. Three-way matching adds the receipt, so it also shows what came. Two-way matching fits low-cost items or services, while three-way matching fits physical goods and high-cost orders.",
      },
      {
        question: "What should a team do when a bill does not match?",
        answer: "Hold the bill and find the cause. Check the count, price, and item names on all three records, then ask the buyer, dock team, or seller to fix the wrong record. Log the cause to track repeat snags.",
      },
    ],
    relatedLinks: [
      { href: "/services/three-way-match-support", label: "Three-way match support" },
      { href: "/services/invoice-data-capture", label: "Invoice data capture support" },
      { href: "/services/purchase-order-reconciliation", label: "Purchase order reconciliation" },
      { href: "/contact-us", label: "Plan an AP support brief" },
    ],
    sources: [
      {
        name: 'SAP Concur, Three-Way Matching in AP: Benefits, Challenges & Best Practices',
        url: 'https://www.concur.com/blog/article/three-way-matching-accounts-payable',
        note: 'First-party AP explainer covering the three documents, two-way versus three-way matching, fraud and error prevention, tolerance thresholds, and common challenges. Page dated 09-14-2026; accessed 2026-12-17.',
      },
      {
        name: 'Outsource Accounts Payable, Three-Way Match Support',
        url: 'https://outsourceaccountspayable.com/services/three-way-match-support',
        note: 'Site service page describing invoice, purchase order, and receipt evidence comparison and exception handoff to the right owner.',
      },
    ],
    sourcesNote: 'These first-party sources support the matching definitions, controls, and service handoff in this article. The 40-box example is labeled illustrative and does not come from these sources.',
  },
};
