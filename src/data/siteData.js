export const HOME_STATS = [
  { id: 'students', value: 8.5, decimals: 1, suffix: ' Lakh+', label: 'Students Reached', icon: 'Users' },
  { id: 'schools', value: 1200, decimals: 0, suffix: '+', label: 'Schools Supported', icon: 'School' },
  { id: 'scholarships', value: 35000, decimals: 0, suffix: '+', label: 'Scholarships Awarded', icon: 'GraduationCap' },
  { id: 'states', value: 12, decimals: 0, suffix: '+', label: 'States Across India', icon: 'MapPin' }
];

export const LASTING_IMPACT_CARDS = [
  {
    title: 'Education Programs',
    desc: 'Foundational learning, school strengthening, and skill development for a brighter future.',
    cta: 'Explore Programs',
    to: '/our-work',
    image: '/assets/images/hero-1.jpg',
    icon: 'BookOpen',
    tone: 'yellow'
  },
  {
    title: 'Impact Stories',
    desc: 'Real stories of students, teachers, and communities creating meaningful change.',
    cta: 'Read Stories',
    to: '/stories',
    image: '/assets/images/story-1.jpg',
    icon: 'Sprout',
    tone: 'teal'
  },
  {
    title: 'Scholarship Opportunities',
    desc: 'Support for deserving students to pursue their academic and career aspirations.',
    cta: 'Apply Now',
    to: '/scholarships',
    image: '/assets/images/hero-3.jpg',
    icon: 'GraduationCap',
    tone: 'yellow'
  }
];

export const JOURNEY_MILESTONES = [
  { year: '2007', title: 'Foundation Established', desc: 'Kotak Education Foundation launched to support children from economically disadvantaged families in Mumbai.' },
  { year: '2013', title: 'Whole-School Transformation', desc: 'Scaled instructional coaching, principal leadership, and foundational literacy across partner municipal schools.' },
  { year: '2018', title: 'Kotak Unnati & Digital Labs', desc: 'Expanded vocational skilling centers and smart classroom technology for youth employability.' },
  { year: '2021–2026', title: 'Kotak Kanya & Pan-India Reach', desc: 'Extended merit-cum-means scholarships and education programs across 12+ states and union territories.' }
];

export const CORE_VALUES = [
  { title: 'Equity & Inclusion', desc: 'Ensuring every learner has access to quality education regardless of socio-economic background.', icon: 'HeartHandshake' },
  { title: 'Excellence in Learning', desc: 'Continuous teacher mentoring, diagnostic assessments, and joyful classroom pedagogy.', icon: 'Award' },
  { title: 'Integrity & Transparency', desc: 'Data-driven governance and measurable outcomes across all partner schools and programs.', icon: 'ShieldCheck' },
  { title: 'Sustainable Empowerment', desc: 'Equipping youth and families with skills that break generational cycles of poverty.', icon: 'Sparkles' }
];

export const LEADERSHIP_TEAM = [
  { name: 'Dr. Ganesh Raja', designation: 'Chief Executive Officer', bio: 'Guides KEF’s national strategy across school transformation, youth livelihoods, and scholarships.', image: '/assets/images/story-2.jpg' },
  { name: 'Jayasree Ramesh', designation: 'Director — Education & Programs', bio: 'Leads foundational literacy, English, and whole-school leadership development initiatives.', image: '/assets/images/story-1.jpg' },
  { name: 'Parag Gude', designation: 'Head — Livelihoods & Unnati', bio: 'Drives industry-aligned vocational training and formal-sector placement partnerships.', image: '/assets/images/story-4.jpg' },
  { name: 'Meera Nair', designation: 'Head — Scholarships & Mentorship', bio: 'Oversees Kotak Kanya & Junior scholar selection, academic mentoring, and alumni networks.', image: '/assets/images/story-3.jpg' }
];

