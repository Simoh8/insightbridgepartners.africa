// Central site data - update contact details & images here.
const u = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

const fl = (id) => `https://live.staticflickr.com/${id}_b.jpg`

export const site = {
  name: 'Insight Bridge Partners',
  legalName: 'Insight Bridge Partners Ltd',
  shortName: 'IBP',
  tagline: 'Bridging evidence and decision-making',
  slogan: 'Turning Evidence into Strategy. Strategy into Results.',
  descriptor: 'Multisectoral management & development consultancy',
  email: 'info@insightbridgepartners.com',
  phoneDisplay: '+254 700 000 000',
  phoneTel: '+254700000000',
  whatsapp: '254700000000', // international format, digits only
  location: 'Nairobi, Kenya',
  website: 'www.insightbridgepartners.com',
  focus: 'Kenya · East Africa · Africa · International markets',
}

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/sectors', label: 'Sectors' },
  { to: '/contact', label: 'Contact' },
]

export const images = {
  hero: 'https://upload.wikimedia.org/wikipedia/commons/c/c6/Nairobi_City_centre_including_Basilica.jpg',
  who: 'https://live.staticflickr.com/1685/25805251612_b670741492_b.jpg', // women selling grain, African market
  aboutTeam: 'https://live.staticflickr.com/5225/5699832418_365b81c739_b.jpg', // elephants, Serengeti
  aboutCity: 'https://live.staticflickr.com/7793/16975699573_5be5dd27db_b.jpg', // Nairobi city centre
  aboutField: 'https://live.staticflickr.com/1298/549127756_63544d3015_b.jpg', // Maasai houses, Kenya
  strategy: 'https://live.staticflickr.com/1877/30385097358_6728a49544_b.jpg', // Amboseli sunrise
  capacity: 'https://live.staticflickr.com/6119/6331389964_3ea3a2fb6e_b.jpg', // Maasai Mara
  cta: 'https://live.staticflickr.com/6029/5921311744_1bd6ec6615_b.jpg', // Victoria Falls
  contact: 'https://live.staticflickr.com/7236/7321354146_24968d10da_b.jpg', // Cape Town
  sectors: {
    agriculture: 'https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/f3014b7b2cb6.jpg', // farm field - from original
    aquaculture: 'https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/f68c6f8052ad.jpg', // Blue Economy from original
    finance: 'https://live.staticflickr.com/7793/16975699573_5be5dd27db_b.jpg', // Nairobi centre
    education: 'https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/68dbfb210ec1.jpg', // Education & TVET
    health: 'https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/f97c0d8fe2c8.jpg', // Health - from original
    climate: 'https://live.staticflickr.com/1877/30385097358_6728a49544_b.jpg', // Amboseli
    inclusion: 'https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/1c26a1330927.jpg', // Livelihoods from original
    humanitarian: 'https://live.staticflickr.com/6119/6331389964_3ea3a2fb6e_b.jpg', // Maasai Mara
    water: 'https://live.staticflickr.com/6029/5921311744_1bd6ec6615_b.jpg', // Victoria Falls
    trade: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Market%2C_People%2C_Aswan%2C_Egypt.jpg/1920px-Market%2C_People%2C_Aswan%2C_Egypt.jpg',
    technology: 'https://upload.wikimedia.org/wikipedia/commons/c/c6/Nairobi_City_centre_including_Basilica.jpg',
    tourism: 'https://live.staticflickr.com/7236/7321354146_24968d10da_b.jpg', // Cape Town
    government: 'https://live.staticflickr.com/1298/549127756_63544d3015_b.jpg', // Maasai houses
    development: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Sand_dunes_in_the_Sahara_Desert_on_the_border_of_Algeria_and_Morocco.tif/lossy-page1-1920px-Sand_dunes_in_the_Sahara_Desert_on_the_border_of_Algeria_and_Morocco.tif.jpg',
  },
  team: [
    {
      name: 'Dr. Amina Okafor',
      role: 'Managing Director',
      img: u('photo-1573496359142-b8d87734a5a2', 800),
    },
    {
      name: 'James Mwangi',
      role: 'Head of Programmes',
      img: u('photo-1507003211169-0a1dd7228f2d', 800),
    },
    {
      name: 'Naledi Dlamini',
      role: 'Strategy Lead',
      img: u('photo-1573497019940-1c28c88b4f3e', 800),
    },
    {
      name: 'Fatou Ndiaye',
      role: 'Senior Evaluation Specialist',
      img: u('photo-1531123897727-8f129e1688ce', 800),
    },
    {
      name: 'Kofi Mensah',
      role: 'Research & Learning Manager',
      img: u('photo-1500648767791-00dcc994a43e', 800),
    },
    {
      name: 'Zanele Khumalo',
      role: 'Capacity & Training Lead',
      img: u('photo-1531746020798-e6953c6e8e04', 800),
    },
    {
      name: 'Chidi Eze',
      role: 'Strategy Director',
      img: u('photo-1560250097-0b93528c311a', 800),
    },
    {
      name: 'Wanjiru Kamau',
      role: 'Impact Measurement Lead',
      img: u('photo-1589156280159-27698a70f29e', 800),
    },
  ],
}

