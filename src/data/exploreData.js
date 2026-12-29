export const EXPLORE_CATEGORIES = [
  'Civic Rights',
  'Local Governance',
  'Public Policy',
  'Volunteering',
  'Sustainability',
];

export const EXPLORE_TOPICS = [
  {
    id: 'exp-1',
    title: 'How City Budgets Work & How to Testify',
    category: 'Local Governance',
    readTime: '5 min read',
    summary:
      'Learn how municipal funds are allocated across libraries, roads, and parks — and how to give effective 2-minute public testimony.',
    introduction:
      'A municipal budget is your city’s financial blueprint for the coming fiscal year. It translates public priorities into real funding for neighborhood libraries, street maintenance, transit routes, emergency services, and parks. Every resident has the right to review budget drafts and speak during public hearings before the council votes.',
    whyItMatters:
      'Local budgets directly decide which neighborhood libraries stay open late, which crosswalks get repainted, and how fast parks are maintained.',
    eligibility: [
      'Any resident, student, business owner, or property taxpayer in the municipality',
      'No formal affiliation or prior public speaking experience required',
      'Youth and non-voting residents may submit written testimony or speak at hearings',
    ],
    requirements: [
      'Sign up for the public comment speaker queue (in person or online)',
      'Prepare a focused 2-minute spoken statement or written PDF comment',
      'Include the specific department or budget line item you are addressing',
      'Submit written statements 48 hours early to enter the official hearing packet',
    ],
    keyPoints: [
      'Budget hearings happen in quarterly cycles before the annual council vote.',
      'Written comments submitted 48 hours early are included in the official public record.',
      'Short, concrete stories about your block often sway undecided council members more than spreadsheets.',
    ],
    actions: [
      'Check the upcoming FY27 Budget Workshop date in your district.',
      'Prepare a 2-minute statement focused on one neighborhood outcome.',
      'Log your testimony and follow-up date in your CivNote Journal.',
    ],
    references: [
      { label: 'USA.gov — Local Governments', agency: 'U.S. General Services Admin', url: 'https://www.usa.gov/local-governments' },
      { label: 'Brookhaven FY27 Budget Portal', agency: 'Office of Management & Budget', url: 'https://www.usa.gov/state-local-government' },
      { label: 'Public Meeting & Hearing Guide', agency: 'Office of the City Clerk', url: 'https://www.usa.gov/elected-officials' },
    ],
    relatedIds: ['exp-2', 'exp-6'],
    illustration: 'budget',
    relatedTab: 'participate',
  },
  {
    id: 'exp-2',
    title: 'Understanding Your Voting & Ballot Rights',
    category: 'Civic Rights',
    readTime: '4 min read',
    summary:
      'Everything you need to know about registering to vote, updating your district address, mail-in ballots, and local bond measures.',
    introduction:
      'Voting is the cornerstone of representative democracy. Understanding how registration deadlines, district boundaries, provisional ballots, and local bond measures work ensures your voice is counted cleanly in every municipal, state, and national election.',
    whyItMatters:
      'Local elections often have the lowest turnout — meaning a single neighborhood block can determine school bonds and city leadership.',
    eligibility: [
      'Citizens meeting the legal voting age in their jurisdiction',
      'Residents living in the precinct/district for the required statutory period',
      'Individuals whose voting rights have been restored under applicable law',
    ],
    requirements: [
      'Valid government-issued photo ID or accepted proof of residency',
      'Current residential street address for precinct assignment',
      'Registration completed before the statutory voter registration deadline',
      'Mail-in ballot request submitted within the approved voting window',
    ],
    keyPoints: [
      'Check your voter registration status at least 30 days before an election.',
      'Sample ballots explain local ordinances and bond measures in plain language.',
      'Early voting and mail-in options help avoid election-day lines.',
    ],
    actions: [
      'Verify your district address with the Board of Elections.',
      'Save your polling place notes in CivNote.',
      'Invite one neighbor to join you on election day.',
    ],
    references: [
      { label: 'Vote.gov — Voter Registration', agency: 'Federal Election Assistance', url: 'https://vote.gov/' },
      { label: 'USA.gov — How to Vote', agency: 'U.S. General Services Admin', url: 'https://www.usa.gov/how-to-vote' },
      { label: 'Check Voter Registration Status', agency: 'Board of Elections', url: 'https://www.usa.gov/confirm-voter-registration' },
    ],
    relatedIds: ['exp-1', 'exp-6'],
    illustration: 'voting',
    relatedTab: 'services',
  },
  {
    id: 'exp-3',
    title: 'Advocating for Safer Streets & Bike Lanes',
    category: 'Public Policy',
    readTime: '6 min read',
    summary:
      'A practical guide to documenting crosswalk hazards, requesting traffic calming, and supporting protected cycling corridors.',
    introduction:
      'Safe streets serve pedestrians, cyclists, transit riders, and drivers equally. Municipal transportation departments rely on structured resident reports, crash data, and neighborhood petitions to prioritize crosswalk upgrades, traffic calming, and protected bike lanes.',
    whyItMatters:
      'Well-documented resident feedback helps transportation engineers prioritize dangerous intersections near schools and transit stops.',
    eligibility: [
      'All residents, commuters, parents, and local business owners',
      'School PTAs and neighborhood associations submitting joint letters',
      'Cyclists and pedestrians affected by corridor safety gaps',
    ],
    requirements: [
      'Exact street intersection, lane direction, or nearest address',
      'Clear description of the safety hazard and peak time of day',
      'Optional photo or 311 ticket reference number',
      'Contact details for engineering follow-up notifications',
    ],
    keyPoints: [
      'Consistent 311 issue reports build a data trail for capital safety grants.',
      'Pair photos with exact cross-street landmarks and time-of-day patterns.',
      'Neighborhood letters of support strengthen Department of Transportation proposals.',
    ],
    actions: [
      'Report flickering streetlights or potholes using Government Services.',
      'Submit public comment on the Maple Corridor Safety Plan.',
      'Track your submitted ticket status until resolved.',
    ],
    references: [
      { label: 'U.S. DOT — Complete Streets', agency: 'Dept. of Transportation', url: 'https://www.transportation.gov/mission/health/complete-streets' },
      { label: 'NHTSA — Pedestrian Safety', agency: 'Traffic Safety Admin', url: 'https://www.nhtsa.gov/road-safety/pedestrian-safety' },
      { label: 'Safe Streets for All Grants', agency: 'U.S. DOT', url: 'https://www.transportation.gov/grants/SS4A' },
    ],
    relatedIds: ['exp-4', 'exp-5'],
    illustration: 'transit',
    relatedTab: 'services',
  },
  {
    id: 'exp-4',
    title: 'Organizing a Neighborhood Park Cleanup',
    category: 'Volunteering',
    readTime: '4 min read',
    summary:
      'Coordinate volunteers, reserve park supplies from the city, and record community service hours in just a few steps.',
    introduction:
      'Community-led park cleanups and tree care days bring neighbors together while directly supporting municipal parks departments. With a simple permit or supply request, small block groups can transform neglected green spaces in a single morning.',
    whyItMatters:
      'Clean, welcoming green spaces boost neighborhood health, build social trust, and encourage ongoing municipal investment.',
    eligibility: [
      'Individuals, families, youth groups, schools, and civic clubs',
      'Adult organizer (18+) required to sign park supply loan forms',
      'Groups of 5+ households qualify for free haul-away support',
    ],
    requirements: [
      'Selected park location, date, and estimated volunteer headcount',
      'Signed volunteer liability waiver for minors (when required)',
      'Designated cleanup coordinator contact phone and email',
      'Post-event bag count summary for parks tracking',
    ],
    keyPoints: [
      'Most parks departments provide free gloves, bags, and haul-away pickup.',
      'Two-hour weekend mornings draw the highest family turnout.',
      'Post-event photo logs help qualify your group for spring canopy grants.',
    ],
    actions: [
      'RSVP for the next Canal & Greenway Cleanup.',
      'Reserve a park pavilion if hosting a larger block group.',
      'Record your volunteer hours in CivNote to earn milestones.',
    ],
    references: [
      { label: 'AmeriCorps — Volunteer Hub', agency: 'AmeriCorps', url: 'https://americorps.gov/' },
      { label: 'NPS — Volunteer in Parks', agency: 'National Park Service', url: 'https://www.nps.gov/getinvolved/volunteer.htm' },
      { label: 'EPA — Community Green Spaces', agency: 'Environmental Protection Agency', url: 'https://www.epa.gov/smartgrowth' },
    ],
    relatedIds: ['exp-5', 'exp-3'],
    illustration: 'parks',
    relatedTab: 'participate',
  },
  {
    id: 'exp-5',
    title: 'Community Solar & Clean Energy Grants',
    category: 'Sustainability',
    readTime: '5 min read',
    summary:
      'Explore how city rooftops, libraries, and schools can host shared solar arrays and cut neighborhood energy bills.',
    introduction:
      'Community solar programs allow multiple households — including renters and apartment residents — to benefit from a single shared solar array placed on a school, community center, or municipal depot. Public micro-grants help offset upfront costs and lower neighborhood electricity bills.',
    whyItMatters:
      'Public micro-grants lower emissions while reducing utility costs for community centers and income-qualified households.',
    eligibility: [
      'Homeowners, renters, and small businesses within the utility service area',
      'Schools, libraries, and registered community nonprofits for host sites',
      'Income-qualified households eligible for priority bill credits',
    ],
    requirements: [
      'Recent electric utility account number for bill credit linkage',
      'Proof of municipal residency or host-building authorization',
      'Basic rooftop/site assessment (completed by approved installer)',
      'Application submitted before the annual sustainability grant deadline',
    ],
    keyPoints: [
      'Community solar lets renters subscribe to clean energy without roof access.',
      'Municipal sustainability offices accept resident input on pilot sites.',
      'Combining school and recreation center bids lowers installation cost.',
    ],
    actions: [
      'Vote in the Neighborhood Solar Micro-Grant poll.',
      'Email your State Representative about clean energy incentives.',
      'Bookmark sustainability services for upcoming grant windows.',
    ],
    references: [
      { label: 'DOE — Community Solar Basics', agency: 'U.S. Dept. of Energy', url: 'https://www.energy.gov/eere/solar/community-solar-basics' },
      { label: 'ENERGY STAR — Rebates & Tax Credits', agency: 'U.S. EPA', url: 'https://www.energystar.gov/about/federal-tax-credits' },
      { label: 'EPA — Local Climate Action', agency: 'Environmental Protection Agency', url: 'https://www.epa.gov/statelocalenergy' },
    ],
    relatedIds: ['exp-4', 'exp-1'],
    illustration: 'solar',
    relatedTab: 'participate',
  },
  {
    id: 'exp-6',
    title: 'Public Records & Open Data Requests',
    category: 'Civic Rights',
    readTime: '5 min read',
    summary:
      'How to request city contracts, meeting transcripts, inspection logs, and budget spreadsheets using Freedom of Information tools.',
    introduction:
      'Open records laws give every citizen the right to inspect non-confidential government documents, meeting minutes, vendor contracts, and inspection logs. Clear, well-scoped requests are processed faster and often delivered free in digital format.',
    whyItMatters:
      'Transparent public records empower citizens and journalists to verify how policies are carried out.',
    eligibility: [
      'Any member of the public, researcher, student, or journalist',
      'No requirement to state a personal reason for requesting public data',
      'Non-residents may request federal and most state/local records',
    ],
    requirements: [
      'Specific description of the record, topic, or contract title',
      'Target department or agency holding the documents',
      'Defined date range to speed up retrieval and avoid fees',
      'Preferred delivery format (PDF, CSV, or in-person inspection)',
    ],
    keyPoints: [
      'Keep requests specific with department names and date ranges.',
      'Digital CSV or PDF delivery is usually free of charge.',
      'Track clerk confirmation dates so follow-ups stay on schedule.',
    ],
    actions: [
      'Open the Public Records service guide and check off required details.',
      'Log submitted record requests with a 10-day follow-up reminder.',
      'Share findings with your neighborhood association.',
    ],
    references: [
      { label: 'FOIA.gov — How to File a Request', agency: 'U.S. Dept. of Justice', url: 'https://www.foia.gov/' },
      { label: 'Data.gov — Open Government Data', agency: 'U.S. General Services Admin', url: 'https://data.gov/' },
      { label: 'USA.gov — Government Information', agency: 'U.S. General Services Admin', url: 'https://www.usa.gov/government-information' },
    ],
    relatedIds: ['exp-1', 'exp-2'],
    illustration: 'records',
    relatedTab: 'services',
  },
];