export const PROGRAMS_LIST = [
  {
    slug: 'school-transformation',
    title: 'Whole-School Transformation',
    category: 'School Development',
    shortDesc: 'Partnering with municipal and low-income schools to strengthen leadership, pedagogy, and student learning outcomes.',
    image: '/assets/images/hero-1.jpg',
    icon: 'School',
    overview: 'KEF’s flagship school transformation model works inside partner schools over multi-year cycles to elevate school leadership, classroom instruction, and foundational learning.',
    goals: [
      'Improve grade-level reading fluency and numeracy across Grades 1–8.',
      'Build collaborative instructional leadership among principals and headmasters.',
      'Foster safe, joyful, and inclusive classroom environments.'
    ],
    activities: ['Diagnostic learning assessments', 'Weekly teacher coaching circles', 'Parent-teacher engagement workshops'],
    beneficiaries: 'Primary and secondary students, teachers, and school leaders in partner schools.',
    stats: [
      { label: 'Partner Schools', value: '1,200+' },
      { label: 'Students Reached', value: '8.5 Lakh+' }
    ]
  },
  {
    slug: 'foundational-literacy',
    title: 'Foundational Literacy & Numeracy',
    category: 'Education Programs',
    shortDesc: 'Building strong early-grade reading, comprehension, and core math readiness in primary classrooms.',
    image: '/assets/images/program-digital.jpg',
    icon: 'BookOpen',
    overview: 'Early-grade literacy and numeracy form the bedrock of all future learning. KEF equips educators with structured bilingual toolkits and activity-based math kits.',
    goals: [
      'Ensure every child reads with comprehension by Grade 3.',
      'Bridge post-pandemic learning gaps through targeted remediation.'
    ],
    activities: ['Phonics & reading corners', 'Hands-on math manipulatives', 'Formative progress tracking'],
    beneficiaries: 'Early-grade learners (Grades 1–5) and primary school teachers.',
    stats: [
      { label: 'Reading Corners', value: '3,400+' },
      { label: 'Teachers Coached', value: '18,500+' }
    ]
  },
  {
    slug: 'kotak-unnati-skilling',
    title: 'Kotak Unnati Youth Skilling',
    category: 'Youth Empowerment',
    shortDesc: 'Industry-certified vocational training in IT-ITES, retail, banking, and hospitality with job placement support.',
    image: '/assets/images/hero-2.jpg',
    icon: 'Briefcase',
    overview: 'Kotak Unnati bridges the gap between school education and dignified formal-sector employment for underserved youth.',
    goals: [
      'Deliver practical domain training aligned with employer needs.',
      'Build workplace communication, digital fluency, and interview readiness.'
    ],
    activities: ['Simulated retail & IT labs', 'Mock interviews & resume clinics', 'Employer placement drives'],
    beneficiaries: 'Unemployed and underemployed youth aged 18–25.',
    stats: [
      { label: 'Youth Skilled', value: '45,000+' },
      { label: 'Employer Partners', value: '250+' }
    ]
  },
  {
    slug: 'digital-smart-classrooms',
    title: 'Smart Classrooms & Digital Learning',
    category: 'Teacher Development',
    shortDesc: 'Bridging the digital divide with interactive smart boards, offline tablets, and continuous teacher coaching.',
    image: '/assets/images/program-digital.jpg',
    icon: 'Monitor',
    overview: 'Our Digital Learning initiative brings visual STEM simulations and interactive lesson plans into under-resourced classrooms.',
    goals: [
      'Make abstract science and math concepts intuitive through visual media.',
      'Train teachers to blend digital tools seamlessly with classroom pedagogy.'
    ],
    activities: ['Smart board installation', 'Offline-first tablet libraries', 'EdTech teacher mentorship'],
    beneficiaries: 'Upper-primary and secondary students and STEM educators.',
    stats: [
      { label: 'Smart Classrooms', value: '850+' },
      { label: 'Digital Modules', value: '1,500+' }
    ]
  },
  {
    slug: 'kotak-kanya-scholarship',
    title: 'Kotak Kanya & Junior Scholarships',
    category: 'Scholarships',
    shortDesc: 'Merit-cum-means financial scholarships and 1-on-1 mentorship for first-generation college and junior college scholars.',
    image: '/assets/images/hero-3.jpg',
    icon: 'GraduationCap',
    overview: 'Supporting meritorious students from low-income families to pursue Class 11–12 and professional undergraduate degrees without financial hardship.',
    goals: [
      'Remove financial barriers to higher secondary and university education.',
      'Provide structured career mentorship and life-skills coaching.'
    ],
    activities: ['Annual tuition support', '1-on-1 mentor matching', 'Career readiness bootcamps'],
    beneficiaries: 'High-achieving students from economically disadvantaged households.',
    stats: [
      { label: 'Scholarships Awarded', value: '35,000+' },
      { label: 'States Covered', value: '12+' }
    ]
  },
  {
    slug: 'community-engagement',
    title: 'Community & Family Engagement',
    category: 'Community Impact',
    shortDesc: 'Collaborating with parents and local communities to strengthen attendance, retention, and holistic child wellbeing.',
    image: '/assets/images/story-1.jpg',
    icon: 'Users',
    overview: 'Lasting educational change happens when families and communities champion every child’s right to learn.',
    goals: [
      'Reduce dropout rates among adolescent learners.',
      'Empower parents as active partners in their children’s schooling.'
    ],
    activities: ['Community learning melas', 'Parent counseling sessions', 'Adolescent life-skills clubs'],
    beneficiaries: 'Parents, caregivers, and school communities.',
    stats: [
      { label: 'Families Reached', value: '2.5 Lakh+' },
      { label: 'Community Hubs', value: '300+' }
    ]
  }
];

