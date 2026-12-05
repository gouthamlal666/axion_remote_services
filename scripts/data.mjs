// ─────────────────────────────────────────────────────────────────────────────
// AXION Remote Services – single source of truth for site content & settings.
// Edit this file, then run `npm run build`.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  name: 'AXION Remote Services',
  shortName: 'AXION',
  url: 'https://www.axionremoteservices.com', // no trailing slash
  slogan: 'Your Business. Our Remote Expertise.',
  foundingYear: 2021,
  foundingCountry: 'IN',

  // ── Contact details ── TODO(client): confirm before launch.
  email: 'info@axionremoteservices.com',
  phone: '+91 884-8322612', // shown as written; tel: links use digits only — empty hides it everywhere
  whatsapp: '918848322612', // digits only incl. country code, e.g. '919999999999' — empty hides the button
  linkedin: '', // full URL of the LinkedIn company page — empty hides the icon
  addressLocality: '', // e.g. 'Kochi'
  addressRegion: '', // e.g. 'Kerala'
  addressCountry: 'India',

  // ── Analytics / Search Console ── replace placeholders before launch.
  ga4Id: 'G-XXXXXXXXXX', // GA4 Measurement ID. While it stays a placeholder, no tracking script loads.
  gscVerification: '', // Google Search Console HTML-tag token (content="…"). Empty = not rendered (use DNS verification instead).
  bingVerification: '', // Optional Bing Webmaster Tools token

  // ── Enquiry form ── POST endpoint receiving the form (JSON).
  // Uses the Formspree form already connected on the previous website (works on any host).
  // Alternative for PHP/cPanel hosting: '/api/enquiry.php' (see src/static/api/enquiry.php).
  formEndpoint: 'https://formspree.io/f/xkovgjny',
};

