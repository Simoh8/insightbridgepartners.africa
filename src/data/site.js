// Central site data - update contact details & images here.
const u = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

const fl = (id) => `https://live.staticflickr.com/${id}_b.jpg`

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
  tagline: '17+ years of specialist expertise. Evidence-led strategy. Measurable impact.',
  slogan: 'Turning Evidence into Strategy. Strategy into Results.',
  descriptor: 'Multisectoral management & development consultancy with 17+ years of specialist experience',
  email: 'insightbp26@gmail.com',
  phoneDisplay: '+254 740 742 484',
  phoneTel: '+254740742484',
  whatsapp: '254740742484', // international format, digits only
  location: 'Nairobi, Kenya',
  website: 'www.insightbridgepartners.com',
  focus: 'Kenya · East Africa · Africa · International markets',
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
    src: 'https://upload.wikimedia.org/wikipedia/commons/c/c6/Nairobi_City_centre_including_Basilica.jpg',
    srcset: srcset('https://upload.wikimedia.org/wikipedia/commons/c/c6/Nairobi_City_centre_including_Basilica.jpg'),
    priority: true,
  },
  who: {
    src: 'https://live.staticflickr.com/1685/25805251612_b670741492_b.jpg',
    srcset: srcset('https://live.staticflickr.com/1685/25805251612_b670741492_b.jpg'),
  },
  aboutTeam: {
    src: 'https://live.staticflickr.com/5225/5699832418_365b81c739_b.jpg',
    srcset: srcset('https://live.staticflickr.com/5225/5699832418_365b81c739_b.jpg'),
  },
  aboutCity: {
    src: 'https://live.staticflickr.com/7793/16975699573_5be5dd27db_b.jpg',
    srcset: srcset('https://live.staticflickr.com/7793/16975699573_5be5dd27db_b.jpg'),
  },
  aboutField: {
    src: 'https://live.staticflickr.com/1298/549127756_63544d3015_b.jpg',
    srcset: srcset('https://live.staticflickr.com/1298/549127756_63544d3015_b.jpg'),
  },
  strategy: {
    src: 'https://live.staticflickr.com/1877/30385097358_6728a49544_b.jpg',
    srcset: srcset('https://live.staticflickr.com/1877/30385097358_6728a49544_b.jpg'),
  },
  capacity: {
    src: 'https://live.staticflickr.com/6119/6331389964_3ea3a2fb6e_b.jpg',
    srcset: srcset('https://live.staticflickr.com/6119/6331389964_3ea3a2fb6e_b.jpg'),
  },
  cta: {
    src: 'https://live.staticflickr.com/6029/5921311744_1bd6ec6615_b.jpg',
    srcset: srcset('https://live.staticflickr.com/6029/5921311744_1bd6ec6615_b.jpg'),
  },
  contact: {
    src: 'https://live.staticflickr.com/7236/7321354146_24968d10da_b.jpg',
    srcset: srcset('https://live.staticflickr.com/7236/7321354146_24968d10da_b.jpg'),
  },
  sectors: {
    agriculture: {
      src: 'https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/f3014b7b2cb6.jpg',
      srcset: srcset('https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/f3014b7b2cb6.jpg'),
    },
    aquaculture: {
      src: 'https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/f68c6f8052ad.jpg',
      srcset: srcset('https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/f68c6f8052ad.jpg'),
    },
    finance: {
      src: 'https://live.staticflickr.com/7793/16975699573_5be5dd27db_b.jpg',
      srcset: srcset('https://live.staticflickr.com/7793/16975699573_5be5dd27db_b.jpg'),
    },
    education: {
      src: 'https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/68dbfb210ec1.jpg',
      srcset: srcset('https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/68dbfb210ec1.jpg'),
    },
    health: {
      src: 'https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/f97c0d8fe2c8.jpg',
      srcset: srcset('https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/f97c0d8fe2c8.jpg'),
    },
    climate: {
      src: 'https://live.staticflickr.com/1877/30385097358_6728a49544_b.jpg',
      srcset: srcset('https://live.staticflickr.com/1877/30385097358_6728a49544_b.jpg'),
    },
    inclusion: {
      src: 'https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/1c26a1330927.jpg',
      srcset: srcset('https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/1c26a1330927.jpg'),
    },
    humanitarian: {
      src: 'https://live.staticflickr.com/6119/6331389964_3ea3a2fb6e_b.jpg',
      srcset: srcset('https://live.staticflickr.com/6119/6331389964_3ea3a2fb6e_b.jpg'),
    },
    water: {
      src: 'https://live.staticflickr.com/6029/5921311744_1bd6ec6615_b.jpg',
      srcset: srcset('https://live.staticflickr.com/6029/5921311744_1bd6ec6615_b.jpg'),
    },
    trade: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Market%2C_People%2C_Aswan%2C_Egypt.jpg/1920px-Market%2C_People%2C_Aswan%2C_Egypt.jpg',
      srcset: srcset('https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Market%2C_People%2C_Aswan%2C_Egypt.jpg/1920px-Market%2C_People%2C_Aswan%2C_Egypt.jpg'),
    },
    technology: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/c/c6/Nairobi_City_centre_including_Basilica.jpg',
      srcset: srcset('https://upload.wikimedia.org/wikipedia/commons/c/c6/Nairobi_City_centre_including_Basilica.jpg'),
    },
    tourism: {
      src: 'https://live.staticflickr.com/7236/7321354146_24968d10da_b.jpg',
      srcset: srcset('https://live.staticflickr.com/7236/7321354146_24968d10da_b.jpg'),
    },
    government: {
      src: 'https://live.staticflickr.com/1298/549127756_63544d3015_b.jpg',
      srcset: srcset('https://live.staticflickr.com/1298/549127756_63544d3015_b.jpg'),
    },
    development: {
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Sand_dunes_in_the_Sahara_Desert_on_the_border_of_Algeria_and_Morocco.tif/lossy-page1-1920px-Sand_dunes_in_the_Sahara_Desert_on_the_border_of_Algeria_and_Morocco.tif.jpg',
      srcset: srcset('https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Sand_dunes_in_the_Sahara_Desert_on_the_border_of_Algeria_and_Morocco.tif/lossy-page1-1920px-Sand_dunes_in_the_Sahara_Desert_on_the_border_of_Algeria_and_Morocco.tif.jpg'),
    },
  },
  team: [
    {
      name: 'Dr. Amina Okafor',
      role: 'Managing Director',
      img: {
        src: u('photo-1573496359142-b8d87734a5a2', 800),
        srcset: srcset(u('photo-1573496359142-b8d87734a5a2', 800)),
      },
    },
    {
      name: 'James Mwangi',
      role: 'Head of Programmes',
      img: {
        src: u('photo-1507003211169-0a1dd7228f2d', 800),
        srcset: srcset(u('photo-1507003211169-0a1dd7228f2d', 800)),
      },
    },
    {
      name: 'Naledi Dlamini',
      role: 'Strategy Lead',
      img: {
        src: u('photo-1573497019940-1c28c88b4f3e', 800),
        srcset: srcset(u('photo-1573497019940-1c28c88b4f3e', 800)),
      },
    },
    {
      name: 'Fatou Ndiaye',
      role: 'Senior Evaluation Specialist',
      img: {
        src: u('photo-1531123897727-8f129e1688ce', 800),
        srcset: srcset(u('photo-1531123897727-8f129e1688ce', 800)),
      },
    },
    {
      name: 'Kofi Mensah',
      role: 'Research & Learning Manager',
      img: {
        src: u('photo-1500648767791-00dcc994a43e', 800),
        srcset: srcset(u('photo-1500648767791-00dcc994a43e', 800)),
      },
    },
    {
      name: 'Zanele Khumalo',
      role: 'Capacity & Training Lead',
      img: {
        src: u('photo-1531746020798-e6953c6e8e04', 800),
        srcset: srcset(u('photo-1531746020798-e6953c6e8e04', 800)),
      },
    },
    {
      name: 'Chidi Eze',
      role: 'Strategy Director',
      img: {
        src: u('photo-1560250097-0b93528c311a', 800),
        srcset: srcset(u('photo-1560250097-0b93528c311a', 800)),
      },
    },
    {
      name: 'Wanjiru Kamau',
      role: 'Impact Measurement Lead',
      img: {
        src: u('photo-1589156280159-27698a70f29e', 800),
        srcset: srcset(u('photo-1589156280159-27698a70f29e', 800)),
      },
    },
  ],
}