export const STORIES_LIST = [
  {
    slug: 'priya-deshmukh-kanya-scholar',
    category: 'Student Story',
    title: 'From a Municipal Classroom to Computer Engineering',
    summary: 'How the Kotak Kanya Scholarship and mentorship helped Priya become the first engineer in her family.',
    name: 'Priya Deshmukh',
    location: 'Pune, Maharashtra',
    image: '/assets/images/story-1.jpg',
    content: [
      'Growing up in a single-income household in Pune, Priya excelled in mathematics and science throughout high school, but worried that university tuition would force her to discontinue her studies.',
      'After receiving the Kotak Kanya Scholarship, Priya gained both financial coverage for her engineering degree and a dedicated industry mentor who guided her through internships and technical interviews.',
      'Today, in her third year of Computer Engineering, Priya volunteers on weekends to teach foundational coding to younger girls in her neighborhood.'
    ],
    impact: 'First-generation university graduate & peer STEM mentor'
  },
  {
    slug: 'rajesh-kulkarni-teacher-transformation',
    category: 'Teacher Story',
    title: 'Reimagining Math Classrooms Through Teacher Coaching',
    summary: 'A veteran municipal school teacher shares how interactive pedagogy transformed student confidence.',
    name: 'Rajesh Kulkarni',
    location: 'Mumbai, Maharashtra',
    image: '/assets/images/story-2.jpg',
    content: [
      'For more than a decade, Rajesh noticed that many upper-primary students hesitated to speak up during mathematics lessons.',
      'Through KEF’s weekly instructional coaching and smart-board workshops, Rajesh introduced hands-on group challenges and visual problem solving.',
      'Within two academic terms, student participation surged and grade-level numeracy scores improved across every section he taught.'
    ],
    impact: '38% improvement in grade-level numeracy participation'
  },
  {
    slug: 'sneha-sawant-unnati-livelihood',
    category: 'Community Story',
    title: 'Building Financial Independence with Kotak Unnati',
    summary: 'Vocational digital and workplace training opened the door to Sneha’s first formal-sector career.',
    name: 'Sneha Sawant',
    location: 'Thane, Maharashtra',
    image: '/assets/images/story-3.jpg',
    content: [
      'After completing junior college, Sneha wanted to support her family financially but lacked practical computer and workplace communication skills.',
      'At the Kotak Unnati skilling center, she completed intensive IT-ITES training, mock interviews, and customer-service simulations.',
      'Within three weeks of completing the program, Sneha received a full-time job offer and now mentors new Unnati trainees.'
    ],
    impact: 'Placed in formal IT-ITES sector within 21 days of graduation'
  },
  {
    slug: 'ananya-nair-education-transformation',
    category: 'Education Transformation',
    title: 'Joyful Reading Corners Sparking Curiosity in Primary Grades',
    summary: 'How bilingual storybooks and diagnostic coaching turned reluctant readers into avid storytellers.',
    name: 'Ananya Nair & School Community',
    location: 'Navi Mumbai, Maharashtra',
    image: '/assets/images/hero-1.jpg',
    content: [
      'When KEF partnered with a cluster of primary schools in Navi Mumbai, fewer than half of Grade 3 students could read a short paragraph fluently.',
      'By setting up classroom reading corners and training teachers in phonics-led small-group instruction, reading became the highlight of the school day.',
      'Parents now attend monthly reading showcases where children proudly present their own illustrated stories.'
    ],
    impact: 'Over 80% of Grade 3 learners achieved reading fluency'
  }
];