// ── Services ────────────────────────────────────────────────────────────────
export const services = [
  {
    slug: 'cad-drafting-engineering-services',
    name: 'CAD Drafting & Engineering Services',
    short: 'CAD Drafting & Engineering',
    icon: 'drafting',
    img: 'cad-drafting',
    imgAlt: 'CAD drafting specialist preparing an engineering drawing in AutoCAD',
    title: 'CAD Drafting & Engineering Drafting Services | AXION',
    description: 'Outsourced AutoCAD drafting, engineering drawings, as-built drawings and drawing conversion for engineering, construction and oilfield companies worldwide.',
    keywords: ['CAD drafting services', 'outsource AutoCAD drafting', 'engineering drafting services', 'as-built drawings', 'oilfield drafting services'],
    summary: 'Comprehensive AutoCAD drafting and technical drawing services for engineering, construction, oilfield and infrastructure companies.',
    intro: 'We provide comprehensive AutoCAD drafting and technical drawing services to engineering, construction, oilfield, and infrastructure companies. Our remote drafting support helps your engineers and project teams keep drawing packages moving — without adding in-house headcount.',
    items: [
      ['AutoCAD Drafting', '2D drafting prepared to your title blocks, layers, standards and templates.'],
      ['Engineering Drawings and Detailing', 'Clear general arrangement, detail and section drawings for project teams.'],
      ['Technical Drawing Preparation', 'Accurate technical drawings developed from sketches, mark-ups and specifications.'],
      ['Mechanical and Structural Drafting Support', 'Drafting assistance for mechanical components, skids, structures and supports.'],
      ['Drawing Conversion and Modifications', 'PDF, scanned or legacy drawings converted to editable CAD, plus revisions and updates.'],
      ['As-built Drawings', 'Red-line mark-ups incorporated into accurate, record-ready as-built drawings.'],
      ['Engineering Documentation Support', 'Drawing registers, revision control and document packages for submittals.'],
    ],
    who: ['Engineering consultancies', 'Oil & gas and oilfield service companies', 'Construction contractors', 'Infrastructure and utilities firms', 'Fabrication and manufacturing businesses'],
    benefits: [
      ['Extend drafting capacity', 'Add drafting support during peak project phases without long hiring cycles.'],
      ['Work to your standards', 'Drawings follow your CAD standards, templates, layering and title blocks.'],
      ['Time-zone advantage', 'Mark-ups sent at the end of your day can be progressed while your team is offline.'],
    ],
    faqs: [
      ['Which drawing formats do you work with?', 'Our core tool is AutoCAD, so we typically deliver DWG files along with PDF prints. Other formats such as DXF can be agreed as part of the project scope.'],
      ['Can you follow our company CAD standards?', 'Yes. We work with your templates, title blocks, layer standards, dimension styles and checking procedures so drawings fit straight into your document system.'],
      ['Can you convert scanned or PDF drawings into CAD?', 'Yes. Drawing conversion and modification is one of our core capabilities, including redrawing legacy or scanned drawings into editable CAD files.'],
      ['How do you handle confidential engineering documents?', 'Access is restricted to authorised team members and we follow your information-security requirements for file transfer, storage and disposal. See our Data Security page for details.'],
    ],
  },
  {
    slug: 'data-entry-back-office-support',
    name: 'Data Entry & Back-Office Support',
    short: 'Data Entry & Back-Office',
    icon: 'database',
    img: 'data-analyst',
    imgAlt: 'Data entry and back-office specialist reviewing records on dual monitors',
    title: 'Data Entry & Back-Office Outsourcing Services | AXION',
    description: 'Accurate outsourced data entry, data processing, verification and back-office support for businesses in the USA, Canada, UK, Australia and beyond.',
    keywords: ['outsource data entry services', 'back office outsourcing', 'data processing services', 'document management outsourcing', 'data verification services'],
    summary: 'Accurate, efficient data processing and back-office services that help businesses streamline daily operations.',
    intro: 'We provide accurate and efficient data processing and back-office services to help businesses streamline their daily operations. From high-volume data entry to digital record management, we take on the routine work so your team can focus on clients and growth.',
    items: [
      ['Data Entry and Data Processing', 'Fast, accurate entry and processing of structured and unstructured data.'],
      ['Document Management', 'Indexing, filing, naming and organisation of business documents.'],
      ['Data Verification and Validation', 'Cross-checking records against source documents to improve data quality.'],
      ['Digital Record Management', 'Digitising, organising and maintaining electronic records.'],
      ['Database Updating', 'Keeping CRM, ERP and internal databases current and clean.'],
      ['Administrative Back-Office Support', 'Ongoing support for routine back-office tasks and workflows.'],
    ],
    who: ['Oil & gas operators and oilfield service companies', 'Banks and financial institutions', 'Insurance companies', 'Insolvency and restructuring firms', 'Healthcare providers', 'Growing professional services firms'],
    benefits: [
      ['Accuracy first', 'Defined checking steps help maintain consistent, reliable data quality.'],
      ['Scale with volume', 'Increase or reduce support as workloads change through the year.'],
      ['Free up your team', 'Move repetitive work off your team’s desks and onto ours.'],
    ],
    faqs: [
      ['What kind of data entry work can you handle?', 'Typical work includes forms, invoices, claims, customer and supplier records, spreadsheets, CRM/ERP updates and document indexing. We confirm the exact scope during onboarding.'],
      ['Can you work inside our own systems?', 'Yes. Where you provide secure access, we can work directly in your CRM, ERP, document-management or accounting systems according to your access policies.'],
      ['How do you ensure accuracy?', 'We agree quality checks, validation rules and escalation steps with you up front, and review output against those standards.'],
      ['Is there a minimum volume?', 'No fixed minimum. Engagements can range from a single remote professional to a dedicated team, depending on your requirements.'],
    ],
  },
  {
    slug: 'accounting-bookkeeping-services',
    name: 'Accounting & Bookkeeping Services',
    short: 'Accounting & Bookkeeping',
    icon: 'calculator',
    img: 'accounting',
    imgAlt: 'Remote bookkeeper reviewing financial statements and invoices',
    title: 'Outsourced Bookkeeping & Accounting Services | AXION',
    description: 'Outsourced bookkeeping, accounts payable & receivable, invoice processing and bank reconciliation for businesses in the USA, Canada, UK and Australia.',
    keywords: ['outsourced bookkeeping services', 'offshore accounting services', 'accounts payable outsourcing', 'bank reconciliation services', 'invoice processing services'],
    summary: 'Routine financial and bookkeeping support — AP/AR, invoice processing, reconciliations and reporting.',
    intro: 'Our accounting support services help businesses manage their routine financial and bookkeeping activities efficiently. We work alongside your finance team or external accountant, following your processes, chart of accounts and approval rules.',
    items: [
      ['Bookkeeping', 'Day-to-day recording of transactions in your accounting system.'],
      ['Accounts Payable and Receivable Support', 'Supplier bills, payment runs preparation, customer invoicing and collections follow-up.'],
      ['Invoice Processing', 'Capturing, coding and matching invoices for timely approval.'],
      ['Bank and Account Reconciliation', 'Regular reconciliation of bank, credit card and ledger accounts.'],
      ['Financial Data Entry', 'Accurate entry of financial data from source documents.'],
      ['Accounting Administration', 'Filing, document requests and general finance administration.'],
      ['Routine Financial Reporting Support', 'Preparation of routine reports and schedules for your review.'],
    ],
    who: ['Oil & gas and oilfield service companies', 'Small and mid-sized businesses', 'Accounting and bookkeeping firms', 'Insolvency practitioners', 'Banking and financial services teams', 'Multinational shared-service teams'],
    benefits: [
      ['Lower operating costs', 'Access skilled bookkeeping support at a lower cost than local hiring.'],
      ['Up-to-date books', 'Regular processing and reconciliations keep your numbers current.'],
      ['Works with your accountant', 'We support — not replace — your accountant or finance lead.'],
    ],
    faqs: [
      ['Which accounting software do you use?', 'We work in the systems our clients already use. Software access and the specific tools are agreed at onboarding.'],
      ['Do you file tax returns?', 'Our focus is bookkeeping and accounting support. Statutory filings, tax advice and sign-off remain with your accountant or licensed advisor in your country.'],
      ['Can you support businesses in different countries?', 'Yes. We support international clients and follow the processes, currency and reporting formats you specify.'],
      ['How is financial data kept confidential?', 'Access is limited to authorised personnel and we align with your security policies for system access and document handling.'],
    ],
  },
  {
    slug: 'medical-coding-services',
    name: 'Medical Coding Services',
    short: 'Medical Coding',
    icon: 'medical',
    img: 'medical-coding',
    imgAlt: 'Medical coding professional reviewing clinical documentation',
    title: 'Outsourced Medical Coding Services | AXION',
    description: 'Remote medical coding and healthcare admin support for providers and healthcare organisations, focused on accuracy, confidentiality and data protection.',
    keywords: ['outsource medical coding', 'remote medical coding services', 'medical coding company', 'healthcare back office support', 'medical records administration'],
    summary: 'Remote medical coding and related administrative support for healthcare organisations and medical providers.',
    intro: 'We provide remote medical coding and related administrative support services to healthcare organisations and medical service providers, subject to applicable industry standards and client requirements. Our focus is on accuracy, confidentiality, and compliance with relevant data protection requirements.',
    items: [
      ['Medical Coding Support', 'Coding support based on supplied clinical documentation and your agreed standards.'],
      ['Clinical Documentation Review', 'Organised review of records to support accurate coding.'],
      ['Coding Quality Checks', 'Defined review and escalation steps agreed with your team.'],
      ['Healthcare Administrative Support', 'Related admin tasks such as record organisation and data entry.'],
      ['Confidential Record Handling', 'Workflows aligned with your privacy and data-protection requirements.'],
    ],
    who: ['Medical practices and clinics', 'Hospitals and healthcare groups', 'Medical billing companies', 'Healthcare service providers'],
    benefits: [
      ['Accuracy-led', 'Structured review processes designed to support coding accuracy.'],
      ['Confidentiality by default', 'Restricted access and responsible handling of medical records.'],
      ['Flexible capacity', 'Support for backlogs, peaks or ongoing coding workloads.'],
    ],
    faqs: [
      ['Which coding standards do you work with?', 'Coding scope, code sets and standards are agreed with each client according to their country, specialty and payer requirements before work begins.'],
      ['How do you protect patient information?', 'Access to medical records is restricted to authorised personnel, and we follow the client’s privacy, security and data-protection requirements throughout the engagement.'],
      ['Can you start with a pilot?', 'Yes. Many clients begin with a defined pilot batch so both sides can validate quality, turnaround and communication before scaling.'],
      ['Do you work with providers outside India?', 'Yes. Our services are designed for international healthcare organisations, delivered remotely.'],
    ],
  },
  {
    slug: 'business-process-outsourcing',
    name: 'Business Process Outsourcing (BPO)',
    short: 'Business Process Outsourcing',
    icon: 'layers',
    img: 'bpo-support',
    imgAlt: 'BPO support specialist working with a professional remote team',
    title: 'Business Process Outsourcing (BPO) Services | AXION',
    description: 'Flexible BPO services: business process support, document processing, data management and customised back-office solutions for international companies.',
    keywords: ['business process outsourcing services', 'BPO company India', 'offshore BPO services', 'back office BPO', 'BPO for small business'],
    summary: 'Flexible BPO solutions to outsource selected business processes and improve productivity.',
    intro: 'We provide flexible BPO solutions to help organisations outsource selected business processes and improve productivity. We map your workflow, agree clear service expectations and build a remote support model around your volumes and priorities.',
    items: [
      ['Business Process Support', 'End-to-end or partial support for repeatable business processes.'],
      ['Document Processing', 'Receiving, classifying, extracting and filing business documents.'],
      ['Data Management', 'Maintaining accurate, organised and accessible business data.'],
      ['Operational Administration', 'Day-to-day operational tasks handled to agreed procedures.'],
      ['Process Coordination', 'Coordinating handoffs, follow-ups and status updates across teams.'],
      ['Customised Back-Office Solutions', 'A support model designed around your specific workflow.'],
    ],
    who: ['Oil & gas and oilfield service companies', 'Multinational businesses', 'Banking and insurance operations', 'Insolvency and restructuring firms', 'Professional services firms'],
    benefits: [
      ['Process-focused', 'Documented procedures and clear handoffs from day one.'],
      ['Cost-effective', 'Reduce operating costs while keeping control of quality.'],
      ['Scalable', 'Start small, then expand support as processes stabilise.'],
    ],
    faqs: [
      ['Which processes are suitable for outsourcing?', 'Repeatable, rules-based processes with clear inputs and outputs are usually the best starting point — for example document processing, data management and administrative workflows.'],
      ['How do you take over a process?', 'We follow four steps — understand, identify, customise and support — documenting your procedure, agreeing quality checks and then transitioning work in stages.'],
      ['Can we get a dedicated team?', 'Yes. Engagements can be a single remote professional, a dedicated team or shared back-office support.'],
      ['How do we communicate day to day?', 'We agree communication channels, reporting and review touchpoints that suit your team and time zone.'],
    ],
  },
  {
    slug: 'remote-administrative-services',
    name: 'Remote Administrative Services',
    short: 'Remote Administrative',
    icon: 'briefcase',
    img: 'operations-team',
    imgAlt: 'Remote administrative assistants coordinating business tasks',
    title: 'Remote Administrative & Virtual Assistant Services | AXION',
    description: 'Virtual administrative assistance: email and document management, reporting, scheduling and business support administration for businesses worldwide.',
    keywords: ['virtual administrative assistant', 'remote administrative services', 'outsourced admin support', 'virtual assistant for business', 'remote executive assistant'],
    summary: 'Virtual administrative assistance that reduces workloads and improves efficiency.',
    intro: 'We support businesses with a wide range of administrative and operational tasks, helping organisations reduce administrative workloads and improve efficiency. Our remote administrative professionals become a dependable extension of your team.',
    items: [
      ['Virtual Administrative Assistance', 'Dedicated remote assistance for day-to-day administrative work.'],
      ['Email and Document Management', 'Inbox triage, correspondence drafting and document organisation.'],
      ['Reporting and Documentation', 'Preparing reports, trackers, minutes and documentation.'],
      ['Scheduling and Coordination', 'Calendar management, meeting coordination and follow-ups.'],
      ['Business Support Administration', 'General business administration to keep operations running.'],
      ['General Operational Assistance', 'Flexible help with ad-hoc operational tasks.'],
    ],
    who: ['Business owners and executives', 'Oil & gas project and operations teams', 'Project and operations managers', 'Professional services firms', 'Growing SMEs', 'Multinational teams'],
    benefits: [
      ['Reclaim your time', 'Hand off routine admin and focus on higher-value work.'],
      ['Reliable continuity', 'Documented processes keep tasks moving consistently.'],
      ['Flexible engagement', 'Part-time, full-time or task-based support.'],
    ],
    faqs: [
      ['What does a remote administrative assistant do?', 'Typical tasks include inbox and calendar management, document preparation, reporting, data updates, scheduling and general coordination — tailored to your needs.'],
      ['Can the assistant work during our business hours?', 'Working hours and overlap with your time zone are agreed as part of the engagement.'],
      ['Which tools can you use?', 'We work in the email, document, collaboration and project tools your team already uses, according to your access policies.'],
      ['How quickly can we start?', 'After an initial discussion and scope confirmation, onboarding timelines are agreed based on the role and requirements.'],
    ],
  },
];