export const stats = [
  { num: '06', label: 'Core service areas' },
  { num: '14', label: 'Sectors served' },
  { num: '17+', label: 'Years of specialist experience' },
  { num: '9+', label: 'Countries across East & Southern Africa' },
]

export const about = {
  intro:
    'Insight Bridge Partners Ltd (IBP) is a multisectoral management and development consultancy founded on 17+ years of specialist experience across programme management, MERL, strategy, research and private sector advisory. Our principals bring hands-on expertise working with governments, development partners, international agencies and private sector enterprises across African and international markets, having managed multi-country portfolios exceeding USD 5 million and led complex evaluations and strategy assignments for organisations including Mastercard Foundation, USAID, NORAD, Rockefeller Foundation, TDB Group, and various private sector clients.',
  partners:
    'We partner with governments and public sector institutions, development organisations and international agencies, NGOs and civil society, foundations and philanthropic organisations, financial institutions and banks, as well as private sector enterprises ranging from SMEs to corporates. Our work spans end-to-end strategy development and implementation for private sector clients, through to large-scale public sector programmes and multi-country development initiatives.',
  approach:
    'Our approach is grounded in 17+ years of practitioner experience navigating the complexity of African and emerging markets. We combine methodological rigour with contextual intelligence, analytical depth with implementation pragmatism, and strategic insight with hands-on delivery support. We do not just advise, we embed, transfer capability, and stay accountable for results. Our multidisciplinary model allows us to assemble the right expertise for each mandate while maintaining the integration and accountability of a single, trusted partner.',
  focus: 'Our geographical focus: Kenya, East Africa, Africa and international markets, with deep contextual understanding of the institutional, political and economic dynamics that shape successful implementation. We have implemented programmes across Kenya, Uganda, Tanzania, Zambia, DRC, Rwanda, Ghana, and other African countries.',
}