export const SCHOLARSHIPS_LIST = [
  {
    slug: 'kotak-kanya-scholarship',
    name: 'Kotak Kanya Scholarship',
    tagline: 'Supporting meritorious girl students pursuing professional undergraduate degrees.',
    image: '/assets/images/hero-3.jpg',
    overview: 'Kotak Kanya Scholarship empowers meritorious girl students from low-income families to pursue professional graduation courses such as Engineering, Medicine, Architecture, Design, Specialised Commerce, Finance, and Law.',
    eligibility: [
      'Meritorious girl students who have secured admission to 1st year graduation in recognized institutions.',
      'Scored 75% or above (or equivalent CGPA) in Class 12 board examinations.',
      'Annual family income less than ₹6,00,000 from all sources.'
    ],
    benefits: [
      'Annual scholarship support toward academic tuition and living expenses.',
      'Structured 1-on-1 mentorship, academic workshops, and career readiness guidance.'
    ],
    documents: ['Class 12 marksheet', 'Family income certificate', 'College admission & fee receipt', 'Aadhaar / Government ID', 'Passport-size photograph'],
    steps: ['Check eligibility criteria', 'Complete online application form', 'Upload required documents', 'Shortlisting & telephonic/panel interview', 'Final scholar onboarding'],
    dates: 'Applications typically open July–September for the academic cycle.',
    faqs: [
      { q: 'Which courses are covered under Kotak Kanya?', a: 'Professional undergraduate degrees including Engineering, MBBS, Architecture, Design, Law, and accredited Honours/Finance programs.' },
      { q: 'Is the scholarship renewable every year?', a: 'Yes, subject to satisfactory academic performance and regular participation in KEF mentorship sessions.' }
    ]
  },
  {
    slug: 'kotak-junior-scholarship',
    name: 'Kotak Junior Scholarship',
    tagline: 'Enabling Class 11 & 12 students from Mumbai Metropolitan Region to excel.',
    image: '/assets/images/story-1.jpg',
    overview: 'Kotak Junior Scholarship supports meritorious Class 10 pass-outs from economically disadvantaged families as they transition into Class 11 and 12 across Arts, Commerce, and Science streams.',
    eligibility: [
      'Students who scored 85% or above in Class 10 board examinations (SSC/CBSE/ICSE).',
      'Secured admission to Class 11 in junior colleges within the Mumbai Metropolitan Region.',
      'Annual family income below ₹3,20,000.'
    ],
    benefits: [
      'Monthly scholarship stipend for Class 11 and Class 12.',
      'Career counseling, entrance exam guidance, and life-skills workshops.'
    ],
    documents: ['Class 10 board marksheet', 'Family income proof', 'Junior college admission proof', 'Bank passbook copy'],
    steps: ['Register online after Class 10 results', 'Submit academic & income documents', 'Attend orientation & verification', 'Receive monthly scholarship support'],
    dates: 'Opens annually following Class 10 board results.',
    faqs: [
      { q: 'Can students from any stream apply?', a: 'Yes, students enrolled in Science, Commerce, or Arts in Class 11 are eligible.' },
      { q: 'Does the program include mentoring?', a: 'Yes, scholars receive academic guidance and career counseling throughout Class 11 and 12.' }
    ]
  }
];

export const BLOGS_AND_REPORTS = [
  {
    slug: 'annual-impact-report-2025-26',
    category: 'Annual Report',
    date: 'Nov 2026',
    title: 'Kotak Education Foundation Annual Impact Report 2025–26',
    shortDesc: 'Audited outcomes across 1,200+ partner schools, 35,000+ scholarships, and youth skilling initiatives.',
    image: '/assets/images/hero-1.jpg',
    body: [
      'The 2025–26 Annual Impact Report highlights KEF’s continued commitment to equitable, high-quality education across 12+ states in India.',
      'Key highlights include expanded whole-school transformation cohorts, deeper teacher instructional coaching, and record placement outcomes under Kotak Unnati.'
    ]
  },
  {
    slug: 'foundational-literacy-key-to-retention',
    category: 'Education Blog',
    date: 'Oct 2026',
    title: 'Why Foundational Literacy Defines Secondary School Success',
    shortDesc: 'Field insights from KEF instructional coaches on early-grade reading diagnostics and joyful classrooms.',
    image: '/assets/images/program-digital.jpg',
    body: [
      'When children master reading comprehension and number sense by Grade 3, they transition smoothly into upper-primary STEM and humanities subjects.',
      'KEF’s diagnostic approach equips teachers with simple, actionable weekly check-ins so no learner falls behind.'
    ]
  },
  {
    slug: 'kotak-kanya-cohort-expansion',
    category: 'News & Updates',
    date: 'Sep 2026',
    title: 'Kotak Kanya Scholarship Welcomes New Cohort Across 12+ States',
    shortDesc: 'First-generation women scholars embark on engineering, medicine, law, and commerce degrees.',
    image: '/assets/images/hero-3.jpg',
    body: [
      'This year’s Kotak Kanya cohort brings together determined young women from diverse districts across India.',
      'Alongside tuition support, scholars participate in leadership bootcamps and 1-on-1 industry mentoring.'
    ]
  }
];