// ── Industries ───────────────────────────────────────────────────────────────
export const industries = [
  { name: 'Oil & Gas and Oilfield Services', icon: 'droplet', href: '/industries/oil-and-gas/', priority: true, text: 'Drafting, documentation and back-office support for energy and oilfield service companies.' },
  { name: 'Banking and Financial Services', icon: 'bank', text: 'Data processing, reconciliations and operational support for financial institutions.' },
  { name: 'Insolvency and Financial Restructuring', icon: 'scale', text: 'Case administration, document handling and data organisation for insolvency teams.' },
  { name: 'Insurance', icon: 'umbrella', text: 'Document processing, data verification and administrative support for insurers.' },
  { name: 'Engineering and Technical Services', icon: 'drafting', text: 'CAD drafting, technical drawings and engineering documentation support.' },
  { name: 'Construction and Infrastructure', icon: 'building', text: 'As-built drawings, drawing conversions and project documentation support.' },
  { name: 'Healthcare and Medical Services', icon: 'pulse', text: 'Medical coding and healthcare administrative support with strict confidentiality.' },
  { name: 'Other Professional and Corporate Services', icon: 'briefcase', text: 'Flexible administrative, accounting and BPO support for corporate teams.' },
];

// ── Oil & Gas: AXION's priority sector (homepage feature + /industries/oil-and-gas/) ──
export const oilGas = {
  path: '/industries/oil-and-gas/',
  title: 'Oil & Gas Outsourcing Services | AXION Remote Services',
  description: 'Remote CAD drafting, engineering documentation, field data, accounting and back-office support for oil & gas and oilfield service companies.',
  h1: 'Remote support for oil &amp; gas and oilfield service companies',
  lead: 'Drafting, documentation, field data, accounting and back-office support for upstream, midstream and oilfield service teams, delivered remotely by a skilled team in India.',
  intro: 'Oil and gas operations generate a constant flow of drawings, field tickets, well records, invoices and compliance documents. AXION Remote Services gives operators, oilfield service companies and EPC contractors dependable remote capacity for this work, so engineers, field supervisors and finance teams can stay focused on operations.',
  areas: [
    ['drafting', 'Drafting and engineering drawings', 'P&amp;IDs, piping and facility layouts, well site and lease drawings, as-built updates and drawing conversions in AutoCAD.', 'cad-drafting-engineering-services'],
    ['clipboard', 'Technical documentation and document control', 'Document registers, transmittals, revision control and formatting of procedures, data books and HSE documentation.', 'remote-administrative-services'],
    ['database', 'Field data and well records', 'Entry and organisation of field tickets, daily reports, production data and well files, including digitising paper records.', 'data-entry-back-office-support'],
    ['calculator', 'Contract and oilfield accounting support', 'Accounts payable and receivable, invoice and field-ticket matching, vendor reconciliations and month-end preparation.', 'accounting-bookkeeping-services'],
    ['layers', 'Back-office and operations support', 'Purchase orders, procurement administration, timesheets, crew and contractor paperwork, and day-to-day process support.', 'business-process-outsourcing'],
    ['trending', 'Reporting and data analysis', 'Compiling recurring operational and cost reports, cleaning datasets and preparing spreadsheets and dashboards for review.', 'data-entry-back-office-support'],
  ],
  who: ['Upstream exploration and production operators', 'Oilfield service and equipment companies', 'EPC contractors and engineering consultancies', 'Midstream, pipeline and storage companies', 'Energy and petroleum services firms'],
  why: [
    ['target', 'Priority sector for AXION', 'Oil &amp; gas and oilfield services is the first sector we built our service around, and the one we put first.'],
    ['shield', 'Confidential by default', 'Drawings, well data and commercial documents are handled under NDA and your access rules, using the systems you choose.'],
    ['clock', 'Work done overnight', 'India’s time difference lets drawings, reports and data entry move forward while your field and office teams are off shift.'],
    ['sliders', 'Flexible capacity', 'Scale support up for drilling programmes, shutdowns and project peaks, and back down when activity slows.'],
  ],
  faqs: [
    ['What oil and gas work can you take on remotely?', 'Typical tasks include CAD drafting and as-built updates, document control, field ticket and well data entry, contract accounting support, procurement administration and recurring reporting. We agree scope, formats and review steps with you before work starts.'],
    ['Do you work in our own systems and templates?', 'Yes. We follow your drawing standards, title blocks, document numbering and accounting procedures, and work in the systems and file locations you provide according to your access policies.'],
    ['How do you protect drawings and well data?', 'Team members work under confidentiality agreements, access is limited to what each task needs, and we follow the data-handling requirements you set. See our data security page for more detail.'],
    ['Can you support project peaks or shutdowns?', 'Yes. Support can start with one specialist and scale to a larger team for drilling programmes, turnarounds or project close-out, then reduce when the workload drops.'],
  ],
};

