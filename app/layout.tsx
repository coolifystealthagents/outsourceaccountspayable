import { AcrClient } from './acr-client';
import { SkipLink } from './skip-link';
import Script from 'next/script';
import './globals.css';
import type { Metadata } from 'next';
import './studio.css';
import "./site-chrome-fixes.css";

export const metadata: Metadata = { metadataBase: new URL('https://outsourceaccountspayable.com'), title: { default: 'Outsource Accounts Payable | Managed AP Support', template: '%s' }, description: 'Plan outsourced accounts payable support for invoice intake, vendor follow-up, approval tracking, reporting, and finance controls.', openGraph: { title: 'Outsource Accounts Payable', description: 'Practical accounts payable staffing, task, control, and onboarding guides.', url: 'https://outsourceaccountspayable.com', siteName: 'Outsource Accounts Payable', type:'website' }, twitter:{card:'summary_large_image',title:'Outsource Accounts Payable',description:'Controlled accounts payable support for finance teams.'} };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang='en'><body><SkipLink/><div id="site-content">{children}</div><AcrClient/><Script id="acr-tracker-config" strategy="beforeInteractive">{`window.ACR_TRACKER_CONFIG={siteId:'outsource-accounts-payable',endpoint:'/ingest/track',debug:false,funnelSteps:[{path:'/contact-us',step:1,label:'Form Page',event:'funnel_form_page'},{path:'/contact',step:1,label:'Form Page',event:'funnel_form_page'},{path:'/thank-you',step:2,label:'Form Submitted',event:'funnel_form_submitted'},{path:'/thanks-whats-next',step:3,label:'Booking Confirmed',event:'funnel_booking_confirmed'}]};`}</Script><Script src="https://acrtracking.stealthagents.us/v1/tracker.js" strategy="afterInteractive"/>
        <Script
          id="databull-analytics"
          src="https://databull.stealthagents.us/js/script.js"
          data-website-id="dc_onwn6dk4c2ci5z"
          data-domain="outsourceaccountspayable.com"
          strategy="afterInteractive"
        /><PostCoverAssets /></body></html>}

import PostCoverAssets from "./PostCoverAssets";