export const services = [
  {
    num: '01',
    title: 'Programme Management & Implementation',
    desc: 'We provide end-to-end programme management expertise, translating strategic intent into delivery excellence. Our practitioners bring 17+ years of experience managing complex, multi-stakeholder programmes across geographies and sectors, ensuring robust governance, risk management, and results-based accountability from design through close-out.',
    tags: 'PMO · Delivery · Recovery',
    items: [
      'Programme and project design with robust risk and stakeholder frameworks',
      'Programme management and implementation support with results-based oversight',
      'Project start-up and close-out with knowledge transfer and sustainability planning',
      'Programme delivery oversight and performance improvement through adaptive management',
      'Project Management Office (PMO) establishment and institutional strengthening',
      'Programme recovery and turnaround strategies for underperforming initiatives',
      'Implementation monitoring with real-time performance dashboards and early warning systems',
      'Programme coordination and outsourced project management for consortium delivery',
      'Resource planning and implementation oversight with value-for-money optimisation',
      'Contract management and vendor performance oversight',
      'Quality assurance frameworks and compliance monitoring',
      'Change management and organisational alignment for programme success',
    ],
  },
  {
    num: '02',
    title: 'MERL - Monitoring, Evaluation, Research, Accountability & Learning',
    desc: 'We design and institutionalise evidence systems that stand up to the most rigorous scrutiny. Our MERL practice combines methodological depth with practical implementation experience, ensuring that measurement, evaluation and learning are not compliance exercises but strategic tools for continuous improvement and adaptive decision-making.',
    tags: 'MEL · Evaluations · Data',
    items: [
      'Baseline, midline and endline studies with robust sampling and causal inference methods',
      'Programme and project evaluations utilising mixed-methods and theory-driven approaches',
      'Impact assessments and outcome evaluations with counterfactual design where appropriate',
      'MEL framework and system development aligned to international standards (OECD-DAC, UN)',
      'Results frameworks, logical frameworks and Theories of Change with pathway validation',
      'Performance monitoring and indicator development with SMART criteria and data quality protocols',
      'Data quality assessments (DQA) and system strengthening for credible evidence',
      'Beneficiary and stakeholder assessments with participatory and gender-responsive methodologies',
      'Tracer studies and employment outcome assessments for long-term impact measurement',
      'Digital data collection and management systems with mobile-first, offline-capable solutions',
      'Data analysis, visualisation and Power BI dashboards for decision-maker-friendly insights',
      'Donor reporting and results measurement with alignment to funder requirements and standards',
      'Learning reviews and knowledge management with institutional memory and adaptive capacity',
      'Accountability and feedback mechanisms including beneficiary complaints and response systems',
      'Meta-evaluations and synthesis studies for cross-programme learning and sector insight',
    ],
  },
  {
    num: '03',
    title: 'Strategy & Organisational Development',
    desc: 'We partner with public and private sector organisations to develop and execute strategy that translates ambition into measurable impact. From institutional diagnostics and corporate strategy to end-to-end private sector transformation, our work is grounded in deep sector expertise, analytical rigour, and practical implementation experience spanning 17+ years across African and international markets.',
    tags: 'Strategy · OD · Governance',
    items: [
      'Corporate and institutional strategic planning (3–5 years) with scenario modelling and risk analysis',
      'Business strategy development and reviews for growth, turnaround, and market positioning',
      'Strategic plan implementation and performance reviews with execution scorecards and governance',
      'Institutional and organisational capacity assessments using maturity frameworks and benchmarking',
      'Organisational restructuring and development with change management and stakeholder alignment',
      'Business process reviews and operational efficiency with lean and continuous improvement methodologies',
      'Performance management systems and balanced scorecards linked to strategic objectives',
      'Governance frameworks and operational policies with international best practice alignment',
      'Board effectiveness and governance reviews with capability assessments and succession planning',
      'Organisational change management with communication, capacity building and adoption strategies',
      'Business growth and market-entry strategies with competitive analysis and entry mode selection',
      'Strategy execution and performance improvement through cascading objectives and accountability frameworks',
      'Private sector end-to-end strategy: from market assessment and business modelling through implementation support and performance measurement',
      'Corporate transformation programmes for growth, diversification, and operational excellence',
      'Strategic foresight and scenario planning for navigating uncertainty and market disruption',
    ],
  },
  {
    num: '04',
    title: 'Research, Studies & Assessments',
    desc: 'We generate evidence that informs policy, investment and operational decisions. Our research practice combines methodological sophistication with contextual understanding, delivering studies and assessments that meet the highest standards of rigour while remaining actionable for decision-makers across government, development and private sector contexts.',
    tags: 'Research · Studies · Insights',
    items: [
      'Feasibility studies and assessments with financial modelling, risk analysis and go/no-go recommendations',
      'Market research and market opportunity assessments with segmentation, sizing and competitive landscape analysis',
      'Socioeconomic and community assessments with participatory methodologies and contextual insight',
      'Needs assessments and situation analyses for programme design and resource allocation decisions',
      'Knowledge, Attitudes and Practices (KAP) studies with validated instruments and behavioural insights',
      'Gender, youth and inclusion assessments with intersectional analysis and equity-focused recommendations',
      'Customer satisfaction and experience assessments with journey mapping and service design insights',
      'Institutional and organisational assessments using maturity models and benchmarking against standards',
      'Policy and regulatory research with gap analysis, stakeholder mapping and reform recommendations',
      'Value-chain and market systems assessments with constraint analysis and leverage point identification',
      'Value-for-money studies with economy, efficiency, effectiveness and equity dimensions',
      'Quantitative and qualitative research with robust sampling, ethical protocols and triangulation',
      'Stakeholder mapping and analysis with power dynamics, influence and engagement strategy development',
      'Policy and programme impact studies with contribution analysis and evidence synthesis',
      'Rapid assessments and diagnostic studies for time-sensitive decision contexts',
    ],
  },
  {
    num: '05',
    title: 'Capacity Building & Technical Assistance',
    desc: 'We strengthen institutional and individual capability through interventions designed for sustainability, not short-term training events. Our approach builds on adult learning principles, institutional change methodologies, and embedded technical assistance that transfers knowledge while strengthening systems for lasting organisational impact.',
    tags: 'Training · Coaching · TA',
    items: [
      'Monitoring, Evaluation and Learning training from foundational to advanced practitioner levels',
      'Project and programme management training aligned to PMI and international standards',
      'Results-Based Management (RBM) with planning, monitoring and reporting capabilities',
      'Strategic planning and execution with cascade frameworks and implementation disciplines',
      'Leadership and management development for senior executives and middle managers',
      'Data management, analysis and visualisation with statistical software and dashboard tools',
      'Institutional strengthening with system development, process improvement and change facilitation',
      'Training needs assessments with gap analysis and curriculum design aligned to organisational priorities',
      'Development of training manuals and learning materials with adult learning principles and contextual adaptation',
      'Coaching and professional mentoring for sustained capability transfer and performance improvement',
      'Technical assistance and embedded advisory support for hands-on capacity during critical implementation phases',
      'Facilitation of stakeholder workshops and learning forums with participatory methods and consensus building',
      'Training of trainers (ToT) for institutional sustainability and cascade capability',
      'Communities of practice and knowledge networks for peer learning and continuous improvement',
      'e-learning and digital capacity building solutions for scale and accessibility',
    ],
  },
  {
    num: '06',
    title: 'Private-Sector & Business Advisory',
    desc: 'We work with private sector clients across the spectrum, from SMEs and social enterprises to corporates and financial institutions, to unlock growth, strengthen competitiveness, and build sustainable business models. Our advisory services combine commercial acumen with development expertise, understanding the unique challenges and opportunities of doing business in African and emerging markets.',
    tags: 'Business · Finance · Growth',
    items: [
      'Business plans and feasibility studies with financial modelling, market analysis and investor-ready documentation',
      'SME growth and business development strategies with scaling roadmaps and operational readiness',
      'Financial inclusion and access-to-finance assessments with product design and distribution channel analysis',
      'SACCO and microfinance institutional assessments with governance, risk management and digital transformation strategies',
      'Market access and value-chain development with buyer linkage, compliance support and export readiness',
      'Product and service optimisation with customer insights, pricing strategy and value proposition refinement',
      'Customer experience and satisfaction assessments with journey mapping and service improvement roadmaps',
      'Partnership development and investment strategies with due diligence, structuring and negotiation support',
      'Business performance and operational reviews with diagnostic assessment and turnaround planning',
      'ESG and sustainability strategies with framework alignment, reporting and stakeholder engagement',
      'Market entry and expansion strategies with due diligence, localisation and partnership development',
      'Business model reviews and organisational performance improvement with revenue optimisation and cost structure analysis',
      'Digital transformation and technology adoption strategies for operational efficiency and customer experience',
      'Family business advisory with succession planning, governance professionalisation and next-generation development',
      'Impact investment readiness and blended finance structuring for social enterprises and mission-driven businesses',
    ],
  },
]