export const whyChoose = [
  ['International Business Experience', 'Our foundation is built on international professional experience and an understanding of the operational requirements of multinational organisations.', 'globe'],
  ['Multi-Industry Capabilities', 'We offer diverse services across oil & gas, engineering, accounting, administration, data processing, and business operations.', 'layers'],
  ['Cost-Effective Solutions', 'Our remote service model helps businesses optimise operating costs while maintaining reliable service delivery.', 'trending'],
  ['Flexible & Scalable Support', 'Flexible engagement models adapted to individual business requirements, workloads, and operational needs.', 'sliders'],
  ['Quality & Accuracy', 'We emphasise accuracy, accountability, confidentiality, and consistency in every assignment.', 'target'],
  ['Long-Term Business Partnerships', 'Lasting relationships built on dependable service, transparent communication, and continuous improvement.', 'handshake'],
];

export const process = [
  ['Understand', 'Learn the client’s processes, priorities and operational requirements.'],
  ['Identify', 'Find suitable tasks and processes for reliable remote support.'],
  ['Customize', 'Shape a service arrangement around workload and business needs.'],
  ['Support', 'Deliver dependable support with communication and continuous improvement.'],
];

export const security = [
  ['Confidentiality', 'Respecting the privacy of our clients and maintaining the confidentiality of all business information and records handled during service delivery.', 'eye'],
  ['Data Protection', 'Following appropriate data handling practices and implementing relevant safeguards to protect client information against unauthorised access, disclosure, alteration, or loss.', 'shield'],
  ['Access Control', 'Ensuring that access to client information is restricted to authorised personnel based on their assigned responsibilities and client requirements.', 'key'],
  ['Client Compliance', 'Following applicable legal and regulatory requirements, as well as client-specific policies, procedures, and information security guidelines.', 'clipboard'],
  ['Secure Information Handling', 'Maintaining responsible practices for receiving, processing, storing, transferring, and disposing of client information in accordance with agreed contractual and security requirements.', 'lock'],
  ['Employee Responsibility', 'Promoting awareness among team members regarding confidentiality, responsible data handling, and professional conduct.', 'users'],
];

