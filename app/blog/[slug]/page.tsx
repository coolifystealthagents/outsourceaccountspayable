import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import {notFound} from 'next/navigation';
import {Header, Footer, CTA, JsonLd} from '../../components';
import {blogDetails, blogPosts, getBlogDetailBySlug, getBlogPostBySlug, site} from '../../data';
import {EditorialLayout} from '../../editorial-layout';
import {seoTitle} from '../../lib/content-contracts';
import {publicImageOrFallback} from '../../lib/public-image';

const publicationDateFormatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
});
const formatPublicationDate = (value?: string) => {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return value ?? '';
  return publicationDateFormatter.format(new Date(`${value}T00:00:00Z`));
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({slug: post.slug}));
}

export async function generateMetadata({params}: {params: Promise<{slug: string}>}): Promise<Metadata> {
  const {slug} = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  const url = `https://${String(site.domain).toLowerCase()}/blog/${post.slug}`;
  const images = detailImage(post.slug);
  return {
    title: seoTitle(post.title),
    description: post.excerpt,
    alternates: {canonical: url},
    openGraph: {title: post.title, description: post.excerpt, url, type: 'article', images},
    twitter: {card: 'summary_large_image', title: post.title, description: post.excerpt, images: images?.map((image) => image.url)},
  };
}

function detailImage(slug: string) {
  const detail = (blogDetails as Record<string, any>)[slug];
  const image = publicImageOrFallback(detail?.thumbnail, slug);
  return [{url: `https://${String(site.domain).toLowerCase()}${image}`, width: 1200, height: 630, alt: blogPosts.find((item) => item.slug === slug)?.title}];
}

function inlineText(text: string, key: string) {
  const nodes: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g;
  let start = 0;
  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > start) nodes.push(text.slice(start, index));
    nodes.push(<a key={`${key}-${index}`} href={match[2]}>{match[1]}</a>);
    start = index + match[0].length;
  }
  if (start < text.length) nodes.push(text.slice(start));
  return nodes;
}