export const sectors = [
  { num: '01', title: 'Agriculture & Food Systems', desc: 'Strengthening agricultural value chains, improving smallholder productivity, and enhancing food security through market systems development, climate-smart agriculture, and inclusive value chain integration across African markets. Experience includes rural finance programmes, farmer engagement assessments, and livelihood strengthening initiatives.', img: images.sectors.agriculture.src },
  { num: '02', title: 'Aquaculture & Fisheries', desc: 'Sustainable fisheries management, aquaculture development, and value chain optimisation for food systems resilience, livelihood enhancement and blue economy growth in inland and marine contexts. Direct experience managing multi-country aquaculture and fisheries programmes across Kenya, Uganda, Tanzania, Zambia, and DRC.', img: images.sectors.aquaculture.src },
  { num: '03', title: 'Financial Services, Banking & Insurance', desc: 'Financial inclusion, digital finance innovation, risk management, and institutional strengthening across banking, insurance and microfinance sectors, serving underbanked populations and driving financial sector deepening in emerging markets. Experience includes longitudinal impact tracking for small business borrowers, rural finance programme reviews, and corporate strategy for insurance and asset management firms.', img: images.sectors.finance.src },
  { num: '04', title: 'Education & TVET', desc: 'Skills development, curriculum reform, technical vocational education and training systems strengthening, and education-to-employment transition support to build human capital for inclusive economic growth and labour market relevance. Led MEL for Global Affairs Canada and Mastercard Foundation TVET programmes across 25+ institutions.', img: images.sectors.education.src },
  { num: '05', title: 'Health & Health Systems', desc: 'Health systems strengthening, policy development, primary healthcare optimisation, and access to quality care through integrated service delivery, health financing reforms, and capacity building for resilient health systems. Extensive experience with USAID-funded health programmes, HIV/AIDS interventions, MNCH, and performance-based contracting across multiple counties.', img: images.sectors.health.src },
  { num: '06', title: 'Climate Change & Environmental Sustainability', desc: 'Climate adaptation and mitigation strategies, sustainable natural resource management, environmental governance, and resilience building across sectors, supporting countries and communities to navigate climate risks and transition to low-carbon, climate-resilient development pathways. Experience includes mangrove restoration, climate resilience programming, and environmental WASH initiatives.', img: images.sectors.climate.src },
  { num: '07', title: 'Gender, Youth & Social Inclusion', desc: 'Promoting inclusive growth through gender equity, youth empowerment, and social inclusion initiatives, addressing structural barriers, strengthening inclusive policies, and ensuring that development benefits reach marginalised and vulnerable groups. Applied Shared Measures 2.0 frameworks for youth employment outcomes and disaggregated impact measurement by gender, age, disability, and displacement status.', img: images.sectors.inclusion.src },
  { num: '08', title: 'Humanitarian Assistance & Resilience', desc: 'Emergency response coordination, humanitarian programming, and building resilient communities in crisis contexts through disaster risk reduction, shock-responsive social protection, and the humanitarian-development-peace nexus approach. Led MEARL for DFID/UKAid and UNICEF programmes in Kakuma and Dadaab refugee operations, supporting refugees and host communities.', img: images.sectors.humanitarian.src },
  { num: '09', title: 'Water, Sanitation & Infrastructure', desc: 'WASH programming, water resource management, sanitation infrastructure development, and sustainable service delivery models for universal access, strengthening systems, governance and financing for resilient water and sanitation services. Led regional WASH programme expansion reaching 4 million beneficiaries across eight counties with 4,000+ community personnel.', img: images.sectors.water.src },
  { num: '10', title: 'Manufacturing, Trade & Enterprise Development', desc: 'Industrial growth, trade facilitation, SME development, and enterprise competitiveness strengthening for economic transformation, supporting value addition, export development, regional integration and private sector-led growth. Experience includes longitudinal impact tracking for small business borrowers, SME growth advisory, and trade-related market analysis.', img: images.sectors.trade.src },
  { num: '11', title: 'Technology & Digital Transformation', desc: 'Digital solutions, ICT for development, and technology adoption across sectors, supporting digital transformation, innovation ecosystems, data-driven decision-making, and technology-enabled service delivery for inclusive growth and efficiency gains. Led organisational migration to digital MEARL systems including KoboToolbox, SurveyCTO, NVivo, and dashboard development.', img: images.sectors.technology.src },
  { num: '12', title: 'Tourism & Hospitality', desc: 'Sustainable tourism development, destination management, and hospitality sector capacity building, supporting product development, market positioning, investment promotion, and community-based tourism for inclusive economic benefits and cultural preservation.', img: images.sectors.tourism.src },
  { num: '13', title: 'Government & Public Sector', desc: 'Public sector reform, governance strengthening, policy implementation support, and institutional capacity building, helping governments improve service delivery, enhance accountability, and implement reforms for effective governance and citizen-centred public administration. Worked closely with County Health Management Teams, State Department for TVET, and national government ministries across multiple sectors.', img: images.sectors.government.src },
  { num: '14', title: 'International Development & Philanthropy', desc: 'Development partnership coordination, impact-driven philanthropic advisory, and results-based management for foundations and development partners, supporting strategic giving, impact measurement, and learning for effective development finance and philanthropic investment. Mobilised €300,000 in philanthropic funding for marginalised Batwa communities and provided voluntary fundraising support for youth organisations.', img: images.sectors.development.src },
]