export const homeFaqs = [
  ['What services does AXION Remote Services provide?', 'We provide CAD drafting & engineering services, data entry & back-office support, accounting & bookkeeping, medical coding, business process outsourcing (BPO) and remote administrative services. Oil & gas and oilfield services is our priority sector.'],
  ['Do you work with oil and gas companies?', 'Yes. Oil & gas is our priority sector. We support operators, oilfield service companies and EPC contractors with CAD drafting and as-built updates, document control, field ticket and well data entry, contract accounting and back-office work.'],
  ['Which countries do you serve?', 'We support businesses worldwide, with a focus on the USA, Canada, the UK, Australia, New Zealand, Singapore, Germany, the Middle East and other European countries.'],
  ['Where is AXION Remote Services based?', 'AXION Remote Services was established in India in 2021 in collaboration with Canadian business associates, and delivers its services remotely to international clients.'],
  ['Can I hire a single remote professional or a full team?', 'Yes. Whether you need an individual remote professional, a dedicated team, or ongoing back-office support, we tailor the engagement to your workload and requirements.'],
  ['How do you keep our data secure and confidential?', 'We restrict access to authorised personnel, follow responsible data-handling practices and align with each client’s security policies and applicable legal requirements.'],
  ['How do we get started?', 'Send us an enquiry with a short description of your requirements. We will arrange a discussion to understand your processes and propose a suitable remote support arrangement.'],
];