export default async function Post({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const detail = getBlogDetailBySlug(slug);
  if (!detail) notFound();
  const articleImage = publicImageOrFallback(detail.thumbnail, slug);

  const url = `https://${String(site.domain).toLowerCase()}/blog/${post.slug}`;
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    url,
    mainEntityOfPage: url,
    datePublished: detail.published,
    ...(detail.modified ? {dateModified: detail.modified} : {}),
    author: {'@type': 'Organization', name: site.brand, url: `https://${String(site.domain).toLowerCase()}`},
    publisher: {'@type': 'Organization', name: site.brand, url: `https://${String(site.domain).toLowerCase()}`},
    image: `https://${String(site.domain).toLowerCase()}${articleImage}`,
    keywords: detail.mainKeyword ? [detail.mainKeyword] : undefined,
    citation: detail.sources?.map((source: any) => source.url),
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Home', item: `https://${String(site.domain).toLowerCase()}`},
      {'@type': 'ListItem', position: 2, name: 'Blog', item: `https://${String(site.domain).toLowerCase()}/blog`},
      {'@type': 'ListItem', position: 3, name: post.title, item: url},
    ],
  };
  const faqSchema = detail.faqs ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: detail.faqs.map((faq: any) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {'@type': 'Answer', text: faq.answer},
    })),
  } : null;

  return <>
    <Header hideScope/>
    <main className="section article-page" id="main-content" tabIndex={-1} data-article-marker={slug}>
      <JsonLd data={articleSchema}/>
      <JsonLd data={breadcrumbSchema}/>
      {faqSchema && <JsonLd data={faqSchema}/>}
      <article className="container guide-article">
        <nav className="article-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/blog">Blog</a></nav>
        <div className="owner-split-hero article-hero">
          <div className="article-hero-copy">
            <p className="eyebrow">Philippines AP staffing guide</p>
            <h1>{post.title}</h1>
            <p className="lead">{post.excerpt}</p>
            {detail.published && <p className="article-meta">Published <time dateTime={detail.published}>{formatPublicationDate(detail.published)}</time> · {post.minutes} minute read · Philippines-only staffing</p>}
          </div>
          <figure className="article-hero-media">
            <img src={articleImage} alt={`${post.title} illustration`} width="1200" height="630"/>
          </figure>
        </div>

        <EditorialLayout items={[
          {id:'direct-answer',label:'Direct answer'},
          ...(detail.decisionRows?[{id:'task-line',label:'Task and control line'}]:[]),
          ...(detail.planningNumbers?[{id:'planning-board',label:'First-month setup'}]:[]),
          ...detail.sections.map((section:any,index:number)=>({id:`section-${index+1}`,label:section.title})),
          ...(detail.workflow?[{id:'invoice-path',label:'Sample workflow'}]:[]),
          ...(detail.faqs?[{id:'faq-title',label:'Common questions'}]:[]),
          ...(detail.sources && detail.includeSourcesInToc ? [{id:'sources-title',label:detail.sourcesHeading||'Source notes'}]:[]),
        ]} related={(detail.relatedLinks||[]).filter((link:any)=>link?.href).slice(0,4)}><div className="article-body">

        <section className="answer-card" aria-labelledby="direct-answer">
          <p className="section-kicker">Direct answer</p>
          <h2 id="direct-answer">{detail.shortAnswerTitle || 'What this role should do'}</h2>
          <p>{detail.shortAnswer}</p>
        </section>

        {detail.decisionRows && <section className="article-block" aria-labelledby="task-line">
          <p className="section-kicker">Task and control line</p>
          <h2 id="task-line">What the assistant prepares and what the owner keeps</h2>
          <p>Use this table to write the first role brief. Change the task names to match your system, but keep the approval owner clear.</p>
          <p className="scroll-cue">Swipe or scroll the table sideways on a small screen.</p>
          <div className="table-scroll" tabIndex={0} aria-label="Accounts payable task and owner table">
            <table className="decision-table">
              <thead><tr><th>AP task</th><th>Assistant prepares</th><th>Finance owner keeps</th></tr></thead>
              <tbody>{detail.decisionRows.map((row: any) => <tr key={row.task}><th scope="row">{row.task}</th><td>{row.assistant}</td><td>{row.owner}</td></tr>)}</tbody>
            </table>
          </div>
        </section>}

        {detail.planningNumbers && <section className="article-block plan-block" aria-labelledby="planning-board">
          <p className="section-kicker">Planning example</p>
          <h2 id="planning-board">A small first-month setup</h2>
          <p>These numbers are a sample plan, not a staffing benchmark or a promised result. Adjust them to your invoice mix, reviewer time, and software.</p>
          <div className="number-grid">{detail.planningNumbers.map((item: any) => <div className="number-card" key={item.value}><strong>{item.value}</strong><span>{item.label}</span></div>)}</div>
        </section>}

        {detail.evidenceStats && <section className="article-block evidence-block" aria-labelledby="evidence-numbers">
          <p className="section-kicker">What the reports show</p>
          <h2 id="evidence-numbers">The email risk reaches the payment desk</h2>
          <div className="evidence-grid">{detail.evidenceStats.map((item: any) => <div className="evidence-card" key={item.value}><strong>{item.value}</strong><span>{item.label}</span><small>{item.context}</small></div>)}</div>
        </section>}

        {detail.riskRows && <section className="article-block" aria-labelledby="risk-control-table">
          <p className="section-kicker">AP control table</p>
          <h2 id="risk-control-table">Match each request with a check and an owner</h2>
          <p className="scroll-cue">Swipe or scroll the table sideways on a small screen.</p>
          <div className="table-scroll" tabIndex={0} aria-label="Accounts payable fraud prevention control table">
            <table className="decision-table"><thead><tr><th>Request</th><th>Risk clue</th><th>Assistant action</th><th>Owner action</th></tr></thead><tbody>{detail.riskRows.map((row: any) => <tr key={row.request}><th scope="row">{row.request}</th><td>{row.clue}</td><td>{row.assistant}</td><td>{row.owner}</td></tr>)}</tbody></table>
          </div>
        </section>}

        {detail.lossChart && <figure className="article-block evidence-figure" aria-labelledby="loss-chart-title" tabIndex={0}>
          <figcaption><p className="section-kicker">FBI complaint data</p><h2 id="loss-chart-title">Reported BEC losses stayed above $2.7 billion</h2></figcaption>
          <p className="scroll-cue">Swipe or scroll the chart sideways on a small screen.</p>
          <svg className="loss-chart" viewBox="0 0 720 390" role="img" aria-labelledby="loss-chart-svg-title loss-chart-svg-desc">
            <title id="loss-chart-svg-title">Reported Business Email Compromise losses for 2022, 2023, and 2024</title>
            <desc id="loss-chart-svg-desc">Three vertical bars show 2.742 billion dollars in 2022, 2.947 billion dollars in 2023, and 2.770 billion dollars in 2024.</desc>
            <line x1="90" y1="315" x2="680" y2="315"/><line x1="90" y1="65" x2="90" y2="315"/>
            <text x="76" y="320" textAnchor="end">$0</text><text x="76" y="238" textAnchor="end">$1B</text><text x="76" y="155" textAnchor="end">$2B</text><text x="76" y="72" textAnchor="end">$3B</text>
            {detail.lossChart.map((item: any, index: number) => {const height=item.value/3000*250;const x=145+index*175;return <g key={item.year}><rect x={x} y={315-height} width="100" height={height} rx="10"/><text className="chart-value" x={x+50} y={300-height} textAnchor="middle">{item.label}</text><text x={x+50} y="350" textAnchor="middle">{item.year}</text></g>})}
          </svg>
          <p className="methods-note"><strong>Method:</strong> Values come from the FBI IC3 three-year complaint-loss table and are rounded to the nearest million for the chart. IC3 records reports submitted to the bureau; the figures are not an AP-only loss count and do not prove every complaint.</p>
        </figure>}

        {detail.controlGraphic && <figure className="article-block control-figure" aria-labelledby="control-graphic-title" tabIndex={0}>
          <figcaption><p className="section-kicker">Separate graphic</p><h2 id="control-graphic-title">A safer path for a changed payment instruction</h2></figcaption>
          <p className="scroll-cue">Swipe or scroll the steps sideways on a small screen.</p>
          <svg viewBox="0 0 920 270" role="img" aria-labelledby="control-svg-title control-svg-desc">
            <title id="control-svg-title">Four-step payment instruction check</title><desc id="control-svg-desc">The assistant logs the request, pauses the change, verifies through a known contact, and sends the verified record to a company owner for approval.</desc>
            {detail.controlGraphic.map((item: any, index: number) => <g key={item.step} transform={`translate(${20+index*225} 45)`}><rect width="190" height="150" rx="18"/><circle cx="28" cy="31" r="17"/><text className="graphic-step" x="28" y="37" textAnchor="middle">{item.step}</text><text className="graphic-title" x="20" y="76">{item.title}</text><foreignObject x="20" y="88" width="150" height="54"><p>{item.text}</p></foreignObject>{index<detail.controlGraphic.length-1&&<path d="M194 75 H220"/>}</g>)}
          </svg>
          <p className="methods-note">This graphic is a sample control path, not a claim about how every company works. Put the known vendor contact and named company approver in your own written procedure.</p>
        </figure>}

        {detail.expertQuote && <blockquote className="article-block expert-quote"><p>"{detail.expertQuote.text}"</p><cite>{detail.expertQuote.cite}</cite></blockquote>}

        {detail.banners?.[0] && <aside className="article-banner owner-sheet-banner" data-article-banner="true"><div><span>{detail.banners[0].eyebrow}</span><strong>{detail.banners[0].title}</strong><p>{detail.banners[0].text}</p></div><a className="article-banner-cta" data-banner-cta="true" href={detail.banners[0].href}>{detail.banners[0].label}</a></aside>}

        {detail.sections.map((section: any, index: number) => <div key={section.title}>
          <section className="article-block prose-block">
            <h2 id={`section-${index+1}`}>{section.title}</h2>
            {section.paragraphs?.map((paragraph: string) => <p data-narrative="true" key={paragraph}>{inlineText(paragraph, `p-${index}`)}</p>)}
            {section.steps && <ol className="article-steps">{section.steps.map((step: string) => <li key={step}>{step}</li>)}</ol>}
            {section.table && <div className="sheet-table-wrap" tabIndex={0} role="region" aria-label={section.table.label || `${section.title} table`}>
              <table className="sheet-data-table">
                {section.table.label && <caption>{section.table.label}</caption>}
                <thead><tr>{section.table.columns.map((column: string) => <th key={column} scope="col">{column}</th>)}</tr></thead>
                <tbody>{section.table.rows.map((row: string[], rowIndex: number) => <tr key={`${section.title}-row-${rowIndex}`}>{row.map((cell: string, cellIndex: number) => cellIndex === 0 ? <th key={cellIndex} scope="row">{cell}</th> : <td key={cellIndex}>{cell}</td>)}</tr>)}</tbody>
              </table>
            </div>}
            {section.closingParagraphs?.map((paragraph: string) => <p data-narrative="true" key={paragraph}>{inlineText(paragraph, `c-${index}`)}</p>)}
          </section>
          {detail.banners?.[1] && index === 2 && <aside className="article-banner owner-sheet-banner" data-article-banner="true"><div><span>{detail.banners[1].eyebrow}</span><strong>{detail.banners[1].title}</strong><p>{detail.banners[1].text}</p></div><a className="article-banner-cta" data-banner-cta="true" href={detail.banners[1].href}>{detail.banners[1].label}</a></aside>}
        </div>)}

        {detail.bodyLinks?.length > 0 && <p className="article-context-links">Continue exploring: {detail.bodyLinks.filter((link:any)=>link?.href).map((link:any,index:number)=><span key={link.href}>{index > 0 ? " · " : ""}<a href={link.href}>{link.label}</a></span>)}</p>}

        {detail.workflow && <section className="article-block" aria-labelledby="invoice-path">
          <p className="section-kicker">Sample workflow</p>
          <h2 id="invoice-path">One invoice from inbox to reviewed packet</h2>
          <p>This six-step path gives the assistant a place to start, stop, and ask for help. It also leaves the final approval and payment decision with your company.</p>
          <ol className="workflow-list">{detail.workflow.map((item: any) => <li key={item.step}><span>{item.step}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></li>)}</ol>
        </section>}

        {detail.scripts && <section className="article-block" aria-labelledby="copy-scripts">
          <p className="section-kicker">Copy-ready messages</p>
          <h2 id="copy-scripts">Two scripts for common AP stops</h2>
          <p>Put these messages in the SOP and change the bracketed fields. The wording keeps the assistant in a preparation role while the right owner makes the decision.</p>
          <div className="script-grid">{detail.scripts.map((script: any) => <blockquote key={script.title}><h3>{script.title}</h3><p>"{script.text}"</p></blockquote>)}</div>
        </section>}

        {detail.checklist && <section className="article-block checklist-card"><h2>{detail.checklistTitle}</h2><ul>{detail.checklist.map((item: string) => <li key={item}>{item}</li>)}</ul></section>}

        {detail.relatedLinks && <section className="article-block" aria-labelledby="related-planning">
          <p className="section-kicker">Keep planning</p>
          <h2 id="related-planning">Related AP role pages</h2>
          <p>Use the service pages to narrow the first task lane before you contact a staffing provider. The onboarding guide can then turn that lane into a first-week review plan.</p>
          <div className="related-grid">{detail.relatedLinks.filter((link:any)=>link?.href).map((link: any) => <a href={link.href} key={link.href}>{link.label}<span>Read more</span></a>)}</div>
        </section>}

        {detail.faqs && <section className="article-block faq-block" aria-labelledby="faq-title">
          <p className="section-kicker">Common questions</p>
          <h2 id="faq-title">{detail.faqHeading || 'Frequently asked questions'}</h2>
          {detail.faqs.map((faq: any) => <details key={faq.question}><summary>{faq.question}</summary><p>{inlineText(faq.answer, faq.question)}</p></details>)}
        </section>}

        {detail.banners?.[2] && <aside className="article-banner owner-sheet-banner" data-article-banner="true"><div><span>{detail.banners[2].eyebrow}</span><strong>{detail.banners[2].title}</strong><p>{detail.banners[2].text}</p></div><a className="article-banner-cta" data-banner-cta="true" href={detail.banners[2].href}>{detail.banners[2].label}</a></aside>}

        {detail.sources && <section className="article-block sources-block" aria-labelledby="sources-title">
          <p className="section-kicker">Factual checks</p>
          <h2 id="sources-title">{detail.sourcesHeading || 'Source notes'}</h2>
          <p>{detail.sourcesNote || 'These sources support the tax-form, access-control, and phishing guidance in this article. The planning numbers above are labeled examples and do not come from these sources.'}</p>
          <ol>{detail.sources.map((source: any) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.name}</a><span>{source.note}</span></li>)}</ol>
        </section>}
        {detail.legacyFooterNotes !== false && <>
        <p className='article-source-note'><a href="https://www.ilo.org/global/topics/non-standard-employment/WCMS_534825/lang--en/index.htm" target="_blank" rel="noopener noreferrer">International Labour Organization guidance on remote work arrangements</a> reinforces why remote role briefs should document expectations, communication rhythms, and accountable handoffs.</p>
        <p className='article-source-note'><a href='/contact-us'>Contact Us</a> to turn this article into a scoped Philippines-based staffing brief.</p>
        </>}
        </div></EditorialLayout>
        </article>
      <CTA/>
    </main>
    <Footer hideScope/>
  </>;
}