export const approach = [
  {
    num: '01',
    title: 'Evidence-driven decision-making',
    desc: 'Decisions grounded in rigorous data, validated research and methodological soundness, not assumptions or intuition. We bring analytical discipline to every engagement, ensuring that recommendations are supported by evidence that stands up to scrutiny.',
  },
  {
    num: '02',
    title: 'Strategic thinking with execution rigour',
    desc: 'Bridging the gap between strategic ambition and operational reality. We develop strategies that are analytically robust, contextually informed, and implementation-ready, with clear execution pathways, accountability structures and performance metrics.',
  },
  {
    num: '03',
    title: 'Collaborative partnership and embedded advisory',
    desc: 'Working alongside clients as partners, not distant consultants. We embed expertise where it is needed, transfer capability through hands-on collaboration, and build relationships based on trust, transparency and shared accountability for results.',
  },
  {
    num: '04',
    title: 'Results orientation and impact measurement',
    desc: 'Focusing on outcomes that matter, not outputs that are easy to count. We design for impact from the outset, measure what matters with robust methodologies, and use performance data to drive continuous improvement and adaptive decision-making.',
  },
  {
    num: '05',
    title: 'Sustainability and institutional strengthening',
    desc: 'Building solutions that endure beyond our engagement. We strengthen institutions, transfer capabilities, develop systems and design interventions that leave organisations stronger, more self-reliant and better equipped for the challenges ahead.',
  },
]