// ── Country / region landing pages (International SEO) ───────────────────────
// hreflang: list of language-region codes this page targets.
export const countries = [
  {
    slug: 'usa', name: 'USA', fullName: 'the United States', code: 'US', hreflang: ['en-US'], spelling: 'us',
    areaServed: [{ '@type': 'Country', name: 'United States' }],
    title: 'Outsourcing Services for US Businesses | AXION',
    description: 'Outsource bookkeeping, CAD drafting, data entry, medical coding and back-office work to AXION. Reliable, cost-effective remote support for US companies.',
    h1: 'Remote Outsourcing Services for Businesses in the USA',
    keywords: ['outsourcing services USA', 'offshore bookkeeping for US companies', 'outsource CAD drafting USA', 'medical coding outsourcing USA', 'virtual administrative assistant USA'],
    intro: 'US companies — from oilfield service operators in Texas to accounting firms and healthcare providers nationwide — use AXION Remote Services to extend their teams with skilled remote professionals. We take on drafting, bookkeeping, data processing, medical coding and administrative workloads so your in-house team can focus on clients and growth.',
    timezone: 'India is 9.5–12.5 hours ahead of US time zones, so work handed over at the end of your day can be progressed overnight — and scheduled overlap hours can be arranged for calls and reviews.',
    compliance: 'For healthcare and financial work we align with the privacy, security and contractual requirements you specify, including client-defined controls for protected health information.',
    focus: ['Oil & gas and oilfield services', 'Healthcare and medical practices', 'Accounting and bookkeeping firms', 'Engineering and construction'],
    featured: ['medical-coding-services', 'accounting-bookkeeping-services', 'cad-drafting-engineering-services'],
  },
  {
    slug: 'canada', name: 'Canada', fullName: 'Canada', code: 'CA', hreflang: ['en-CA'], spelling: 'us',
    areaServed: [{ '@type': 'Country', name: 'Canada' }],
    title: 'Outsourcing Services for Canadian Businesses | AXION',
    description: 'Remote CAD drafting, bookkeeping, data entry and admin support for Canadian oilfield, insolvency and engineering firms. Founded with Canadian partners.',
    h1: 'Remote Business Support for Canadian Companies',
    keywords: ['outsourcing services Canada', 'oilfield drafting services Alberta', 'outsourced bookkeeping Canada', 'insolvency administration support Canada', 'virtual assistant Canada'],
    intro: 'AXION Remote Services was established in 2021 in collaboration with Canadian business associates, so we understand how Canadian businesses operate. We support oilfield and energy companies, insolvency and restructuring firms, engineering organisations and financial-services teams with dependable remote drafting, accounting and back-office support.',
    timezone: 'India is 9.5–13.5 hours ahead of Canadian time zones, enabling next-morning turnaround on many tasks, with overlap hours arranged when you need live collaboration.',
    compliance: 'We handle personal and business information in line with your policies and the contractual privacy requirements you set, including expectations under Canadian privacy legislation such as PIPEDA.',
    focus: ['Oil & gas and oilfield services (Alberta & beyond)', 'Insolvency and financial restructuring', 'Engineering and technical services', 'Banking and insurance'],
    featured: ['cad-drafting-engineering-services', 'accounting-bookkeeping-services', 'data-entry-back-office-support'],
  },
  {
    slug: 'uk', name: 'UK', fullName: 'the United Kingdom', code: 'GB', hreflang: ['en-GB'], spelling: 'uk',
    areaServed: [{ '@type': 'Country', name: 'United Kingdom' }],
    title: 'Outsourcing Services for UK Businesses | AXION',
    description: 'Outsourced bookkeeping, insolvency case administration, data entry, CAD drafting and virtual admin support for UK businesses. GDPR-aware remote support.',
    h1: 'Outsourced Business Support for UK Organisations',
    keywords: ['outsourcing services UK', 'outsourced bookkeeping UK', 'insolvency administration outsourcing UK', 'offshore data entry UK', 'virtual administrative assistant UK'],
    intro: 'UK accountancy practices, insolvency practitioners, insurers and engineering firms partner with AXION Remote Services to manage essential back-office functions remotely. We help you control costs, clear backlogs and scale support up or down as caseloads change.',
    timezone: 'India is just 4.5–5.5 hours ahead of the UK, giving a full morning of same-day overlap for calls, reviews and quick turnarounds.',
    compliance: 'We align our data-handling with your UK GDPR obligations and the data-processing terms agreed in your contract, with access restricted to authorised personnel.',
    focus: ['Oil & gas and North Sea energy', 'Insolvency and restructuring practices', 'Accountancy and bookkeeping firms', 'Insurance', 'Engineering and construction'],
    featured: ['accounting-bookkeeping-services', 'business-process-outsourcing', 'remote-administrative-services'],
  },
  {
    slug: 'australia', name: 'Australia', fullName: 'Australia', code: 'AU', hreflang: ['en-AU'], spelling: 'uk',
    areaServed: [{ '@type': 'Country', name: 'Australia' }],
    title: 'Offshore Outsourcing for Australian Businesses | AXION',
    description: 'Cost-effective offshore bookkeeping, CAD drafting, data entry and virtual admin support for Australian businesses, with strong business-hours overlap.',
    h1: 'Offshore Remote Support for Australian Businesses',
    keywords: ['offshore staffing Australia', 'outsourced bookkeeping Australia', 'CAD drafting services Australia', 'virtual assistant Australia', 'back office outsourcing Australia'],
    intro: 'Australian businesses in construction, engineering, energy, finance and professional services use AXION Remote Services to add skilled capacity without the cost of local hiring. Our remote professionals integrate with your existing systems and processes.',
    timezone: 'India is 2.5–5.5 hours behind Australian time zones, so our working day overlaps comfortably with your afternoon for live collaboration.',
    compliance: 'We follow your information-security policies and contractual privacy requirements, including expectations arising from the Australian Privacy Principles.',
    focus: ['Construction and infrastructure', 'Oil & gas, LNG, mining and engineering services', 'Accounting and bookkeeping firms', 'Insurance and financial services'],
    featured: ['cad-drafting-engineering-services', 'accounting-bookkeeping-services', 'remote-administrative-services'],
  },
  {
    slug: 'new-zealand', name: 'New Zealand', fullName: 'New Zealand', code: 'NZ', hreflang: ['en-NZ'], spelling: 'uk',
    areaServed: [{ '@type': 'Country', name: 'New Zealand' }],
    title: 'Outsourcing Services for New Zealand Businesses | AXION',
    description: 'Remote bookkeeping, data entry, CAD drafting and virtual admin support for New Zealand businesses. Flexible, scalable outsourcing from AXION.',
    h1: 'Remote Outsourcing Support for New Zealand Businesses',
    keywords: ['outsourcing services New Zealand', 'outsourced bookkeeping NZ', 'virtual assistant NZ', 'CAD drafting outsourcing NZ', 'offshore admin support New Zealand'],
    intro: 'New Zealand SMEs and professional firms often need extra capacity without adding permanent headcount. AXION Remote Services provides flexible bookkeeping, drafting, data and administrative support that scales with your workload.',
    timezone: 'India is 6.5–7.5 hours behind New Zealand, so our mornings overlap with your afternoons — and tasks sent at the end of your day are progressed the same day.',
    compliance: 'We align with your privacy requirements and contractual obligations, including expectations under the New Zealand Privacy Act 2020.',
    focus: ['Professional services and SMEs', 'Construction and engineering', 'Accounting and bookkeeping practices', 'Healthcare providers'],
    featured: ['accounting-bookkeeping-services', 'remote-administrative-services', 'data-entry-back-office-support'],
  },
  {
    slug: 'singapore', name: 'Singapore', fullName: 'Singapore', code: 'SG', hreflang: ['en-SG'], spelling: 'uk',
    areaServed: [{ '@type': 'Country', name: 'Singapore' }],
    title: 'BPO & Outsourcing Services for Singapore | AXION',
    description: 'BPO, back-office, accounting support and CAD drafting for Singapore companies and regional HQs. Near time-zone, cost-effective remote support.',
    h1: 'Remote BPO & Back-Office Support for Singapore Companies',
    keywords: ['BPO services Singapore', 'back office outsourcing Singapore', 'outsourced accounting support Singapore', 'data entry outsourcing Singapore', 'CAD drafting Singapore'],
    intro: 'Singapore is home to regional headquarters for banking, insurance, energy and engineering businesses. AXION Remote Services supports these teams with scalable back-office, accounting, data and drafting support that frees regional staff for higher-value work.',
    timezone: 'India is only 2.5 hours behind Singapore, so we work almost entirely within your business day.',
    compliance: 'We follow your information-security policies and contractual data-protection requirements, including expectations arising from Singapore’s PDPA.',
    focus: ['Banking and financial services', 'Insurance', 'Oil & gas, marine and offshore', 'Engineering and infrastructure'],
    featured: ['business-process-outsourcing', 'accounting-bookkeeping-services', 'data-entry-back-office-support'],
  },
  {
    slug: 'germany', name: 'Germany', fullName: 'Germany', code: 'DE', hreflang: ['en-DE'], spelling: 'uk',
    areaServed: [{ '@type': 'Country', name: 'Germany' }],
    title: 'Outsourcing for German Companies (English) | AXION',
    description: 'English-language CAD drafting, engineering documentation and back-office support for German engineering and industrial firms. GDPR-aware outsourcing.',
    h1: 'Remote Engineering & Back-Office Support for German Companies',
    keywords: ['outsourcing services Germany', 'CAD drafting outsourcing Germany', 'engineering drafting services Germany', 'back office outsourcing Germany', 'Outsourcing Dienstleistungen'],
    intro: 'Germany’s engineering, manufacturing and industrial companies face growing demand for skilled technical and administrative capacity. AXION Remote Services provides English-language CAD drafting, engineering documentation and back-office support that integrates with your existing teams.',
    timezone: 'India is 3.5–4.5 hours ahead of Germany, giving a strong overlap across your morning and early afternoon.',
    compliance: 'We align our data handling with your GDPR (DSGVO) obligations and the data-processing agreement terms set in your contract.',
    focus: ['Mechanical and industrial engineering', 'Construction and infrastructure', 'Energy, oil & gas and process industries', 'Corporate and shared-service teams'],
    featured: ['cad-drafting-engineering-services', 'data-entry-back-office-support', 'business-process-outsourcing'],
  },
  {
    slug: 'middle-east', name: 'Middle East', fullName: 'the Middle East', code: 'AE', hreflang: ['en-AE', 'en-SA', 'en-QA', 'en-OM', 'en-KW', 'en-BH'], spelling: 'uk',
    areaServed: ['United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Oman', 'Kuwait', 'Bahrain'].map((n) => ({ '@type': 'Country', name: n })),
    title: 'Outsourcing Services in UAE, Saudi & Qatar | AXION',
    description: 'Oil & gas drafting, engineering documentation, accounting and back-office outsourcing for the UAE, Saudi Arabia, Qatar, Oman, Kuwait and Bahrain.',
    h1: 'Remote Outsourcing Services for the Middle East',
    keywords: ['outsourcing services UAE', 'oil and gas drafting services Middle East', 'back office outsourcing Dubai', 'bookkeeping outsourcing Saudi Arabia', 'CAD drafting Qatar'],
    intro: 'Energy, construction, engineering and financial-services companies across the GCC partner with AXION Remote Services for drafting, documentation, accounting and back-office support. Our team understands the pace and documentation demands of large oil & gas and infrastructure projects.',
    timezone: 'India is only 1.5–2.5 hours ahead of the Gulf, so we work almost entirely within your business day.',
    compliance: 'We follow your information-security policies and contractual requirements, including expectations under regional data-protection laws such as the UAE PDPL and Saudi PDPL.',
    focus: ['Oil & gas and oilfield services', 'Construction and infrastructure', 'Engineering', 'Banking and finance'],
    featured: ['cad-drafting-engineering-services', 'accounting-bookkeeping-services', 'business-process-outsourcing'],
  },
  {
    slug: 'europe', name: 'Europe', fullName: 'Europe', code: 'EU', hreflang: ['en-IE', 'en-NL', 'en-BE', 'en-FR', 'en-CH', 'en-SE', 'en-DK', 'en-NO'], spelling: 'uk',
    areaServed: ['Ireland', 'Netherlands', 'Belgium', 'France', 'Switzerland', 'Sweden', 'Denmark', 'Norway'].map((n) => ({ '@type': 'Country', name: n })),
    title: 'Outsourcing Services for European Businesses | AXION',
    description: 'English-language back-office, accounting, CAD drafting and BPO for businesses in Ireland, the Netherlands, the Nordics, France, Belgium and Switzerland.',
    h1: 'Remote Business Support for Companies Across Europe',
    keywords: ['outsourcing services Europe', 'back office outsourcing Ireland', 'BPO services Netherlands', 'CAD drafting outsourcing Europe', 'GDPR compliant outsourcing'],
    intro: 'From Ireland and the Netherlands to the Nordics and Switzerland, European businesses use AXION Remote Services for English-language back-office, accounting, drafting and administrative support — helping them manage costs and access skilled capacity.',
    timezone: 'India is 3.5–5.5 hours ahead of most European time zones, giving several hours of same-day overlap.',
    compliance: 'We align our data handling with your GDPR obligations and the data-processing terms agreed in your contract.',
    focus: ['Oil & gas, energy and engineering (including North Sea operators)', 'Banking, insurance and fintech', 'Insolvency and restructuring', 'Corporate shared-service teams'],
    featured: ['business-process-outsourcing', 'cad-drafting-engineering-services', 'accounting-bookkeeping-services'],
  },
];
