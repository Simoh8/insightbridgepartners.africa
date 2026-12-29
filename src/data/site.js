// Central site data - update contact details & images here.
const u = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`
export { u }

// People-at-work photography for the landing page and inner pages.
// All IDs verified to resolve; replace with IBP's own photography later.
const heroSlides = [
  u('photo-1552664730-d307ca884978', 1920), // team workshop
  u('photo-1522202176988-66273c2fd55f', 1920), // team around laptops
  u('photo-1531482615713-2afd69097998', 1920), // presentation / data review
  u('photo-1605000797499-95a51c5269ae', 1920), // farmer at work
]

export { heroSlides }

// Generate srcset for responsive images with multiple widths
const srcset = (url, widths = [400, 800, 1200, 1600]) => {
  if (url.includes('unsplash.com')) {
    return widths.map(w => `${url.replace(/w=\d+/, `w=${w}`)} ${w}w`).join(', ')
  }
  if (url.includes('flickr.com')) {
    return widths.map(w => `${url.replace('_b.jpg', `_${w < 800 ? 'n' : 'b'}.jpg`)} ${w}w`).join(', ')
  }
  if (url.includes('wikimedia.org')) {
    return widths.map(w => `${url.replace(/\/\d+px-/, `/${w}px-`)} ${w}w`).join(', ')
  }
  // For services that don't support dynamic resizing, return empty to use src only
  if (url.includes('chatglm.cn')) {
    return undefined
  }
  return undefined
}

// Generate sizes attribute for responsive images
const sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'

export { srcset, sizes }

export const site = {
  name: 'Insight Bridge Partners',
  legalName: 'Insight Bridge Partners Ltd',
  shortName: 'IBP',
  tagline: 'Bridging evidence and decision-making',
  slogan: 'Turning evidence into strategy. Strategy into results.',
  mandate:
    'Insight Bridge Partners helps governments, funders and businesses across Africa turn evidence into strategy, and strategy into measurable results.',
  descriptor: 'Strategy, monitoring and evaluation consultancy founded on 17+ years of specialist experience',
  email: 'insightbp26@gmail.com',
  phoneDisplay: '+254 740 742 484',
  phoneTel: '+254740742484',
  whatsapp: '254740742484', // international format, digits only
  location: 'Nairobi, Kenya',
  address: 'Nairobi, Kenya', // TODO: confirm full office address with Jackline
  website: 'www.insightbridgepartners.com',
  focus: 'Kenya · East Africa · Africa · International markets',
  founder: {
    name: 'Jackline Adisa',
    role: 'Founder',
    initials: 'JA',
  },
  socials: {
    linkedin: '', // placeholder - add URL when the firm page exists
    facebook: '',
    instagram: '',
  },
}

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/sectors', label: 'Sectors' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

export const images = {
  hero: {
    slides: heroSlides,
    src: heroSlides[0],
    priority: true,
  },
  who: {
    src: u('photo-1573164713988-8665fc963095', 1200), // professional at work
    srcset: srcset(u('photo-1573164713988-8665fc963095', 1200)),
  },
  aboutTeam: {
    src: u('photo-1556761175-b413da4baf72', 1200), // team meeting
    srcset: srcset(u('photo-1556761175-b413da4baf72', 1200)),
  },
  aboutCity: {
    src: u('photo-1434030216411-0b793f4b4173', 1200), // notes & planning
    srcset: srcset(u('photo-1434030216411-0b793f4b4173', 1200)),
  },
  aboutField: {
    src: u('photo-1517486808906-6ca8b3f04846', 1600), // collaboration
    srcset: srcset(u('photo-1517486808906-6ca8b3f04846', 1600)),
  },
  strategy: {
    src: u('photo-1454165804606-c3d57bc86b40', 1200), // strategy & analysis
    srcset: srcset(u('photo-1454165804606-c3d57bc86b40', 1200)),
  },
  capacity: {
    src: u('photo-1503676260728-1c00da094a0b', 1200), // learning & education
    srcset: srcset(u('photo-1503676260728-1c00da094a0b', 1200)),
  },
  cta: {
    src: u('photo-1542744173-8e7e53415bb0', 1600), // team together
    srcset: srcset(u('photo-1542744173-8e7e53415bb0', 1600)),
  },
  contact: {
    src: u('photo-1521791136064-7986c2920216', 1200), // handshake
    srcset: srcset(u('photo-1521791136064-7986c2920216', 1200)),
  },
  sectors: {
    health: {
      src: u('photo-1576091160399-112ba8d25d1d', 1000),
      srcset: srcset(u('photo-1576091160399-112ba8d25d1d', 1000)),
    },
    education: {
      src: u('photo-1524178232363-1fb2b075b655', 1000), // classroom / lecture
      srcset: srcset(u('photo-1524178232363-1fb2b075b655', 1000)),
    },
    food: {
      src: u('photo-1542838132-92c53300491e', 1000), // fresh produce market
      srcset: srcset(u('photo-1542838132-92c53300491e', 1000)),
    },
    finance: {
      src: u('photo-1551288049-bebda4e38f71', 1000), // data & dashboards
      srcset: srcset(u('photo-1551288049-bebda4e38f71', 1000)),
    },
    humanitarian: {
      src: u('photo-1593113646773-028c64a8f1b8', 1000), // volunteers
      srcset: srcset(u('photo-1593113646773-028c64a8f1b8', 1000)),
    },
    inclusion: {
      src: u('photo-1529156069898-49953e39b3ac', 1000), // young professionals
      srcset: srcset(u('photo-1529156069898-49953e39b3ac', 1000)),
    },
    climate: {
      src: u('photo-1441974231531-c6227db76b6e', 1000), // forest / nature
      srcset: srcset(u('photo-1441974231531-c6227db76b6e', 1000)),
    },
  },
}

export const stats = [
  { num: '17+', label: 'Years of experience', value: 17, suffix: '+' },
  { num: 'USD 5M+', label: 'In programmes managed', value: 5, prefix: 'USD ', suffix: 'M+' },
  { num: '7', label: 'African countries', value: 7 },
  { num: '25+', label: 'TVET institutions supported', value: 25, suffix: '+' },
]

export const founderStatement =
  'Insight Bridge Partners was founded in 2025 by Jackline Adisa, a strategy, monitoring and evaluation specialist with 17+ years of experience in Africa. She has held senior roles on programmes funded by Mastercard Foundation, USAID, Global Affairs Canada and UKAid, and has led evaluations and strategy assignments for development and private sector clients. IBP brings that experience to every assignment, with associate specialists chosen to fit the work.'

export const about = {
  intro:
    'Insight Bridge Partners Ltd (IBP) is a strategy, monitoring and evaluation consultancy founded in 2025 by Jackline Adisa. The firm brings her 17+ years of hands-on experience to every assignment, with associate specialists chosen to fit the work. Our Founder has worked on programmes funded by Mastercard Foundation, USAID, NORAD and the Rockefeller Foundation, and has managed multi-country portfolios exceeding USD 5 million.',
  partners:
    'We partner with governments and public sector institutions, development organisations and international agencies, NGOs and civil society, foundations and philanthropic organisations, financial institutions and banks, as well as private sector enterprises ranging from SMEs to corporates. Our work spans end-to-end strategy development and implementation for private sector clients, through to large-scale public sector programmes and multi-country development initiatives.',
  approach:
    'Our approach is grounded in 17+ years of practitioner experience navigating the complexity of African and emerging markets. We combine methodological rigour with contextual intelligence, analytical depth with implementation pragmatism, and strategic insight with hands-on delivery support. We do not just advise, we embed, transfer capability, and stay accountable for results.',
  focus:
    'Our Founder has worked on programmes in seven African countries: Kenya, Uganda, Tanzania (including Zanzibar), Zambia, DRC, Rwanda and Ghana.',
}

export const services = [
  {
    num: '01',
    title: 'Programme Management & Implementation',
    desc: 'We provide end-to-end programme management expertise, translating strategic intent into delivery excellence. Our practitioners bring 17+ years of experience managing complex, multi-stakeholder programmes across geographies and sectors, ensuring robust governance, risk management, and results-based accountability from design through close-out.',
    tags: 'PMO · Delivery · Recovery',
    card: 'End-to-end delivery, from design and start-up to close-out and recovery.',
    items: [
      'Programme and project design with robust risk and stakeholder frameworks',
      'Programme management and implementation support with results-based oversight',
      'Project Management Office (PMO) establishment and institutional strengthening',
      'Programme recovery and turnaround strategies for underperforming initiatives',
      'Contract management and vendor performance oversight',
    ],
  },
  {
    num: '02',
    title: 'MERL - Monitoring, Evaluation, Research, Accountability & Learning',
    desc: 'We design and institutionalise evidence systems that stand up to the most rigorous scrutiny. Our MERL practice combines methodological depth with practical implementation experience, ensuring that measurement, evaluation and learning are not compliance exercises but strategic tools for continuous improvement and adaptive decision-making.',
    tags: 'MEL · Evaluations · Data',
    card: 'Evidence systems, evaluations and learning that stand up to scrutiny.',
    items: [
      'Baseline, midline and endline studies with robust sampling and causal inference methods',
      'Programme and project evaluations utilising mixed-methods and theory-driven approaches',
      'MEL framework and system development aligned to international standards (OECD-DAC, UN)',
      'Results frameworks, logical frameworks and Theories of Change with pathway validation',
      'Data quality assessments (DQA) and system strengthening for credible evidence',
    ],
  },
  {
    num: '03',
    title: 'Strategy & Organisational Development',
    desc: 'We partner with public and private sector organisations to develop and execute strategy that translates ambition into measurable impact. From institutional diagnostics and corporate strategy to end-to-end private sector transformation, our work is grounded in deep sector expertise, analytical rigour, and practical implementation experience spanning 17+ years across African and international markets.',
    tags: 'Strategy · OD · Governance',
    card: 'Strategy that translates ambition into measurable impact.',
    items: [
      'Corporate and institutional strategic planning (3–5 years) with scenario modelling and risk analysis',
      'Business strategy development and reviews for growth, turnaround, and market positioning',
      'Institutional and organisational capacity assessments using maturity frameworks and benchmarking',
      'Governance frameworks and operational policies with international best practice alignment',
      'Business growth and market-entry strategies with competitive analysis and entry mode selection',
    ],
  },
  {
    num: '04',
    title: 'Research, Studies & Assessments',
    desc: 'We generate evidence that informs policy, investment and operational decisions. Our research practice combines methodological sophistication with contextual understanding, delivering studies and assessments that meet the highest standards of rigour while remaining actionable for decision-makers across government, development and private sector contexts.',
    tags: 'Research · Studies · Insights',
    card: 'Evidence that informs policy, investment and operational decisions.',
    items: [
      'Feasibility studies and assessments with financial modelling, risk analysis and go/no-go recommendations',
      'Market research and market opportunity assessments with segmentation, sizing and competitive landscape analysis',
      'Socioeconomic and community assessments with participatory methodologies and contextual insight',
      'Knowledge, Attitudes and Practices (KAP) studies with validated instruments and behavioural insights',
      'Value-for-money studies with economy, efficiency, effectiveness and equity dimensions',
    ],
  },
  {
    num: '05',
    title: 'Capacity Building & Technical Assistance',
    desc: 'We strengthen institutional and individual capability through interventions designed for sustainability, not short-term training events. Our approach builds on adult learning principles, institutional change methodologies, and embedded technical assistance that transfers knowledge while strengthening systems for lasting organisational impact.',
    tags: 'Training · Coaching · TA',
    card: 'Capability that lasts beyond the engagement.',
    items: [
      'Monitoring, Evaluation and Learning training from foundational to advanced practitioner levels',
      'Project and programme management training aligned to PMI and international standards',
      'Leadership and management development for senior executives and middle managers',
      'Coaching and professional mentoring for sustained capability transfer and performance improvement',
      'Training of trainers (ToT) for institutional sustainability and cascade capability',
    ],
  },
  {
    num: '06',
    title: 'Private-Sector & Business Advisory',
    desc: 'We work with private sector clients across the spectrum, from SMEs and social enterprises to corporates and financial institutions, to unlock growth, strengthen competitiveness, and build sustainable business models. Our advisory services combine commercial acumen with development expertise, understanding the unique challenges and opportunities of doing business in African and emerging markets.',
    tags: 'Business · Finance · Growth',
    card: 'Growth, competitiveness and sustainable business models.',
    items: [
      'Business plans and feasibility studies with financial modelling, market analysis and investor-ready documentation',
      'SME growth and business development strategies with scaling roadmaps and operational readiness',
      'Financial inclusion and access-to-finance assessments with product design and distribution channel analysis',
      'SACCO and microfinance institutional assessments with governance, risk management and digital transformation strategies',
      'Market entry and expansion strategies with due diligence, localisation and partnership development',
    ],
  },
]

export const sectors = [
  {
    num: '01',
    title: 'Health systems',
    desc: 'Health systems strengthening and performance-based contracting, including work under the USAID-funded Afya Jijini programme in Nairobi.',
    img: images.sectors.health.src,
  },
  {
    num: '02',
    title: 'Education and TVET',
    desc: 'Skills development and TVET systems strengthening, including MEL leadership for Global Affairs Canada and Mastercard Foundation programmes across 25+ institutions.',
    img: images.sectors.education.src,
  },
  {
    num: '03',
    title: 'Agriculture, fisheries and food systems',
    desc: 'Value chains, rural finance and food systems, including multi-country aquaculture and livelihoods programmes.',
    img: images.sectors.food.src,
  },
  {
    num: '04',
    title: 'Financial inclusion and enterprise',
    desc: 'Access to finance, SME growth and institutional strengthening for banks, SACCOs and microfinance providers.',
    img: images.sectors.finance.src,
  },
  {
    num: '05',
    title: 'Humanitarian and refugee programmes',
    desc: 'Emergency response and resilience programming, including MEARL for refugee operations in Kakuma and Dadaab.',
    img: images.sectors.humanitarian.src,
  },
  {
    num: '06',
    title: 'Gender, youth and inclusion',
    desc: 'Inclusive growth and economic inclusion for refugees, young people and marginalised groups, with disaggregated impact measurement.',
    img: images.sectors.inclusion.src,
  },
  {
    num: '07',
    title: 'Climate resilience and WASH',
    desc: 'Climate-resilient livelihoods and water, sanitation and hygiene programming, including WASH work under the USAID-funded APHIAplus Western Kenya programme.',
    img: images.sectors.climate.src,
  },
]

export const approach = [
  {
    num: '01',
    title: 'Evidence-driven decision-making',
    short: 'Evidence first',
    desc: 'Decisions grounded in rigorous data, validated research and methodological soundness, not assumptions or intuition. We bring analytical discipline to every engagement, ensuring that recommendations are supported by evidence that stands up to scrutiny.',
  },
  {
    num: '02',
    title: 'Strategic thinking with execution rigour',
    short: 'Strategy, executed',
    desc: 'Bridging the gap between strategic ambition and operational reality. We develop strategies that are analytically robust, contextually informed, and implementation-ready, with clear execution pathways, accountability structures and performance metrics.',
  },
  {
    num: '03',
    title: 'Collaborative partnership and embedded advisory',
    short: 'Embedded partnership',
    desc: 'Working alongside clients as partners, not distant consultants. We embed expertise where it is needed, transfer capability through hands-on collaboration, and build relationships based on trust, transparency and shared accountability for results.',
  },
  {
    num: '04',
    title: 'Results orientation and impact measurement',
    short: 'Measured results',
    desc: 'Focusing on outcomes that matter, not outputs that are easy to count. We design for impact from the outset, measure what matters with robust methodologies, and use performance data to drive continuous improvement and adaptive decision-making.',
  },
  {
    num: '05',
    title: 'Sustainability and institutional strengthening',
    short: 'What lasts',
    desc: 'Building solutions that endure beyond our engagement. We strengthen institutions, transfer capabilities, develop systems and design interventions that leave organisations stronger, more self-reliant and better equipped for the challenges ahead.',
  },
]

// Organisations our Founder has worked with, in the three groups agreed with the client.
export const organisations = {
  consultancy: [
    'TDB Group',
    'Cordaid Kenya',
    'Symbion',
    'Liberty Life Kenya',
    'GenAfrica',
  ],
  roles: [
    'Lattice Aqua Group',
    'Amahoro Coalition',
    'Colleges and Institutes Canada',
    'AMPATHPlus',
    'Norwegian Refugee Council',
    'Afya Jijini',
    'Vestergaard Kenya',
    'APHIAplus Western Kenya',
  ],
  funders: [
    'Mastercard Foundation',
    'USAID',
    'Global Affairs Canada',
    'UKAid (DFID)',
    'UNICEF',
    'NORAD',
    'Rockefeller Foundation',
    'Swiss Agency for Development and Cooperation (SDC)',
  ],
}

export const whyPartner = [
  'Our Founder brings 17+ years of hands-on experience leading complex multi-country programmes and strategic assignments across health, education, livelihoods, financial inclusion, and humanitarian sectors',
  'Experience managing portfolios exceeding USD 5 million across Kenya, Uganda, Tanzania, Zambia, DRC, Rwanda, and Ghana',
  'Deep expertise in longitudinal impact tracking, outcome harvesting, and OECD-DAC compliant evaluations with rigorous methodological standards',
  'End-to-end strategy development and implementation for private sector clients - from corporate strategy and organisational health assessments to business development and fundraising readiness',
  'Strong bid leadership and business development capability, having led winning proposals for clients including TDB Group and Cordaid Kenya',
  'Cooling and cold chain: our Founder led a technical proposal for a market analysis and TVET training needs assessment in Kenya\u2019s cooling and cold-chain sector',
  'Institutional strengthening experience building MEARL systems, performance frameworks, and data quality assurance processes for over 50 CBOs, SMEs, and cooperatives',
  'Experience working with major donors including Mastercard Foundation, USAID, NORAD, Rockefeller Foundation, Global Affairs Canada, DFID, and UNICEF',
]

export const impactCells = [
  {
    ic: 'Multisectoral',
    title: 'Cross-sector expertise',
    desc: 'One partner for complex assignments that span multiple sectors and disciplines, with 17+ years of specialist experience.',
  },
  {
    ic: 'Evidence',
    title: 'Decisions that hold up',
    desc: 'Research and analysis grounded in reliable data and methodological rigour, not assumption.',
  },
  {
    ic: 'Results',
    title: 'Measurable outcomes',
    desc: 'Strategy connected to implementation, performance and impact, with accountability for sustainable results.',
  },
]

export const projects = [
  {
    id: 'easetrade',
    num: '01',
    title: 'EASETRADE Longitudinal Impact Tracking',
    client: 'TDB Group',
    location: 'Kenya (part of a multi-country programme)',
    year: '2026 – Present',
    sector: 'Financial Inclusion',
    category: 'merl',
    role: 'Team Leader and proposal lead, 2026 to present. Contract held by a partner firm.',
    metric: 'First wave Q4 2026',
    cardQuestion: 'How does access to credit change work and incomes for youth and women borrowers?',
    cardResult: 'First wave of longitudinal data collected and reported, Q4 2026.',
    featured: true,
    desc: 'Team Leader for the EASETRADE Longitudinal Impact Tracking (LIT) assignment, which follows small business borrowers over time to measure how access to credit changes work and incomes, with a focus on youth and women. Designed the methodology, inception report and data collection tools, and presented the approach to the client, fintech and lending partners.',
    outcomes: 'Led the first wave of data collection and reporting (Q4 2026), combining phone interviews and field visits with outcome harvesting, and applying Shared Measures 2.0 definitions for Young People in Work and Dignified and Fulfilling Work. Set up quality, consent and data protection procedures.',
    img: images.sectors.finance.src,
    tags: ['Impact Tracking', 'Financial Inclusion', 'Youth & Women', 'Longitudinal Study'],
  },
  {
    id: 'rk-finfa',
    num: '02',
    title: 'RK-FINFA & GFYE Implementation Review',
    client: 'Cordaid Kenya',
    location: 'Western Kenya: six counties',
    year: '2026',
    sector: 'Rural Finance & Youth Employment',
    category: 'merl',
    role: 'Team Leader and proposal lead, 2026. Contract held by a partner firm.',
    metric: '6 counties',
    cardQuestion: 'How effective are Cordaid\'s rural finance and youth programmes in Western Kenya?',
    cardResult: 'Findings, a validation workshop and a final report with recommendations.',
    featured: true,
    desc: 'Led the inception report, interview tools and a desk review covering six counties (Busia, Kakamega, Kisii, Nandi, Siaya and Trans Nzoia), with fieldwork in two sample counties, Kakamega and Siaya. Personally led the Kakamega interviews with farmers, lenders and other market actors.',
    outcomes: 'Delivered findings, a validation workshop and a final report with recommendations.',
    img: images.sectors.food.src,
    tags: ['Programme Review', 'Rural Finance', 'Youth Employment', 'MEARL'],
  },
  {
    id: 'symbion',
    num: '03',
    title: 'Symbion Corporate Strategy Development',
    client: 'Symbion',
    location: 'Kenya & Uganda',
    year: '2026',
    sector: 'Private Sector Advisory',
    category: 'strategy',
    role: 'Strategy consultant, 2026. Contract held by a partner firm.',
    metric: 'Kenya & Uganda',
    desc: 'Supported the development of the firm\'s strategy, from evidence gathering to implementation planning. Analysed the staff organizational health survey and director interviews, presented the strategic levers at a full-day director strategy workshop, and prepared implementation and staff townhall materials.',
    outcomes: 'Delivered comprehensive strategic planning support with evidence-based recommendations. Strengthened organisational alignment and prepared actionable implementation roadmap for the architecture and engineering firm operating across Kenya and Uganda.',
    img: u('photo-1454165804606-c3d57bc86b40', 1000),
    tags: ['Corporate Strategy', 'Organisational Health', 'Private Sector', 'Implementation Planning'],
  },
  {
    id: 'laq-aquaculture',
    num: '04',
    title: 'Multi-Country Aquaculture & Livelihoods Programme',
    client: 'Lattice Aqua Group',
    location: 'Kenya, Uganda, Tanzania, Zambia, DRC',
    year: '2025 – 2026',
    sector: 'Aquaculture & Food Systems',
    category: 'programme',
    role: 'Founder\u2019s previous role: Head of Programs, Lattice Aqua Group, 2025\u20132026.',
    metric: 'USD 5M+',
    desc: 'Head of Programs for a multi-country portfolio of donor-funded programmes exceeding USD 5 million, delivering integrated livelihoods, aquaculture, food systems, youth employment, climate resilience and economic inclusion initiatives across Eastern and Southern Africa.',
    outcomes: 'Successfully coordinated an independent end-term evaluation aligned to OECD-DAC evaluation standards. Strengthened MEARL systems supporting over 50 Community-Based Organizations (CBOs), cooperatives and SMEs. Secured €230,000 over five years in philanthropic funding for vulnerable Batwa communities in Uganda.',
    img: u('photo-1542601906990-b4d3fb778b09', 1000),
    tags: ['Programme Management', 'Aquaculture', 'Multi-Country', 'Climate Resilience'],
  },
  {
    id: 'amahoro',
    num: '05',
    title: 'Amahoro Coalition Regional MEARL',
    client: 'Amahoro Coalition',
    location: 'Kenya, Uganda, Rwanda, Ghana',
    year: '2023 – 2024',
    sector: 'Economic Inclusion & Refugees',
    category: 'merl',
    role: 'Founder\u2019s previous role: Regional MEARL Lead, 2023\u20132024. Funded by Mastercard Foundation.',
    metric: '4 countries',
    cardQuestion: 'How do we measure economic inclusion for refugees and host communities at regional scale?',
    cardResult: 'Regional MEARL systems and a validated theory of change across four countries.',
    featured: true,
    desc: 'Provided strategic leadership for the design, implementation, and institutionalization of the regional Monitoring, Evaluation, Accountability, Research and Learning (MEARL) function for the Mastercard Foundation-funded Amahoro Coalition programme, supporting economic inclusion, entrepreneurship, and livelihoods for refugees, forcibly displaced persons and host communities. At design stage, set up the monitoring framework and contributed to the design and implementation framework of a programme funded by the Swiss Agency for Development and Cooperation (SDC), in partnership with the Draper Richards Kaplan (DRK) Foundation, designed to help refugee fellows move from fellowship training to scaling their businesses.',
    outcomes: 'Facilitated the development and refinement of the programme\'s Theory of Change, Results Framework, Performance Measurement Framework, and Logical Framework. Designed integrated monitoring, accountability, research, evaluation, and learning systems aligned with Mastercard Foundation\'s Outcomes Measurement Framework.',
    img: images.sectors.inclusion.src,
    tags: ['MEARL', 'Refugee Programming', 'Economic Inclusion', 'Theory of Change'],
  },
  {
    id: 'kefep',
    num: '06',
    title: 'Kenya TVET Enhancement Programme',
    client: 'Colleges and Institutes Canada',
    location: 'Kenya (National)',
    year: '2020 – 2023',
    sector: 'Education & TVET',
    category: 'merl',
    role: 'Founder\u2019s previous role: Regional MEL Officer, Colleges and Institutes Canada, 2020\u20132023. Funded by Global Affairs Canada and Mastercard Foundation.',
    metric: '25+ institutions',
    desc: 'As Regional MEL Officer, strengthened MEL capacity in 25+ public TVET institutions and helped develop the programme\'s theory of change across two flagship national education and workforce development programmes funded by Global Affairs Canada and the Mastercard Foundation, supporting Kenya\'s TVET transformation agenda.',
    outcomes: 'Designed and facilitated institutional capacity strengthening programmes for principals, senior management teams, trainers, and M&E focal persons across 25+ public TVET institutions. Coordinated technical collaboration between Kenyan and Canadian institutions, facilitating knowledge exchange and adoption of international best practices.',
    img: images.sectors.education.src,
    tags: ['TVET', 'Education Systems', 'Capacity Building', 'Workforce Development'],
  },
  {
    id: 'ampath',
    num: '07',
    title: 'AMPATHPlus Health Systems Strengthening',
    client: 'AMPATHPlus',
    location: 'Western Kenya',
    year: '2018 – 2020',
    sector: 'Health Systems',
    category: 'programme',
    role: 'Founder\u2019s previous role: Regional Senior MEARL Manager, 2018\u20132020. Funded by USAID.',
    metric: '5 counties',
    desc: 'Provided strategic leadership for the Monitoring, Evaluation, Accountability, Research and Learning (MEARL) function for a USAID-funded health systems strengthening programme operating across five counties in Western Kenya. Led a regional team of more than 50 Monitoring and Evaluation Officers.',
    outcomes: 'Served on the Regional Senior Leadership Team responsible for establishing AMPATHPlus operations in Western Kenya. Strengthened the monitoring and reporting capacity of County Health Management Teams, health facility managers, and frontline health workers through mentoring, coaching, and technical assistance.',
    img: images.sectors.health.src,
    tags: ['Health Systems', 'USAID', 'Capacity Building', 'Team Leadership'],
  },
  {
    id: 'spark',
    num: '08',
    title: 'SPARK Consortium Refugee Programme',
    client: 'Norwegian Refugee Council',
    location: 'Kakuma & Dadaab Refugee Complex',
    year: '2017 – 2018',
    sector: 'Humanitarian & Livelihoods',
    category: 'humanitarian',
    role: 'Founder\u2019s previous role: MEARL Coordinator, Norwegian Refugee Council, 2017\u20132018. Funded by UKAid.',
    metric: 'Kakuma & Dadaab',
    desc: 'As MEARL Coordinator, set up and ran monitoring systems for the SPARK Consortium, a multi-agency programme led by Norwegian Refugee Council to improve livelihoods, education, economic opportunities, and resilience among refugees and host communities in Kakuma and Dadaab.',
    outcomes: 'Designed and rolled out standardized digital data collection systems, mobile reporting tools, performance dashboards, and real-time monitoring platforms. Improved reporting timeliness, data quality, and indicator tracking. Established systematic knowledge management processes to capture best practices and innovations.',
    img: images.sectors.humanitarian.src,
    tags: ['Refugee Programming', 'Consortium Management', 'Digital Systems', 'MEARL'],
  },
]

// Ids of the three projects featured on the landing page - Jackline to confirm.
export const featuredProjectIds = ['easetrade', 'rk-finfa', 'amahoro']

// Simplified Africa map markers (positions are % of the map viewBox).
// Tanzania (tz) centroid includes the mainland; Zanzibar gets its own marker.
export const mapMarkers = [
  {
    id: 'ke',
    name: 'Kenya',
    x: 75.4,
    y: 56.4,
    projects: [
      'EASETRADE Longitudinal Impact Tracking (TDB Group)',
      'RK-FINFA & GFYE Implementation Review (Cordaid Kenya)',
      'Symbion Corporate Strategy',
      'AMPATHPlus Health Systems Strengthening',
      'Kenya TVET Enhancement Programme',
      'SPARK Consortium Refugee Programme',
    ],
  },
  {
    id: 'ug',
    name: 'Uganda',
    x: 69.0,
    y: 55.8,
    projects: ['Amahoro Coalition Regional MEARL', 'Lattice Aqua multi-country programme'],
  },
  {
    id: 'tz',
    name: 'Tanzania',
    x: 72.2,
    y: 66.8,
    projects: ['Lattice Aqua multi-country programme'],
  },
  {
    id: 'zn',
    name: 'Zanzibar (Tanzania)',
    x: 76.4,
    y: 63.6,
    projects: ['Lattice Aqua multi-country programme'],
  },
  {
    id: 'zm',
    name: 'Zambia',
    x: 64.4,
    y: 77.0,
    projects: ['Lattice Aqua multi-country programme'],
  },
  {
    id: 'cd',
    name: 'DRC',
    x: 58.5,
    y: 63.8,
    projects: ['Lattice Aqua multi-country programme'],
  },
  {
    id: 'rw',
    name: 'Rwanda',
    x: 66.1,
    y: 60.9,
    projects: ['Amahoro Coalition Regional MEARL'],
  },
  {
    id: 'gh',
    name: 'Ghana',
    x: 29.7,
    y: 46.2,
    projects: ['Amahoro Coalition Regional MEARL'],
  },
]