export const clients = [
  'Trade and Development Bank (TDB) Group',
  'Mastercard Foundation',
  'USAID',
  'Rockefeller Foundation',
  'NORAD',
  'Global Affairs Canada',
  'Colleges and Institutes Canada',
  'UNICEF',
  'DFID (UKAid)',
  'Cordaid Kenya',
  'Development Initiatives (DI) East Africa',
  'State Department for TVET, Kenya',
  'County Governments across Kenya',
  'Norwegian Refugee Council (NRC)',
  'AMPATHPlus',
  'Symbion (architecture and engineering)',
  'Liberty Life Kenya',
  'GenAfrica (asset management)',
  'Lattice Aqua Group',
  'Amahoro Coalition',
  'Vestergaard Kenya',
  'PATH, EGPAF, World Vision, Jhpiego (APHIAplus Consortium)',
]

export const whyPartner = [
  '17+ years of hands-on experience leading complex multi-country programmes and strategic assignments across health, education, livelihoods, financial inclusion, and humanitarian sectors',
  'Proven track record managing portfolios exceeding USD 5 million with multi-country implementation across Kenya, Uganda, Tanzania, Zambia, DRC, Rwanda, and Ghana',
  'Deep expertise in longitudinal impact tracking, outcome harvesting, and OECD-DAC compliant evaluations with rigorous methodological standards',
  'End-to-end strategy development and implementation for private sector clients—from corporate strategy and organisational health assessments to business development and fundraising readiness',
  'Strong bid leadership and business development capability, having led successful proposals for TDB Group, Cordaid Kenya, DI East Africa, and other development partners',
  'Institutional strengthening experience building MEARL systems, performance frameworks, and data quality assurance processes for over 50 CBOs, SMEs, and cooperatives',
  'Digital transformation expertise in data collection systems (KoboToolbox, SurveyCTO, DHIS, DATIM, NVivo) and dashboard development for evidence-based decision-making',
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
    client: 'Trade and Development Bank (TDB) Group',
    location: 'Multi-country, East Africa',
    year: '2026 – Present',
    sector: 'Financial Inclusion',
    category: 'merl',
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
    location: 'Western Kenya (Kakamega & Busia Counties)',
    year: '2026',
    sector: 'Rural Finance & Youth Employment',
    category: 'merl',
    desc: 'Team Leader and Implementation & MEARL Specialist for the review of Cordaid Kenya\'s rural finance (RK-FINFA) and youth (GFYE) programmes in Western Kenya. Led the inception report, interview tools and fieldwork across two counties, personally leading the Kakamega interviews with farmers, lenders and other market actors.',
    outcomes: 'Presented diagnostic findings and recommendations to Cordaid, took them through a validation workshop, and delivered the final report package in December 2026. Strengthened programme effectiveness through evidence-based recommendations.',
    img: images.sectors.agriculture.src,
    tags: ['Programme Review', 'Rural Finance', 'Youth Employment', 'MEARL'],
  },
  {
    id: 'laq-aquaculture',
    num: '03',
    title: 'Multi-Country Aquaculture & Livelihoods Programme',
    client: 'Lattice Aqua Group',
    location: 'Kenya, Uganda, Tanzania, Zambia, DRC',
    year: '2025 – Present',
    sector: 'Aquaculture & Food Systems',
    category: 'programme',
    desc: 'Head of Programs for a multi-country portfolio of donor-funded programmes exceeding USD 5 million, delivering integrated livelihoods, aquaculture, food systems, youth employment, climate resilience and economic inclusion initiatives across Eastern and Southern Africa.',
    outcomes: 'Successfully coordinated an independent end-term evaluation aligned to OECD-DAC evaluation standards. Strengthened MEARL systems supporting over 50 Community-Based Organizations (CBOs), cooperatives and SMEs. Secured €300,000 in philanthropic funding for vulnerable Batwa communities in Uganda.',
    img: images.sectors.aquaculture.src,
    tags: ['Programme Management', 'Aquaculture', 'Multi-Country', 'Climate Resilience'],
  },
  {
    id: 'amahoro',
    num: '04',
    title: 'Amahoro Coalition Regional MEARL',
    client: 'Mastercard Foundation',
    location: 'Kenya, Uganda, Rwanda, Ghana',
    year: '2023 – 2024',
    sector: 'Economic Inclusion & Refugees',
    category: 'merl',
    desc: 'Provided strategic leadership for the design, implementation, and institutionalization of the regional Monitoring, Evaluation, Accountability, Research and Learning (MEARL) function for the Mastercard Foundation-funded Amahoro Coalition programme, supporting economic inclusion, entrepreneurship, and livelihoods for refugees, forcibly displaced persons and host communities.',
    outcomes: 'Facilitated the development and refinement of the programme\'s Theory of Change, Results Framework, Performance Measurement Framework, and Logical Framework. Designed integrated monitoring, accountability, research, evaluation, and learning systems aligned with Mastercard Foundation\'s Outcomes Measurement Framework.',
    img: images.sectors.inclusion.src,
    tags: ['MEARL', 'Refugee Programming', 'Economic Inclusion', 'Theory of Change'],
  },
  {
    id: 'kefep',
    num: '05',
    title: 'Kenya TVET Enhancement Programme',
    client: 'Global Affairs Canada & Mastercard Foundation',
    location: 'Kenya (National)',
    year: '2020 – 2023',
    sector: 'Education & TVET',
    category: 'merl',
    desc: 'Provided strategic Monitoring, Evaluation and Learning (MEL) leadership across two flagship national education and workforce development programmes funded by Global Affairs Canada and the Mastercard Foundation, supporting Kenya\'s TVET transformation agenda.',
    outcomes: 'Designed and facilitated institutional capacity strengthening programmes for principals, senior management teams, trainers, and M&E focal persons across 25+ public TVET institutions. Coordinated technical collaboration between Kenyan and Canadian institutions, facilitating knowledge exchange and adoption of international best practices.',
    img: images.sectors.education.src,
    tags: ['TVET', 'Education Systems', 'Capacity Building', 'Workforce Development'],
  },
  {
    id: 'ampath',
    num: '06',
    title: 'AMPATHPlus Health Systems Strengthening',
    client: 'USAID',
    location: 'Western Kenya (5 Counties)',
    year: '2018 – 2020',
    sector: 'Health Systems',
    category: 'programme',
    desc: 'Provided strategic leadership for the Monitoring, Evaluation, Accountability, Research and Learning (MEARL) function for a USAID-funded health systems strengthening programme operating across five counties in Western Kenya. Led a regional team of more than 50 Monitoring and Evaluation Officers.',
    outcomes: 'Served on the Regional Senior Leadership Team responsible for establishing AMPATHPlus operations. Strengthened the monitoring and reporting capacity of County Health Management Teams, health facility managers, and frontline health workers through mentoring, coaching, and technical assistance.',
    img: images.sectors.health.src,
    tags: ['Health Systems', 'USAID', 'Capacity Building', 'Team Leadership'],
  },
  {
    id: 'spark',
    num: '07',
    title: 'SPARK Consortium Refugee Programme',
    client: 'DFID (UKAid)',
    location: 'Kakuma & Dadaab Refugee Complex',
    year: '2017 – 2018',
    sector: 'Humanitarian & Livelihoods',
    category: 'humanitarian',
    desc: 'Led the design, implementation, and institutionalization of integrated MEARL systems for the SPARK Consortium, a multi-agency programme led by Norwegian Refugee Council to improve livelihoods, education, economic opportunities, and resilience among refugees and host communities.',
    outcomes: 'Designed and rolled out standardized digital data collection systems, mobile reporting tools, performance dashboards, and real-time monitoring platforms. Improved reporting timeliness, data quality, and indicator tracking. Established systematic knowledge management processes to capture best practices and innovations.',
    img: images.sectors.humanitarian.src,
    tags: ['Refugee Programming', 'Consortium Management', 'Digital Systems', 'MEARL'],
  },
  {
    id: 'symbion',
    num: '08',
    title: 'Symbion Corporate Strategy Development',
    client: 'Symbion (Architecture & Engineering)',
    location: 'Kenya & Uganda',
    year: '2026',
    sector: 'Private Sector Advisory',
    category: 'strategy',
    desc: 'Support the development of the firm\'s strategy, from evidence gathering to implementation planning. Analysed the staff organizational health survey and director interviews, presented the strategic levers at a full-day director strategy workshop, and prepared implementation and staff townhall materials.',
    outcomes: 'Delivered comprehensive strategic planning support with evidence-based recommendations. Strengthened organisational alignment and prepared actionable implementation roadmap for the architecture and engineering firm operating across Kenya and Uganda.',
    img: images.sectors.trade.src,
    tags: ['Corporate Strategy', 'Organisational Health', 'Private Sector', 'Implementation Planning'],
  },
]