export const stats = [
  { num: '06', label: 'Core service areas' },
  { num: '14', label: 'Sectors served' },
  { num: '05', label: 'Working principles' },
  { num: '4', label: 'Markets · Kenya, East Africa, Africa & International' },
]

export const about = {
  intro:
    'Insight Bridge Partners Ltd (IBP) is a multisectoral management and development consultancy providing strategic advisory, programme management, research, monitoring, evaluation and learning (MEL), organisational development and business advisory services.',
  partners:
    'We partner with governments, development organisations, international agencies, NGOs, foundations, financial institutions and private-sector enterprises to strengthen institutional performance, improve programme delivery, inform decision-making and drive sustainable results.',
  approach:
    'Our approach combines evidence-based insights, strategic thinking, technical expertise and practical implementation support to help organisations navigate complex challenges, unlock opportunities and achieve measurable impact.',
  focus: 'Our geographical focus: Kenya, East Africa, Africa and international markets.',
}

export const services = [
  {
    num: '01',
    title: 'Programme Management & Implementation',
    desc: 'We support organisations to design, manage and deliver effective programmes and projects, ensuring alignment between strategic objectives, resources, implementation and results.',
    tags: 'PMO · Delivery · Recovery',
    items: [
      'Programme and project design',
      'Programme management and implementation support',
      'Project start-up and close-out',
      'Programme delivery oversight and performance improvement',
      'Project Management Office (PMO) establishment and support',
      'Programme recovery and turnaround strategies',
      'Implementation monitoring and technical assistance',
      'Programme coordination and outsourced project management',
      'Resource planning and implementation oversight',
    ],
  },
  {
    num: '02',
    title: 'MERL - Monitoring, Evaluation, Research, Accountability & Learning',
    desc: 'We design and strengthen evidence-based monitoring, evaluation and learning systems that enable organisations to measure performance, demonstrate results, improve accountability and inform strategic decisions.',
    tags: 'MEL · Evaluations · Data',
    items: [
      'Baseline, midline and endline studies',
      'Programme and project evaluations',
      'Impact assessments and outcome evaluations',
      'MEL framework and system development',
      'Results frameworks, logical frameworks and Theories of Change',
      'Performance monitoring and indicator development',
      'Data quality assessments (DQA)',
      'Beneficiary and stakeholder assessments',
      'Tracer studies and employment outcome assessments',
      'Digital data collection and management systems',
      'Data analysis, visualisation and Power BI dashboards',
      'Donor reporting and results measurement',
      'Learning reviews and knowledge management',
      'Accountability and feedback mechanisms',
    ],
  },
  {
    num: '03',
    title: 'Strategy & Organisational Development',
    desc: 'We help organisations develop strategic direction, strengthen institutional capacity, improve organisational performance and translate strategic ambitions into measurable results.',
    tags: 'Strategy · OD · Governance',
    items: [
      'Corporate and institutional strategic planning (3–5 years)',
      'Business strategy development and reviews',
      'Strategic plan implementation and performance reviews',
      'Institutional and organisational capacity assessments',
      'Organisational restructuring and development',
      'Business process reviews and operational efficiency',
      'Performance management systems and balanced scorecards',
      'Governance frameworks and operational policies',
      'Board effectiveness and governance reviews',
      'Organisational change management',
      'Business growth and market-entry strategies',
      'Strategy execution and performance improvement',
    ],
  },
  {
    num: '04',
    title: 'Research, Studies & Assessments',
    desc: 'We conduct quantitative and qualitative research to generate actionable insights, inform policy, assess market opportunities and support evidence-based decision-making.',
    tags: 'Research · Studies · Insights',
    items: [
      'Feasibility studies and assessments',
      'Market research and market opportunity assessments',
      'Socioeconomic and community assessments',
      'Needs assessments and situation analyses',
      'Knowledge, Attitudes and Practices (KAP) studies',
      'Gender, youth and inclusion assessments',
      'Customer satisfaction and experience surveys',
      'Institutional and organisational assessments',
      'Policy and regulatory research',
      'Value-chain and market systems assessments',
      'Value-for-money studies',
      'Quantitative and qualitative research',
      'Stakeholder mapping and analysis',
      'Policy and programme impact studies',
    ],
  },
  {
    num: '05',
    title: 'Capacity Building & Technical Assistance',
    desc: 'We strengthen institutional and individual capabilities through tailored training, technical assistance, coaching and organisational development interventions.',
    tags: 'Training · Coaching · TA',
    items: [
      'Monitoring, Evaluation and Learning training',
      'Project and programme management training',
      'Results-Based Management (RBM)',
      'Strategic planning and execution',
      'Leadership and management development',
      'Data management, analysis and visualisation',
      'Institutional strengthening',
      'Training needs assessments',
      'Development of training manuals and learning materials',
      'Coaching and professional mentoring',
      'Technical assistance and embedded advisory support',
      'Facilitation of stakeholder workshops and learning forums',
    ],
  },
  {
    num: '06',
    title: 'Private-Sector & Business Advisory',
    desc: 'We support businesses, financial institutions and enterprises to improve performance, strengthen competitiveness, identify growth opportunities and achieve sustainable business outcomes.',
    tags: 'Business · Finance · Growth',
    items: [
      'Business plans and feasibility studies',
      'SME growth and business development strategies',
      'Financial inclusion and access-to-finance assessments',
      'SACCO and microfinance institutional assessments',
      'Market access and value-chain development',
      'Product and service optimisation',
      'Customer experience and satisfaction assessments',
      'Partnership development and investment strategies',
      'Business performance and operational reviews',
      'ESG and sustainability strategies',
      'Market entry and expansion strategies',
      'Business model reviews and organisational performance improvement',
    ],
  },
]

export const sectors = [
  { num: '01', title: 'Agriculture & Food Systems', desc: 'Strengthening agricultural value chains and food security across African markets.', img: images.sectors.agriculture },
  { num: '02', title: 'Aquaculture & Fisheries', desc: 'Sustainable fisheries management and aquaculture development for food systems resilience.', img: images.sectors.aquaculture },
  { num: '03', title: 'Financial Services, Banking & Insurance', desc: 'Financial inclusion, digital finance, and risk management across emerging markets.', img: images.sectors.finance },
  { num: '04', title: 'Education & TVET', desc: 'Skills development, curriculum reform, and technical vocational education for employability.', img: images.sectors.education },
  { num: '05', title: 'Health & Health Systems', desc: 'Health systems strengthening, policy development, and access to quality care.', img: images.sectors.health },
  { num: '06', title: 'Climate Change & Environmental Sustainability', desc: 'Climate adaptation, mitigation strategies, and sustainable resource management.', img: images.sectors.climate },
  { num: '07', title: 'Gender, Youth & Social Inclusion', desc: 'Promoting inclusive growth through gender equity and youth empowerment initiatives.', img: images.sectors.inclusion },
  { num: '08', title: 'Humanitarian Assistance & Resilience', desc: 'Emergency response coordination and building resilient communities in crisis contexts.', img: images.sectors.humanitarian },
  { num: '09', title: 'Water, Sanitation & Infrastructure', desc: 'WASH programming and infrastructure development for sustainable service delivery.', img: images.sectors.water },
  { num: '10', title: 'Manufacturing, Trade & Enterprise Development', desc: 'Industrial growth, trade facilitation, and SME development for economic transformation.', img: images.sectors.trade },
  { num: '11', title: 'Technology & Digital Transformation', desc: 'Digital solutions, ICT for development, and technology adoption across sectors.', img: images.sectors.technology },
  { num: '12', title: 'Tourism & Hospitality', desc: 'Sustainable tourism development and hospitality sector capacity building.', img: images.sectors.tourism },
  { num: '13', title: 'Government & Public Sector', desc: 'Public sector reform, governance strengthening, and policy implementation support.', img: images.sectors.government },
  { num: '14', title: 'International Development & Philanthropy', desc: 'Development partnership coordination and impact-driven philanthropic advisory.', img: images.sectors.development },
]

export const approach = [
  {
    num: '01',
    title: 'Evidence-driven decision-making',
    desc: 'Using reliable data and research to inform decisions.',
  },
  {
    num: '02',
    title: 'Strategic thinking',
    desc: 'Connecting institutional ambitions to practical and measurable actions.',
  },
  {
    num: '03',
    title: 'Collaborative partnerships',
    desc: 'Working closely with clients, stakeholders and technical experts.',
  },
  {
    num: '04',
    title: 'Results orientation',
    desc: 'Focusing on measurable outcomes, performance and impact.',
  },
  {
    num: '05',
    title: 'Sustainability',
    desc: 'Developing solutions that strengthen long-term institutional and business capacity.',
  },
]

export const clients = [
  'Government ministries, departments and county governments',
  'United Nations agencies and international organisations',
  'Bilateral and multilateral development partners',
  'International and national NGOs',
  'Foundations and philanthropic organisations',
  'Private-sector companies and corporates',
  'Banks, insurance companies and financial institutions',
  'SACCOs and microfinance institutions',
  'SMEs and social enterprises',
  'Research institutions and academic organisations',
]

export const whyPartner = [
  'Multisectoral consultancy expertise',
  'Strong programme management and institutional performance experience',
  'Evidence-based research and analytical capabilities',
  'Practical strategy development and implementation support',
  'Flexible access to multidisciplinary technical specialists',
  'Contextual understanding of African markets and development priorities',
  'Commitment to quality, accountability and measurable results',
]

export const impactCells = [
  {
    ic: 'Multisectoral',
    title: 'Cross-sector expertise',
    desc: 'One partner for complex assignments that span multiple sectors and disciplines.',
  },
  {
    ic: 'Evidence',
    title: 'Decisions that hold up',
    desc: 'Research and analysis grounded in reliable data - not assumption.',
  },
  {
    ic: 'Results',
    title: 'Measurable outcomes',
    desc: 'Strategy connected to implementation, performance and impact.',
  },
]
