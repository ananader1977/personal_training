// ---------------------------------------------------------------------
// index.html loads this file. Every entry below appears in the portal.
// To add a video, append a NEW entry at the end of the array with a
// unique id and these fields:
//   department : "Finance" | "Leadership" | "Procurement" | "HR"
//                | "Quality & HSE" | "Business Development" | "IT"
//                | "Facilities Management" | "Property Inspection & Valuation"
//                | "AI News"
//   id prefix  : fin- | lead- | proc- | hr- | qhse- | bd- | it- | fm- | pv- | ai-
//   level      : "Foundation" | "Practitioner" | "Executive"
//   source     : "TED Talk" | "Professional Body" | "Training Academy"
//                | "Industry Expert" | "Regulator"
//   embedUrl   : "https://www.youtube.com/embed/<VIDEO_ID>"
//   publishDate: "YYYY-MM-DD" (date the video was posted to the portal)
//   duration   : "m:ss" or "" if unknown
//   takeaways  : exactly 3 short points
//   format     : optional — "Process" | "On-the-job" (used for Property Inspection & Valuation)
//   videoDate  : optional — "YYYY-MM-DD" the video aired on YouTube (used for AI News)
//   applyIt    : 1 sentence on applying the idea at Al Bonian FM
// Keep valid JavaScript: commas between entries, quotes around text.
// =====================================================================
window.ALBONIAN_MGMT_VIDEOS = [
  {
    "id": "fin-002",
    "title": "Cash Flow Management: Strategy, Forecasting and Liquidity",
    "department": "Finance",
    "topic": "Cash Flow",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "Corporate Finance Institute",
    "publishDate": "2026-10-24",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/8ngZ0zS73lg",
    "isNew": false,
    "summary": "Explains why profit alone does not keep a company solvent, and how forecasting, working capital and scenario planning protect liquidity, using well-known company examples.",
    "takeaways": [
      "Profitable companies can still fail when cash runs out.",
      "Rolling cash forecasts and scenarios expose gaps before they hit.",
      "Working capital discipline (collections, payables, stock) funds growth."
    ],
    "applyIt": "Build a 13-week cash forecast that flags overdue client invoices against upcoming subcontractor and payroll payments."
  },
  {
    "id": "lead-001",
    "title": "How Great Leaders Inspire Action — The Golden Circle",
    "department": "Leadership",
    "topic": "Vision & Purpose",
    "level": "Foundation",
    "source": "TED Talk",
    "channel": "TED (Simon Sinek)",
    "publishDate": "2026-10-24",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/qp0HIF3SfI4",
    "isNew": false,
    "summary": "Simon Sinek's model of why some leaders and organisations inspire people: start with why you do something, then how, then what.",
    "takeaways": [
      "People commit to the purpose behind a decision, not just the decision.",
      "Communicate why → how → what, not the other way round.",
      "A clear purpose makes priorities easier for teams to judge."
    ],
    "applyIt": "Open your next team briefing on a new contract by explaining why it matters to the company before assigning tasks."
  },
  {
    "id": "lead-002",
    "title": "Why Good Leaders Make You Feel Safe",
    "department": "Leadership",
    "topic": "Trust & Culture",
    "level": "Practitioner",
    "source": "TED Talk",
    "channel": "TED (Simon Sinek)",
    "publishDate": "2026-10-24",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/lmyZMtPVodo",
    "isNew": false,
    "summary": "Sinek argues that great leaders create a circle of safety and trust, so people protect each other and the organisation instead of themselves.",
    "takeaways": [
      "Trust grows when people feel their leader has their back.",
      "Leaders eat last: they put the team's interests before their own.",
      "Safety inside the team frees energy for outside challenges."
    ],
    "applyIt": "When a site issue escalates, take the client conversation yourself and debrief the team privately to learn, not blame."
  },
  {
    "id": "lead-003",
    "title": "How to Turn a Group of Strangers into a Team",
    "department": "Leadership",
    "topic": "Teamwork",
    "level": "Executive",
    "source": "TED Talk",
    "channel": "TED (Amy Edmondson)",
    "publishDate": "2026-10-24",
    "duration": "13:07",
    "embedUrl": "https://www.youtube.com/embed/3boKz0Exros",
    "isNew": false,
    "summary": "Harvard professor Amy Edmondson explains how people who have never worked together can team up fast on urgent, unfamiliar problems, drawing on the 2010 Chilean mine rescue.",
    "takeaways": [
      "Teaming is a skill: situational humility, curiosity and fast learning.",
      "Psychological safety lets people speak up early with problems.",
      "Leaders frame the challenge and keep the group adaptive."
    ],
    "applyIt": "At mobilisation of a new site, run a short kick-off where every trade lead states one risk they see before work starts."
  },
  {
    "id": "proc-002",
    "title": "8 Supplier Relationship Management Tactics",
    "department": "Procurement",
    "topic": "Supplier Management",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "Procurement Tactics",
    "publishDate": "2026-10-24",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/tKez1btVrPo",
    "isNew": false,
    "summary": "Eight practical SRM strategies, from segmenting suppliers with the Kraljic Matrix to contract standards, performance tracking, audits and knowing when to exit a supplier.",
    "takeaways": [
      "Segment suppliers so effort matches spend and risk.",
      "Track supplier performance against agreed measures.",
      "Plan audits and exit routes before a supplier fails."
    ],
    "applyIt": "Score your top subcontractors quarterly on response time, quality and cost, and review the bottom two with them."
  },
  {
    "id": "hr-001",
    "title": "Human Resource Management Explained",
    "department": "HR",
    "topic": "HR Fundamentals",
    "level": "Foundation",
    "source": "Training Academy",
    "channel": "AIHR - Academy to Innovate HR",
    "publishDate": "2026-10-24",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/aPEUKLxxh_k",
    "isNew": false,
    "summary": "An overview of what HRM is, how it developed, its core activities and how it contributes to business performance and future trends.",
    "takeaways": [
      "HRM covers the full employee cycle: hire, develop, retain, exit.",
      "Good HR practice links people decisions to business results.",
      "HR is shifting from administration to strategic partnership."
    ],
    "applyIt": "Map one department's employee journey from offer letter to first-90-day review and note where new hires drop off."
  },
  {
    "id": "hr-002",
    "title": "The Puzzle of Motivation",
    "department": "HR",
    "topic": "Motivation & Engagement",
    "level": "Practitioner",
    "source": "TED Talk",
    "channel": "TED (Dan Pink)",
    "publishDate": "2026-10-24",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/rrkrvAUbU9Y",
    "isNew": false,
    "summary": "Dan Pink examines why traditional rewards often fail to motivate people for complex work, and proposes autonomy, mastery and purpose instead.",
    "takeaways": [
      "If-then rewards work for simple tasks but can hurt creative work.",
      "Autonomy, mastery and purpose drive lasting motivation.",
      "Design roles so people own outcomes, not just tasks."
    ],
    "applyIt": "Give supervisors ownership of a site KPI and let them choose how to improve it, then recognise the result publicly."
  },
  {
    "id": "qhse-001",
    "title": "What is ISO 9001? Explained in 5 Minutes",
    "department": "Quality & HSE",
    "topic": "Quality Management",
    "level": "Foundation",
    "source": "Training Academy",
    "channel": "The Knowledge Academy",
    "publishDate": "2026-10-24",
    "duration": "5:41",
    "embedUrl": "https://www.youtube.com/embed/kRvaXGWz4iY",
    "isNew": false,
    "summary": "Introduces ISO 9001 as the international quality management framework: its history, seven quality principles and the operational benefits for businesses that adopt it.",
    "takeaways": [
      "ISO 9001 rests on seven quality management principles.",
      "Customer focus and process approach sit at the core.",
      "Certification builds client trust and consistent operations."
    ],
    "applyIt": "Pick one recurring client complaint and trace it through your process map to find the step that needs a control."
  },
  {
    "id": "qhse-002",
    "title": "Health and Safety Risk Assessment and Management",
    "department": "Quality & HSE",
    "topic": "Risk Assessment",
    "level": "Foundation",
    "source": "Regulator",
    "channel": "Health and Safety Executive (UK)",
    "publishDate": "2026-10-24",
    "duration": "2:29",
    "embedUrl": "https://www.youtube.com/embed/xyANahuhGs0",
    "isNew": false,
    "summary": "An animated guide from the UK HSE on the steps employers take to protect workers: identify hazards, assess the risks and control them.",
    "takeaways": [
      "Identify hazards before deciding on controls.",
      "Assess who could be harmed and how badly.",
      "Record findings and review them when work changes."
    ],
    "applyIt": "Check that every high-risk activity on your sites (work at height, hot work, confined space) has a current, signed risk assessment."
  },
  {
    "id": "bd-002",
    "title": "The Walk from \"No\" to \"Yes\" — Negotiation",
    "department": "Business Development",
    "topic": "Negotiation",
    "level": "Executive",
    "source": "TED Talk",
    "channel": "TED (William Ury)",
    "publishDate": "2026-10-24",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/Hc6yi_FtoNo",
    "isNew": false,
    "summary": "William Ury, co-author of Getting to Yes, shares a simple but demanding approach to reaching agreement in even the most contentious situations.",
    "takeaways": [
      "Step back to see the wider context before reacting.",
      "Focus on underlying interests, not stated positions.",
      "Involve third parties to widen the options."
    ],
    "applyIt": "Before your next contract renewal or deduction dispute, write down the client's underlying interests, not just their demands."
  },
  {
    "id": "fin-004",
    "title": "Cash Flow Forecasting: Short-Term, 13-Week and Long-Term",
    "department": "Finance",
    "topic": "Cash Flow",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "Corporate Finance Institute",
    "publishDate": "2026-10-24",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/dUEDS4w3p28",
    "isNew": false,
    "summary": "Explains how profit, EBITDA and cash differ, and how short-term, 13-week and long-range cash forecasts reveal timing gaps and funding needs before a liquidity crunch.",
    "takeaways": [
      "Profit and EBITDA are not cash in the bank.",
      "A 13-week forecast exposes near-term timing gaps.",
      "Long-range forecasts show future funding needs early."
    ],
    "applyIt": "Add a weekly cash line to the management meeting showing expected collections against payroll and supplier payments for the next 13 weeks."
  },
  {
    "id": "fin-005",
    "title": "Working Capital Management: Optimising Liquidity",
    "department": "Finance",
    "topic": "Working Capital",
    "level": "Executive",
    "source": "Professional Body",
    "channel": "Corporate Finance Institute",
    "publishDate": "2026-10-24",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/Z2iSy4nnYZI",
    "isNew": false,
    "summary": "Covers the cash conversion cycle and practical working-capital strategies such as tighter receivable terms, centralised treasury and stress testing, with examples from large companies.",
    "takeaways": [
      "The cash conversion cycle shows how long cash is tied up.",
      "Faster collections free cash without new borrowing.",
      "Stress-test liquidity before it is needed."
    ],
    "applyIt": "Measure days sales outstanding per major client and agree a collection target for the three slowest payers."
  },
  {
    "id": "lead-004",
    "title": "Everyday Leadership",
    "department": "Leadership",
    "topic": "Leadership Mindset",
    "level": "Foundation",
    "source": "TED Talk",
    "channel": "TED-Ed (Drew Dudley)",
    "publishDate": "2026-10-24",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/uAy6EawKKME",
    "isNew": false,
    "summary": "Drew Dudley argues that leadership is found in small, everyday acts that change someone's day, not only in grand achievements.",
    "takeaways": [
      "Small acts of leadership happen every day.",
      "People often don't know the impact they had on others.",
      "Recognising others' impact builds a leadership culture."
    ],
    "applyIt": "Ask each supervisor to recognise one team member's specific contribution in the weekly site meeting."
  },
  {
    "id": "lead-005",
    "title": "Delegating: Why It Matters for Managers",
    "department": "Leadership",
    "topic": "Delegation",
    "level": "Foundation",
    "source": "Professional Body",
    "channel": "Harvard Business Impact",
    "publishDate": "2026-10-24",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/i41cFYIMQlw",
    "isNew": false,
    "summary": "Introduces why delegation is essential to management, and how to assess a task, match it to an employee's skills and support them to completion.",
    "takeaways": [
      "Delegation is a core management skill, not a favour.",
      "Match the task to the person's skills and growth goals.",
      "Stay available for support without taking the work back."
    ],
    "applyIt": "List three recurring tasks you still do yourself each week and hand one over to a direct report with a clear deadline."
  },
  {
    "id": "lead-006",
    "title": "How to Delegate When You Can't Let Go",
    "department": "Leadership",
    "topic": "Delegation",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "David Burkus",
    "publishDate": "2026-10-24",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/UkLyv5Juq68",
    "isNew": false,
    "summary": "Common delegation mistakes such as hovering or handing off tasks without ownership, and fixes like matching responsibility to readiness, setting checkpoints and sharing real authority.",
    "takeaways": [
      "Delegate ownership of outcomes, not just tasks.",
      "Set checkpoints instead of hovering.",
      "Give authority to make decisions along with the work."
    ],
    "applyIt": "When assigning a new site mobilisation, agree two checkpoints and let the site lead decide everything in between."
  },
  {
    "id": "lead-007",
    "title": "How to Give Feedback, Especially When You're Dreading It",
    "department": "Leadership",
    "topic": "Feedback",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "Harvard Business Review",
    "publishDate": "2026-10-24",
    "duration": "10:54",
    "embedUrl": "https://www.youtube.com/embed/jhtwqK3iOV8",
    "isNew": false,
    "summary": "HBR's guide to delivering critical feedback with empathy and clarity: common mistakes, a simple recipe, handling disagreement and practising difficult conversations.",
    "takeaways": [
      "Prepare the message; don't improvise hard feedback.",
      "Be specific about behaviour and its impact.",
      "Invite the other person's view and agree next steps."
    ],
    "applyIt": "Before your next performance conversation, write down one specific example and the impact it had on the client or team."
  },
  {
    "id": "proc-005",
    "title": "Procurement Contracting: Commercial, Legal and Risk",
    "department": "Procurement",
    "topic": "Contract Management",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "Professor Simon Croom",
    "publishDate": "2026-10-24",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/3VorbAZu2cU",
    "isNew": false,
    "summary": "Covers the full contract lifecycle from pre-award and scope design to performance monitoring, disputes, amendments and close-out, balancing commercial and legal goals.",
    "takeaways": [
      "Contract value is won or lost in the scope of work.",
      "Monitor performance during the contract, not only at renewal.",
      "The contract manager coordinates procurement, legal, finance and operations."
    ],
    "applyIt": "Assign a named owner for each major subcontract and review their scope, KPIs and variations quarterly."
  },
  {
    "id": "qhse-006",
    "title": "The ISO 9001 Internal Audit Process",
    "department": "Quality & HSE",
    "topic": "Audits",
    "level": "Executive",
    "source": "Professional Body",
    "channel": "PECB",
    "publishDate": "2026-10-24",
    "duration": "1:11:39",
    "embedUrl": "https://www.youtube.com/embed/18Fua7om8OA",
    "isNew": false,
    "summary": "A webinar on planning and carrying out ISO 9001 internal audits, why they matter and what an internal audit programme must include.",
    "takeaways": [
      "Internal audits test whether the system works in practice.",
      "Plan an audit programme based on risk and past results.",
      "Follow up findings until corrective actions are verified."
    ],
    "applyIt": "Set a risk-based internal audit plan for next year that covers every contract at least once."
  },
  {
    "id": "bd-003",
    "title": "How to Write a Winning Tender",
    "department": "Business Development",
    "topic": "Tenders & Proposals",
    "level": "Foundation",
    "source": "Industry Expert",
    "channel": "The Bid Expert",
    "publishDate": "2026-10-24",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/MBBrEBWxdVk",
    "isNew": false,
    "summary": "A six-step approach to tender responses that stand out: understand the client, follow instructions, involve the team, show capability, review and submit on time.",
    "takeaways": [
      "Understand the client's real needs before writing.",
      "Follow the tender instructions exactly.",
      "Review the full submission before it goes out."
    ],
    "applyIt": "Introduce a bid/no-bid checklist and a final compliance review for every FM tender."
  },
  {
    "id": "bd-004",
    "title": "Introduction to Tender Writing",
    "department": "Business Development",
    "topic": "Tenders & Proposals",
    "level": "Practitioner",
    "source": "Regulator",
    "channel": "business.gov.au",
    "publishDate": "2026-10-24",
    "duration": "1:21:46",
    "embedUrl": "https://www.youtube.com/embed/9xT9F5_KSDQ",
    "isNew": false,
    "summary": "A government-run session on preparing tender submissions that are more likely to succeed, with tested methods to improve win rates.",
    "takeaways": [
      "Read evaluation criteria first and answer to them.",
      "Give evidence, not claims, for each capability.",
      "Learn from debriefs on lost bids."
    ],
    "applyIt": "Request a debrief on the last two lost tenders and log the lessons for the BD team."
  },
  {
    "id": "bd-005",
    "title": "Negotiate Better Deals Without Burning Bridges",
    "department": "Business Development",
    "topic": "Negotiation",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "Behind the Brand (Chris Voss)",
    "publishDate": "2026-10-24",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/7_VpQawHawo",
    "isNew": false,
    "summary": "Former FBI negotiator Chris Voss on collaborative negotiation, spotting when you are only being used for price comparison, and building lasting client relationships.",
    "takeaways": [
      "Treat negotiation as collaboration, not a fight.",
      "Ask the client why they chose to talk to you.",
      "Spot when you're only a benchmark quote."
    ],
    "applyIt": "Before pricing the next quotation, ask the client what made them invite Al Bonian and what success looks like to them."
  },
  {
    "id": "bd-006",
    "title": "The Four Components of Strategic Account Management",
    "department": "Business Development",
    "topic": "Key Account Management",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "Drift (Greg Callahan, Bain & Company)",
    "publishDate": "2026-10-24",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/Ec2UspaZHSg",
    "isNew": false,
    "summary": "A Bain partner outlines four keys to strategic account management: choosing focus accounts, setting a cadence, developing plays and keeping it simple.",
    "takeaways": [
      "Focus effort on the accounts with most potential.",
      "Set a regular cadence of contact and review.",
      "Develop repeatable plays to grow each account."
    ],
    "applyIt": "Pick your top five clients and agree a quarterly review meeting and growth plan for each."
  },
  {
    "id": "bd-007",
    "title": "How to Make Key Account Management Work",
    "department": "Business Development",
    "topic": "Key Account Management",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "Account Management Secrets (AMplify)",
    "publishDate": "2026-10-24",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/wXOy82cSgcg",
    "isNew": false,
    "summary": "Why key account programmes fail when treated as ordinary sales, and how to study a client's strategy, segment accounts and reach senior decision-makers.",
    "takeaways": [
      "Key accounts need a long-term business plan, not a sales push.",
      "Understand the client's strategy and financial priorities.",
      "Secure executive sponsorship inside your own company."
    ],
    "applyIt": "Assign a senior executive sponsor to each of the top clients and meet their leadership at least twice a year."
  },
  {
    "id": "it-001",
    "title": "What Is ITIL? IT Service Management Explained",
    "department": "IT",
    "topic": "IT Service Management",
    "level": "Foundation",
    "source": "Training Academy",
    "channel": "The Knowledge Academy",
    "publishDate": "2026-10-24",
    "duration": "3:48",
    "embedUrl": "https://www.youtube.com/embed/Md0c86PnhXo",
    "isNew": false,
    "summary": "A beginner's introduction to ITIL, the framework for running IT services that meet business needs, covering the Service Value System and the Four Dimensions Model.",
    "takeaways": [
      "ITIL treats IT as a service delivered to the business.",
      "The Service Value System links IT activity to business value.",
      "Clear processes make IT support predictable and measurable."
    ],
    "applyIt": "Set up a simple IT ticket log with priority levels and target response times for head-office and site users."
  },
  {
    "id": "it-002",
    "title": "Zero Trust Security Explained",
    "department": "IT",
    "topic": "Cybersecurity",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "IBM Technology",
    "publishDate": "2026-10-24",
    "duration": "3:42",
    "embedUrl": "https://www.youtube.com/embed/yn6CPQ9RioA",
    "isNew": false,
    "summary": "IBM explains the zero trust model: treat every user, device and connection as untrusted and verify each one continuously, supported by integrated security tools.",
    "takeaways": [
      "Never trust by default; always verify.",
      "Grant users only the access they need.",
      "Integrated tools give a clearer view of threats."
    ],
    "applyIt": "Review who has admin access to email, finance and CAFM systems and remove any rights that aren't needed."
  },
  {
    "id": "it-003",
    "title": "What Is a CMMS?",
    "department": "IT",
    "topic": "FM Technology",
    "level": "Foundation",
    "source": "Industry Expert",
    "channel": "Facilio",
    "publishDate": "2026-10-24",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/GqNbuwfLkzc",
    "isNew": false,
    "summary": "A short explainer on computerised maintenance management systems: tracking work orders, assets and spare parts in one place, and using preventive schedules and building data to cut breakdowns.",
    "takeaways": [
      "A CMMS puts work orders, assets and spares in one system.",
      "Preventive schedules reduce reactive breakdowns.",
      "Connected data supports better maintenance decisions."
    ],
    "applyIt": "Check that every asset on your top contracts is registered in the system with a preventive maintenance schedule attached."
  },
  {
    "id": "it-004",
    "title": "How CAFM Software Transforms Facility Management",
    "department": "IT",
    "topic": "FM Technology",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "UpKeep",
    "publishDate": "2026-10-24",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/j7-maM24CmY",
    "isNew": false,
    "summary": "Introduces computer-aided facilities management software, its core modules such as space, asset and building administration, and how CAFM compares with CMMS and IWMS.",
    "takeaways": [
      "CAFM covers space, assets and building administration.",
      "CAFM, CMMS and IWMS solve different problems.",
      "Configure the system around your real workflows."
    ],
    "applyIt": "Map which FM workflows still run on paper or spreadsheets and rank them for moving into the CAFM/Zoho system."
  },
  {
    "id": "it-005",
    "title": "Introduction to AI for Leaders",
    "department": "IT",
    "topic": "Artificial Intelligence",
    "level": "Executive",
    "source": "Professional Body",
    "channel": "HBS Online",
    "publishDate": "2026-10-24",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/9qkeU03QYjw",
    "isNew": false,
    "summary": "Harvard Business School Online on leading AI transformation responsibly and at scale: rethinking systems, empowering teams, setting an AI strategy and overcoming cultural barriers.",
    "takeaways": [
      "AI value comes from redesigning work, not just adding tools.",
      "Leaders set the strategy and the ethical guardrails.",
      "Culture and structure decide whether AI scales."
    ],
    "applyIt": "Pick one repetitive back-office process (e.g. report preparation or ticket triage) and pilot an AI tool on it for one month with clear success measures."
  },
  {
    "id": "fin-007",
    "title": "Margins Explained: EBITDA, EBIT and What They Really Tell You",
    "department": "Finance",
    "topic": "Financial KPIs",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "CNBC-TV18",
    "publishDate": "2026-10-25",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/1a2QxbHhTzk",
    "isNew": false,
    "summary": "Walks through the layers of profit margin, from gross margin to EBITDA, EBIT and net profit, and what each reveals about pricing power, cost control and efficiency.",
    "takeaways": [
      "Gross margin shows how well pricing covers direct costs",
      "EBITDA and EBIT separate operating performance from financing and accounting effects",
      "Track margin trends over time, not just one-off figures"
    ],
    "applyIt": "Report gross margin and EBITDA per maintenance contract monthly so managers can spot contracts where labour or subcontractor costs are eroding profit."
  },
  {
    "id": "lead-008",
    "title": "Kotter's 8 Steps for Leading Change",
    "department": "Leadership",
    "topic": "Change Management",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "Kotter",
    "publishDate": "2026-10-25",
    "duration": "4:21",
    "embedUrl": "https://www.youtube.com/embed/SGYmPMcgDPg",
    "isNew": false,
    "summary": "Kotter's head of research explains John Kotter's eight-step model for leading organisational change and how it has evolved into a more agile set of accelerators.",
    "takeaways": [
      "Create a sense of urgency before launching change",
      "Build a guiding coalition to generate momentum",
      "Anchor new ways of working in the culture so they last"
    ],
    "applyIt": "Use the eight steps to plan a company-wide rollout such as a new CAFM workflow, starting with a clear case for urgency and a coalition of site and office leaders."
  },
  {
    "id": "qhse-007",
    "title": "What Is ISO 45001 and How Does It Help Businesses?",
    "department": "Quality & HSE",
    "topic": "ISO 45001",
    "level": "Executive",
    "source": "Training Academy",
    "channel": "Citation ISO Certification",
    "publishDate": "2026-10-25",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/jzZuKptPUMo",
    "isNew": false,
    "summary": "An explainer on the aims of ISO 45001:2018 and the business benefits of adopting an occupational health and safety management system.",
    "takeaways": [
      "ISO 45001 gives a recognised framework for managing OH&S risk",
      "Top management leadership and worker participation are central to the standard",
      "Certification can strengthen tenders and client confidence"
    ],
    "applyIt": "Use ISO 45001 as the backbone of the HSE system so leadership commitments, risk controls and site performance can be evidenced to government and property clients."
  },
  {
    "id": "bd-008",
    "title": "Sales Pipeline Management",
    "department": "Business Development",
    "topic": "CRM Pipelines",
    "level": "Foundation",
    "source": "Industry Expert",
    "channel": "Zoho CRM",
    "publishDate": "2026-10-25",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/95inJDS5u0s",
    "isNew": false,
    "summary": "Defines a sales pipeline as the sequence of stages a deal moves through from first lead assessment to close, and explains how to set up and track those stages.",
    "takeaways": [
      "Define clear stages that match how your deals actually progress",
      "Track how many deals sit at each stage and how long they stay",
      "Use pipeline data to forecast revenue and focus effort"
    ],
    "applyIt": "Map Al Bonian FM tender and enquiry stages into a Zoho pipeline so BD can see every opportunity, from site visit to award, in one view."
  },
  {
    "id": "it-006",
    "title": "Disaster Recovery vs. Backup: What is the Difference?",
    "department": "IT",
    "topic": "Backup & Business Continuity",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "IBM Technology",
    "publishDate": "2026-10-25",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/07EHsPuKXc0",
    "isNew": false,
    "summary": "An IBM Cloud specialist compares backup and disaster recovery, explaining how they differ and how each supports a business continuity plan.",
    "takeaways": [
      "Backups protect data; disaster recovery restores whole services",
      "Set recovery time and recovery point objectives for key systems",
      "Test restores regularly rather than assuming they work"
    ],
    "applyIt": "Define recovery targets for the CAFM system and Zoho Creator apps and test a restore so work orders can continue if a system fails."
  },
  {
    "id": "fm-001",
    "title": "What Is SFG20?",
    "department": "Facilities Management",
    "topic": "SFG20",
    "level": "Foundation",
    "source": "Professional Body",
    "channel": "SFG20",
    "publishDate": "2026-10-25",
    "duration": "2:59",
    "embedUrl": "https://www.youtube.com/embed/KIQdwKkg2V0",
    "isNew": false,
    "summary": "Introduces SFG20, the maintenance standard that sets which building maintenance tasks are needed, the skills they require and how often they should be done.",
    "takeaways": [
      "SFG20 defines what to maintain, who does it and how often.",
      "Standard schedules help keep buildings compliant and safe.",
      "Right-sizing tasks avoids over- and under-maintenance."
    ],
    "applyIt": "Compare the PPM schedule of one major contract against SFG20 frequencies and flag any tasks done too often or not at all."
  },
  {
    "id": "fm-002",
    "title": "The SFG20 Colour Coding System",
    "department": "Facilities Management",
    "topic": "SFG20",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "SFG20",
    "publishDate": "2026-10-25",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/tA6CsoTc0a4",
    "isNew": false,
    "summary": "How SFG20's red, amber and green codes classify maintenance tasks, with red for statutory and critical work, and how to use them to prioritise and prove compliance.",
    "takeaways": [
      "Red tasks are statutory or safety-critical: never skip them.",
      "Amber and green tasks can be planned around budget and use.",
      "Colour codes make compliance easy to report to clients."
    ],
    "applyIt": "Tag every PPM task in the CAFM system with its SFG20 colour and report red-task completion to clients monthly."
  },
  {
    "id": "fm-003",
    "title": "SFG20: The Engine of Modern Facilities Management",
    "department": "Facilities Management",
    "topic": "SFG20",
    "level": "Executive",
    "source": "Professional Body",
    "channel": "SFG20",
    "publishDate": "2026-10-25",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/ol3bFkbWuFU",
    "isNew": false,
    "summary": "How SFG20 underpins planned preventive maintenance to cut costs, meet legislation and keep buildings safe, and how the Facilities-iQ platform delivers the schedules.",
    "takeaways": [
      "A recognised standard strengthens FM tenders and contracts.",
      "Standardised schedules make pricing and resourcing predictable.",
      "Compliance evidence protects both client and contractor."
    ],
    "applyIt": "Reference SFG20-aligned schedules in the next FM tender to show compliance and justify the PPM price."
  },
  {
    "id": "fm-006",
    "title": "Vibration Analysis for Predictive Maintenance",
    "department": "Facilities Management",
    "topic": "Predictive Maintenance",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "UpKeep",
    "publishDate": "2026-10-25",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/VfO3EvE3asc",
    "isNew": false,
    "summary": "How vibration sensors and analysis support predictive maintenance on rotating equipment such as bearings, motors, pumps, fans and compressors, with case studies.",
    "takeaways": [
      "Vibration reveals imbalance, misalignment and bearing wear.",
      "Trend data matters more than a single reading.",
      "Start with the assets whose failure costs most."
    ],
    "applyIt": "Pilot wireless vibration sensors on the chilled-water pumps of one large site and compare failures against last year."
  },
  {
    "id": "fm-007",
    "title": "RCM vs Preventive vs Predictive Maintenance",
    "department": "Facilities Management",
    "topic": "Maintenance Strategy",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "Verdantis",
    "publishDate": "2026-10-25",
    "duration": "3:29",
    "embedUrl": "https://www.youtube.com/embed/S8l56GRFEi8",
    "isNew": false,
    "summary": "Compares scheduled preventive, condition-based predictive and reliability-centred maintenance on cost, complexity and risk, with a simple framework for choosing between them.",
    "takeaways": [
      "Not every asset needs the same strategy.",
      "RCM decides which strategy fits each asset.",
      "Match maintenance effort to the risk of failure."
    ],
    "applyIt": "Classify each contract's assets as run-to-fail, preventive or predictive based on criticality, and adjust the PPM plan."
  },
  {
    "id": "fm-008",
    "title": "Preventive vs Reliability-Centred Maintenance",
    "department": "Facilities Management",
    "topic": "Maintenance Strategy",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "UpKeep",
    "publishDate": "2026-10-25",
    "duration": "5:19",
    "embedUrl": "https://www.youtube.com/embed/EaXJF89TQqQ",
    "isNew": false,
    "summary": "Compares preventive and reliability-centred maintenance: definitions, implementation steps, costs, benefits, drawbacks and the resources each needs.",
    "takeaways": [
      "Preventive maintenance is simple but can over-maintain.",
      "RCM focuses effort on functions that matter most.",
      "RCM needs data, skills and management commitment."
    ],
    "applyIt": "Run an RCM-style review on the chiller plant of your largest contract and present the cost-risk trade-offs to the client."
  },
  {
    "id": "fm-009",
    "title": "What Is a BMS? Building Management Systems",
    "department": "Facilities Management",
    "topic": "Building Systems",
    "level": "Foundation",
    "source": "Industry Expert",
    "channel": "eFIXX",
    "publishDate": "2026-10-25",
    "duration": "6:26",
    "embedUrl": "https://www.youtube.com/embed/8WWRJbhm5hU",
    "isNew": false,
    "summary": "Explains how a building management system monitors and controls temperature, lighting, airflow and energy, and its three levels: field devices, controllers and management software.",
    "takeaways": [
      "A BMS has field, automation and management levels.",
      "BMS data shows how plant is actually running.",
      "Alarms and trends support faster, smarter response."
    ],
    "applyIt": "Agree BMS alarm escalation rules with each client so critical alarms automatically raise a work order."
  },
  {
    "id": "fm-010",
    "title": "Maintenance Backlog Management",
    "department": "Facilities Management",
    "topic": "Operations Management",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "ManWinWin",
    "publishDate": "2026-10-25",
    "duration": "8:43",
    "embedUrl": "https://www.youtube.com/embed/jYnv9SV_H9Q",
    "isNew": false,
    "summary": "Treats a growing maintenance backlog as a sign of lost control and shows how to reduce it with KPIs, structured clean-up and better CMMS practice.",
    "takeaways": [
      "Backlog shows whether the team is in control.",
      "Measure backlog in weeks of work, not ticket count.",
      "Close or cancel outdated work orders regularly."
    ],
    "applyIt": "Report open reactive and PPM work orders per contract in weeks of labour at every monthly operations review."
  },
  {
    "id": "fm-011",
    "title": "Asset Lifecycle Management",
    "department": "Facilities Management",
    "topic": "Asset Management",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "Limble",
    "publishDate": "2026-10-25",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/7cQlAWJuaCA",
    "isNew": false,
    "summary": "How tracking equipment usage and performance history guides maintenance decisions across an asset's life, from acquisition to disposal, to lower total cost of ownership.",
    "takeaways": [
      "Manage assets from purchase to disposal, not just repair.",
      "Performance history shows when to repair or replace.",
      "Lifecycle planning lowers total cost of ownership."
    ],
    "applyIt": "Build a 5-year replacement forecast for major plant on key contracts and share it with clients as a value-add."
  },
  {
    "id": "fm-012",
    "title": "ISO 55000 Explained: Asset Management",
    "department": "Facilities Management",
    "topic": "Asset Management",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "UpKeep",
    "publishDate": "2026-10-25",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/eFHq7HjU-Ew",
    "isNew": false,
    "summary": "Introduces the ISO 55000 asset management standards, the differences between 55000, 55001 and 55002, and how an asset management system and CMMS support compliance.",
    "takeaways": [
      "ISO 55000 links asset decisions to business goals.",
      "55001 sets the requirements for an asset management system.",
      "A CMMS provides the data the standard relies on."
    ],
    "applyIt": "Assess the company's asset register and maintenance data against ISO 55001 as a step toward stronger government tenders."
  },
  {
    "id": "pv-001",
    "title": "What a Building Condition Survey Involves",
    "department": "Property Inspection & Valuation",
    "topic": "Condition Surveys",
    "format": "Process",
    "level": "Foundation",
    "source": "Professional Body",
    "channel": "London Building Surveyors",
    "publishDate": "2026-10-25",
    "duration": "2:19",
    "embedUrl": "https://www.youtube.com/embed/y-o7DAH-uNo",
    "isNew": false,
    "summary": "A RICS chartered surveyor explains what a building condition inspection covers, so clients and new inspectors know what the process involves.",
    "takeaways": [
      "A condition survey records the state of each building element.",
      "Findings are rated by condition and urgency.",
      "The report guides repair budgets and priorities."
    ],
    "applyIt": "Use a standard condition-survey template (element, condition rating, action, cost) for every new FM contract mobilisation."
  },
  {
    "id": "pv-002",
    "title": "RICS Home Survey Levels Explained",
    "department": "Property Inspection & Valuation",
    "topic": "Survey Standards",
    "format": "Process",
    "level": "Foundation",
    "source": "Professional Body",
    "channel": "bValued (Arthur Bletchly)",
    "publishDate": "2026-10-25",
    "duration": "18:00",
    "embedUrl": "https://www.youtube.com/embed/kxOfw77EBeE",
    "isNew": false,
    "summary": "Explains the RICS Home Survey Standard, comparing the Level 1 Condition Report and Level 2 survey, with or without a valuation.",
    "takeaways": [
      "Survey level should match the client's need and risk.",
      "Each level sets what is and isn't inspected.",
      "Be clear on scope before quoting a survey."
    ],
    "applyIt": "Define three inspection service levels (basic, standard, detailed) with clear scope for Al Bonian's inspection clients."
  },
  {
    "id": "pv-003",
    "title": "Commercial Property Inspection: The Preliminary Walkthrough",
    "department": "Property Inspection & Valuation",
    "topic": "Inspection Process",
    "format": "Process",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "CCPIA",
    "publishDate": "2026-10-25",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/-JuAXaLQ4z4",
    "isNew": false,
    "summary": "Shows how to carry out the preliminary walkthrough, the first stage of a commercial property inspection, as a step-by-step process.",
    "takeaways": [
      "Start with a full walkthrough before detailed checks.",
      "Note access, hazards and areas needing specialists.",
      "The walkthrough shapes the inspection plan."
    ],
    "applyIt": "Add a 30-minute preliminary walkthrough step to every commercial inspection before the detailed MEP checks begin."
  },
  {
    "id": "pv-006",
    "title": "Cap Rate in Commercial Real Estate",
    "department": "Property Inspection & Valuation",
    "topic": "Income Valuation",
    "format": "Process",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "Ryan O'Connell, CFA",
    "publishDate": "2026-10-25",
    "duration": "4:59",
    "embedUrl": "https://www.youtube.com/embed/CUjnjXzhdUQ",
    "isNew": false,
    "summary": "Defines the capitalisation rate, how to calculate net operating income and how cap rate links income to property value, with a worked example.",
    "takeaways": [
      "Value = net operating income ÷ cap rate.",
      "NOI excludes financing costs.",
      "Higher risk usually means a higher cap rate."
    ],
    "applyIt": "Show clients how lower FM operating costs raise NOI and therefore the capital value of their building."
  },
  {
    "id": "pv-007",
    "title": "RICS Red Book Valuation with a Savills Director",
    "department": "Property Inspection & Valuation",
    "topic": "Valuation Standards",
    "format": "Process",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "Your Success Podcast (Ian Fowler, Savills)",
    "publishDate": "2026-10-25",
    "duration": "9:55",
    "embedUrl": "https://www.youtube.com/embed/HBvOQ-aznMg",
    "isNew": false,
    "summary": "A Savills director explains how a professional valuation is carried out under the RICS Red Book standard.",
    "takeaways": [
      "Red Book valuations follow strict RICS standards.",
      "Lenders and courts rely on them for consistency.",
      "Valuer independence and evidence are essential."
    ],
    "applyIt": "Reference RICS Red Book standards when partnering with valuers on client asset reports to strengthen credibility."
  },
  {
    "id": "pv-008",
    "title": "Preparing for a Dilapidations Survey",
    "department": "Property Inspection & Valuation",
    "topic": "Dilapidations",
    "format": "Process",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "Harrison Clarke Chartered Surveyors",
    "publishDate": "2026-10-25",
    "duration": "4:21",
    "embedUrl": "https://www.youtube.com/embed/kf2P7vVSOHE",
    "isNew": false,
    "summary": "Guides landlords through preparing for a dilapidations claim at lease end: reviewing lease obligations, appointing a surveyor and mitigating loss.",
    "takeaways": [
      "Read the lease repair obligations first.",
      "Record condition at lease start and end.",
      "Early communication speeds settlement."
    ],
    "applyIt": "Offer landlord clients a photographic condition record at tenant move-in and move-out as an FM service."
  },
  {
    "id": "pv-010",
    "title": "Performing a Home Inspection (InterNACHI)",
    "department": "Property Inspection & Valuation",
    "topic": "Residential Inspection",
    "format": "On-the-job",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "InterNACHI (Jeremiah Wheelersburg, CPI)",
    "publishDate": "2026-10-25",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/IXsl0b2JZPQ",
    "isNew": false,
    "summary": "Follows a certified inspector through a real house inspection under InterNACHI standards, showing how defects are identified and what to do when found.",
    "takeaways": [
      "Follow a fixed sequence so nothing is missed.",
      "Inspect against a published standard of practice.",
      "Report defects clearly with recommended action."
    ],
    "applyIt": "Have new inspectors shadow a senior inspector on three villa inspections using the same room-by-room sequence."
  },
  {
    "id": "pv-011",
    "title": "Commercial Property Inspection Training",
    "department": "Property Inspection & Valuation",
    "topic": "Commercial Inspection",
    "format": "On-the-job",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "InterNACHI (Dillon Winiecki, CPI)",
    "publishDate": "2026-10-25",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/U6fJKaqjBMQ",
    "isNew": false,
    "summary": "A training class where a certified commercial inspector teaches how commercial property inspections are carried out in practice.",
    "takeaways": [
      "Commercial inspections cover more systems and specialists.",
      "Agree scope and access with the client first.",
      "Coordinate MEP, roof and life-safety checks."
    ],
    "applyIt": "Create a commercial inspection scope template covering MEP, fire, roof, façade and lifts for building-owner clients."
  },
  {
    "id": "pv-012",
    "title": "Infrared Cameras and Moisture Meters for Leak Detection",
    "department": "Property Inspection & Valuation",
    "topic": "Inspection Tools",
    "format": "On-the-job",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "Ben Gromicko (Peter Hopkins, United Infrared)",
    "publishDate": "2026-10-25",
    "duration": "35:41",
    "embedUrl": "https://www.youtube.com/embed/sP5SkBhFCIs",
    "isNew": false,
    "summary": "A practical demonstration of using infrared cameras together with moisture meters to investigate moisture problems and find leaks.",
    "takeaways": [
      "Thermal images show patterns, not proof of moisture.",
      "Confirm suspected moisture with a moisture meter.",
      "Use both tools together for reliable findings."
    ],
    "applyIt": "Equip inspection teams with a thermal camera and moisture meter, and require meter confirmation for every reported leak."
  },
  {
    "id": "pv-013",
    "title": "Thermal Imaging During a Building Survey",
    "department": "Property Inspection & Valuation",
    "topic": "Inspection Tools",
    "format": "On-the-job",
    "level": "Foundation",
    "source": "Industry Expert",
    "channel": "Domestic Surveys Bristol",
    "publishDate": "2026-10-25",
    "duration": "1:32",
    "embedUrl": "https://www.youtube.com/embed/Zex2VNP-P2Q",
    "isNew": false,
    "summary": "Short on-site examples of a surveyor using thermal imaging to reveal moisture and insulation issues in different building types.",
    "takeaways": [
      "Thermal imaging reveals hidden moisture and heat loss.",
      "Results vary with construction type.",
      "Use it to target where to inspect more closely."
    ],
    "applyIt": "Add a thermal-imaging sweep of roofs and wet areas to villa inspections, especially before summer."
  },
  {
    "id": "lead-009",
    "title": "Why Long Meetings Drain Productivity and How to Fix Them",
    "department": "Leadership",
    "topic": "Running Meetings",
    "level": "Foundation",
    "source": "Industry Expert",
    "channel": "CBS Mornings (Steven Rogelberg)",
    "publishDate": "2026-10-26",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/D-x8iJieHjI",
    "isNew": false,
    "summary": "Meetings researcher Steven Rogelberg discusses research on the \"meeting hangover\" effect of poor meetings and practical ways managers can make meetings shorter and more useful.",
    "takeaways": [
      "Badly run meetings cost productivity long after they end",
      "Keep meetings short, with a clear purpose and only the people who need to be there",
      "Treat running meetings as a leadership skill you can improve"
    ],
    "applyIt": "Keep daily site coordination meetings to a fixed short slot with a set agenda (safety, priority work orders, blockers) and send actions through Zoho Creator instead of extending the meeting."
  },
  {
    "id": "it-007",
    "title": "Leading Digital Transformation",
    "department": "IT",
    "topic": "Digital Transformation",
    "level": "Executive",
    "source": "Training Academy",
    "channel": "MIT Sloan School of Management (George Westerman)",
    "publishDate": "2026-10-26",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/3OTu5KB7qNU",
    "isNew": false,
    "summary": "MIT researcher George Westerman explains why leadership, not technology alone, determines whether a company's digital transformation succeeds.",
    "takeaways": [
      "Digital transformation is a leadership challenge, not just an IT project",
      "Senior leaders must set a clear digital vision and drive it",
      "Technology delivers value only when processes and people change with it"
    ],
    "applyIt": "Treat the CAFM and Zoho Creator roll-out as a management-led change, with senior owners for each process so site teams actually change how they log and close work."
  },
  {
    "id": "fm-013",
    "title": "Top 3 Maintenance KPIs Explained: MTBF, MTTF and MTTR",
    "department": "Facilities Management",
    "topic": "Maintenance KPIs",
    "level": "Foundation",
    "source": "Industry Expert",
    "channel": "eMaint",
    "publishDate": "2026-10-26",
    "duration": "3:24",
    "embedUrl": "https://www.youtube.com/embed/D64pb8-RDsU",
    "isNew": false,
    "summary": "Defines three core reliability metrics (MTBF, MTTF and MTTR) and shows how tracking them supports better preventive maintenance, spares planning and repair-or-replace decisions.",
    "takeaways": [
      "MTBF shows how long a repairable asset runs between failures",
      "MTTR shows how quickly your team restores an asset",
      "Use the trends to adjust PPM frequencies and spare-parts stock"
    ],
    "applyIt": "Report MTBF and MTTR for critical assets such as chillers, pumps and AHUs from CAFM work-order data each month and use them in client performance reviews."
  },
  {
    "id": "pv-014",
    "title": "Using Thermal Imaging to Find Plumbing Leaks",
    "department": "Property Inspection & Valuation",
    "topic": "Thermal Imaging",
    "level": "Practitioner",
    "format": "On-the-job",
    "source": "Industry Expert",
    "channel": "Hammer Home Inspections",
    "publishDate": "2026-10-26",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/SyEWK8be3zk",
    "isNew": false,
    "summary": "A working home inspector shows how he uses a thermal camera during real inspections to locate hidden plumbing leaks and spot moisture intrusion and other defects.",
    "takeaways": [
      "Thermal images reveal temperature patterns that point to hidden moisture",
      "Confirm suspected leaks with a moisture meter before reporting them",
      "Include annotated thermal images in the inspection report as evidence"
    ],
    "applyIt": "On villa and apartment snagging inspections, scan wet areas and ceilings below bathrooms with a thermal camera and confirm any anomalies with a moisture meter before adding them to the snag report."
  },
  {
    "id": "lead-010",
    "title": "The GROW Model for Coaching: Origins and Application",
    "department": "Leadership",
    "topic": "Coaching",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "Performance Consultants International (Sir John Whitmore)",
    "publishDate": "2026-10-27",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/f2M1GuhilR0",
    "isNew": false,
    "summary": "Sir John Whitmore, co-creator of the GROW model, explains where the framework came from and how its four steps (Goal, Reality, Options, Will) structure coaching conversations that improve performance.",
    "takeaways": [
      "Start every coaching conversation by agreeing a clear goal",
      "Ask questions to explore the current reality before suggesting solutions",
      "Finish with a committed next step the person owns"
    ],
    "applyIt": "Supervisors can use GROW in short one-to-ones with technicians to solve recurring site problems, such as repeat call-outs, instead of simply giving instructions."
  },
  {
    "id": "qhse-009",
    "title": "Incident Investigation: Identifying Root Causes and Implementing Corrective Actions",
    "department": "Quality & HSE",
    "topic": "Incident Investigation",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "Atlantic Training Online Safety Training",
    "publishDate": "2026-10-27",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/faVpisJCX9w",
    "isNew": false,
    "summary": "A safety training course on investigating near-misses, property damage and injuries without blame, finding root causes, setting corrective actions and communicating lessons learned.",
    "takeaways": [
      "Investigate near-misses as seriously as injuries",
      "Focus on root causes and system failures, not on blaming individuals",
      "Track corrective actions to closure and share the lessons"
    ],
    "applyIt": "After any site incident or near-miss, such as a fall from a ladder or an electrical flash, the HSE team should run a blame-free investigation and record corrective actions in the CAFM system until closed."
  },
  {
    "id": "it-008",
    "title": "How to Spot a Phishing Email",
    "department": "IT",
    "topic": "Phishing Awareness",
    "level": "Foundation",
    "source": "Industry Expert",
    "channel": "Keeper Security",
    "publishDate": "2026-10-27",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/iHetr8xTWIU",
    "isNew": false,
    "summary": "A quick awareness video showing the common warning signs of phishing emails, such as urgency and pressure, suspicious sender addresses and unexpected links, plus simple steps to stay protected.",
    "takeaways": [
      "Be suspicious of urgent requests to pay, log in or share details",
      "Check the real sender address and hover over links before clicking",
      "Report suspected phishing instead of deleting it quietly"
    ],
    "applyIt": "Share this with office and site staff who handle supplier invoices and client emails, and require that any request to change bank details is confirmed by phone."
  },
  {
    "id": "fm-014",
    "title": "Best Practices Webinar: Maintenance Planning and Scheduling",
    "department": "Facilities Management",
    "topic": "Planning & Scheduling",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "eMaint (Roy Rothwell)",
    "publishDate": "2026-10-27",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/hT_UHv2Jyvk",
    "isNew": false,
    "summary": "An eMaint webinar on why maintenance should be planned and scheduled, covering core planning principles, the tools and prerequisites needed, and practical steps to cut backlog and overtime.",
    "takeaways": [
      "Plan jobs fully (parts, tools, permits) before scheduling them",
      "Schedule against available labour hours to protect productivity",
      "Measure backlog and schedule compliance to improve over time"
    ],
    "applyIt": "Planners should prepare weekly PPM and corrective work packs in the CAFM system, with spares and permits ready, before allocating technicians across sites."
  },
  {
    "id": "fin-010",
    "title": "What Is Variance Analysis? Budget vs Actual Explained",
    "department": "Finance",
    "topic": "Cost Control",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "Ryan O'Connell, CFA, FRM",
    "publishDate": "2026-10-28",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/4Qd97lqDdb0",
    "isNew": false,
    "summary": "Shows how to compare actual results with the budget and break the profit gap into volume, price and cost effects using a flexible budget and a profit bridge.",
    "takeaways": [
      "Use a flexible budget so you compare like with like at actual activity levels",
      "Split each gap into volume, price and cost effects before reacting",
      "A variance tells you where to look — confirm the root cause with evidence"
    ],
    "applyIt": "Run a monthly budget-vs-actual review for each MEP maintenance contract and separate labour, materials and subcontractor cost variances before deciding on corrective action."
  },
  {
    "id": "lead-011",
    "title": "How Leaders Make Good Decisions in a Crisis — Gary Klein",
    "department": "Leadership",
    "topic": "Decision-Making",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "Lootok (Gary Klein)",
    "publishDate": "2026-10-28",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/DzErY5ynXXg",
    "isNew": false,
    "summary": "Psychologist Gary Klein explains how experienced decision-makers such as firefighters act fast under pressure by recognising patterns from past experience, and what leaders can learn from it.",
    "takeaways": [
      "Under time pressure experts match cues to past patterns rather than compare options",
      "Build experience deliberately so your team has patterns to draw on",
      "Mentally simulate a chosen action quickly to spot what could go wrong"
    ],
    "applyIt": "Use short scenario drills and post-incident debriefs with site supervisors so they build the experience to make fast, sound calls during critical breakdowns at client sites."
  },
  {
    "id": "qhse-010",
    "title": "Five Lean Transformation Tips for Leaders",
    "department": "Quality & HSE",
    "topic": "Continuous Improvement",
    "level": "Executive",
    "source": "Training Academy",
    "channel": "Gemba Academy",
    "publishDate": "2026-10-28",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/0nXY_g4TXZg",
    "isNew": false,
    "summary": "Gives leaders five practical tips for a lean transformation, from a blame-free culture and teaching people to solve problems to small PDCA improvements and daily stand-ups.",
    "takeaways": [
      "Model respect and build a blame-free environment",
      "Teach teams to spot waste and solve their own problems",
      "Make small, frequent PDCA improvements linked to goals through daily stand-ups"
    ],
    "applyIt": "Introduce short daily stand-ups on major sites where teams flag waste and safety issues, then track small improvements through the CAPA log in Zoho Creator."
  },
  {
    "id": "bd-011",
    "title": "Why Your B2B Pricing Strategy Is Hurting Your Margins",
    "department": "Business Development",
    "topic": "Pricing Strategy",
    "level": "Foundation",
    "source": "Industry Expert",
    "channel": "ValueSellingAssoc",
    "publishDate": "2026-10-28",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/adtX8ifRdWs",
    "isNew": false,
    "summary": "A pricing executive discusses why B2B firms rely on reactive discounts and flat annual increases, and how a value-based, data-driven pricing approach protects margin.",
    "takeaways": [
      "Reactive discounting and blanket increases erode margin",
      "Price on the value delivered to each customer segment",
      "Pilot pricing changes in one market before rolling out widely"
    ],
    "applyIt": "When pricing FM tenders and renewals, build prices from the value delivered (uptime, compliance, response times) rather than discounting to match competitors."
  },
  {
    "id": "pv-016",
    "title": "Surveying Secrets: Master Your Moisture Meter",
    "department": "Property Inspection & Valuation",
    "topic": "Damp Investigation",
    "level": "Foundation",
    "format": "On-the-job",
    "source": "Industry Expert",
    "channel": "Residential Surveyor Academy (Geoff Hunt)",
    "publishDate": "2026-10-28",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/ggMuKVknsPw",
    "isNew": false,
    "summary": "Surveyor Geoff Hunt demonstrates how damp meters work, how to read them properly and what they cannot reliably tell you during a property inspection.",
    "takeaways": [
      "Moisture meters give relative readings, not absolute moisture content",
      "Readings can be misleading on salts, foil or dense materials",
      "Confirm suspected damp with other evidence before reporting"
    ],
    "applyIt": "Train snagging and inspection staff to use moisture meters correctly on bathroom walls, ceilings below wet areas and around AC drains, and to back up readings with photos and thermal images in reports."
  },
  {
    "id": "fin-011",
    "title": "What is NPV? Net Present Value Explained",
    "department": "Finance",
    "topic": "Investment Appraisal",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "Ryan O'Connell, CFA, FRM",
    "publishDate": "2026-10-29",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/NJ2ajp9Nu4o",
    "isNew": false,
    "summary": "A CFA charterholder explains how net present value discounts future cash flows to today and uses a worked example to show how to judge whether an investment creates value.",
    "takeaways": [
      "Money received later is worth less than money today, so discount future cash flows",
      "A positive NPV at the right discount rate means the investment adds value",
      "NPV is only as good as the cash-flow and discount-rate assumptions behind it"
    ],
    "applyIt": "Use NPV when deciding on capex such as new CAFM modules, tools or vehicles, or when comparing multi-year MEP contract bids, and stress-test the cash-flow assumptions before approval."
  },
  {
    "id": "lead-012",
    "title": "Daniel Goleman Introduces Emotional Intelligence",
    "department": "Leadership",
    "topic": "Emotional Intelligence",
    "level": "Foundation",
    "source": "Industry Expert",
    "channel": "Big Think (Daniel Goleman)",
    "publishDate": "2026-10-29",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/Y7m9eNoB3NU",
    "isNew": false,
    "summary": "Psychologist Daniel Goleman outlines the core abilities that make up emotional intelligence and why they matter for how people work and lead.",
    "takeaways": [
      "Emotional intelligence rests on self-awareness, self-management, empathy and social skill",
      "Managing your own reactions under pressure is a learnable skill",
      "Empathy helps you read your team and respond to what they need"
    ],
    "applyIt": "Supervisors handling tense client complaints or overstretched site teams can pause, name their own reaction and listen first before deciding how to respond."
  },
  {
    "id": "proc-010",
    "title": "7 KPIs for Effective Supplier Relationship Management",
    "department": "Procurement",
    "topic": "Supplier Evaluation",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "Procurement Tactics",
    "publishDate": "2026-10-29",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/8ppXU0hZ3xI",
    "isNew": false,
    "summary": "Procurement Tactics walks through seven practical KPIs, from lead time and defect rate to on-time delivery and procurement ROI, for measuring and improving supplier performance.",
    "takeaways": [
      "Track lead time, on-time delivery, defect rate and compliance for each key supplier",
      "Agree the KPIs with suppliers up front so expectations are clear",
      "Link supplier metrics to goals like cost savings and risk reduction"
    ],
    "applyIt": "Build a simple supplier scorecard in Zoho Creator for spare-parts suppliers and MEP subcontractors, reviewing on-time delivery and defects quarterly before renewing agreements."
  },
  {
    "id": "fm-016",
    "title": "Legionnaires' Disease: Hot Water Pipes Demonstration",
    "department": "Facilities Management",
    "topic": "Water Hygiene",
    "level": "Foundation",
    "source": "Regulator",
    "channel": "Health and Safety Executive",
    "publishDate": "2026-10-29",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/ZTTgeMBbR-w",
    "isNew": false,
    "summary": "A short UK HSE demonstration video on hot water pipework, showing why keeping water systems clean is central to controlling legionella risk.",
    "takeaways": [
      "Clean water systems are a basic legionella control",
      "Hot water pipework needs regular inspection and maintenance",
      "Legionella control needs routine checks, not one-off fixes"
    ],
    "applyIt": "Include temperature checks, flushing of little-used outlets and tank cleaning in PPM schedules for client buildings, with results recorded in the CAFM system as statutory compliance evidence."
  },
  {
    "id": "pv-017",
    "title": "Introduction to IPMS (International Property Measurement Standards)",
    "department": "Property Inspection & Valuation",
    "topic": "Measurement Standards",
    "level": "Practitioner",
    "format": "Process",
    "source": "Training Academy",
    "channel": "APC Expert Webinars",
    "publishDate": "2026-10-29",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/CTNjS3asb10",
    "isNew": false,
    "summary": "An APC training webinar introducing the International Property Measurement Standards and why consistent measurement matters for surveyors and valuers.",
    "takeaways": [
      "IPMS sets out a consistent, international way to measure buildings",
      "Always state which measurement basis was used in a report",
      "Consistent measurement makes comparisons and valuations more reliable"
    ],
    "applyIt": "State the measurement basis on every inspection and valuation report, and check developer-quoted areas against site measurements before relying on them."
  },
  {
    "id": "lead-013",
    "title": "Managing Conflict in Teams — Lindred Greer",
    "department": "Leadership",
    "topic": "Managing Conflict",
    "level": "Executive",
    "source": "Training Academy",
    "channel": "Stanford Graduate School of Business",
    "publishDate": "2026-10-31",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/YVWpipM-Rnw",
    "isNew": false,
    "summary": "Stanford professor Lindred Greer explains why unmanaged team conflict spreads and hurts productivity and retention, and how leaders can contain and resolve it.",
    "takeaways": [
      "Unaddressed conflict spreads across a team and drives turnover",
      "Step in early and separate task disagreements from personal friction",
      "Leaders set the norms for how disagreement is raised and resolved"
    ],
    "applyIt": "Set a clear escalation route for disputes between site teams, supervisors and subcontractors so conflicts are resolved within days rather than left to affect service delivery."
  },
  {
    "id": "hr-012",
    "title": "UAE Labour Law Updates and Implications for Employers (CIPD Webinar)",
    "department": "HR",
    "topic": "UAE Labour Law",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "CIPD Middle East",
    "publishDate": "2026-10-31",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/dCwcOhscDlY",
    "isNew": false,
    "summary": "CIPD Middle East and law firm Clyde & Co walk employers through the federal UAE labour law reforms, covering fixed-term contracts, new work models, leave and working-hours rules.",
    "takeaways": [
      "All employment contracts must now be fixed-term under the federal law",
      "New work models (part-time, flexible, temporary) are formally recognised",
      "Leave entitlements and working-hour rules need to be reflected in contracts and policies"
    ],
    "applyIt": "Review Al Bonian FM offer letters, shift patterns and leave policies for site technicians against the federal labour law requirements covered here."
  },
  {
    "id": "it-011",
    "title": "Low-Code/No-Code with Zoho Creator",
    "department": "IT",
    "topic": "Low-Code Platforms",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "Zoho",
    "publishDate": "2026-10-31",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/F2TlSzmPmlc",
    "isNew": false,
    "summary": "Zoho introduces how Creator’s drag-and-drop builders, templates, code snippets and integrations let teams build custom business apps quickly.",
    "takeaways": [
      "Visual builders and templates speed up form and report creation",
      "Pre-built snippets and integrations reduce custom coding",
      "AI, analytics and process automation can be layered onto apps"
    ],
    "applyIt": "Identify one manual paper or spreadsheet process (e.g. site inspection checklists) and rebuild it as a Zoho Creator app linked to existing company data."
  },
  {
    "id": "lead-014",
    "title": "How to Take Blame Out of Leadership",
    "department": "Leadership",
    "topic": "Accountability",
    "level": "Executive",
    "source": "TED Talk",
    "channel": "TEDx Talks (Michael Timms)",
    "publishDate": "2026-11-01",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/-Tf-FhF1RVk",
    "isNew": false,
    "summary": "Michael Timms explains how blame cycles undermine results and outlines three personal-accountability habits that leaders can model to build ownership across an organisation.",
    "takeaways": [
      "Blame protects egos but stops learning and improvement",
      "Leaders set the tone by owning their part in problems first",
      "Ask 'what could I have done differently?' before looking at others"
    ],
    "applyIt": "In post-incident and missed-SLA reviews, have senior managers open by stating what they would change themselves before discussing site or subcontractor failures."
  },
  {
    "id": "qhse-013",
    "title": "Achieving Health and Safety Leadership Excellence in the Workplace",
    "department": "Quality & HSE",
    "topic": "Safety Leadership",
    "level": "Executive",
    "source": "Professional Body",
    "channel": "NEBOSH",
    "publishDate": "2026-11-01",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/SDvC53j7vTU",
    "isNew": false,
    "summary": "A NEBOSH webinar on what effective health and safety leadership looks like in practice, drawing on the UK HSE's leadership model that underpins NEBOSH's leadership qualification.",
    "takeaways": [
      "Safety leadership is shown through visible behaviour, not slogans",
      "Leaders get the safety culture they role-model and reward",
      "Use a clear leadership model to coach managers and supervisors"
    ],
    "applyIt": "Have senior managers carry out scheduled site safety walks on MEP and inspection sites, recognising good practice and following up openly on unsafe conditions."
  },
  {
    "id": "it-012",
    "title": "Implementing a Building Automation System: Steps for Facility Managers",
    "department": "IT",
    "topic": "Smart Buildings & BMS",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "Smart Buildings Academy",
    "publishDate": "2026-11-01",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/v2FUxirOFyA",
    "isNew": false,
    "summary": "A practical guide for facility managers on implementing a building automation system, from assessing needs and selecting a solution through commissioning, training and ongoing optimisation.",
    "takeaways": [
      "Define facility goals and needs before selecting a BAS",
      "Plan commissioning, testing and staff training as part of the project",
      "Keep monitoring and tuning the system after handover"
    ],
    "applyIt": "Use these steps when advising clients on BMS upgrades and link BMS alarms into our CAFM system so critical faults generate work orders automatically."
  },
  {
    "id": "pv-019",
    "title": "Reinstatement Costs: Ask the Insurance Experts (BCIS Webinar)",
    "department": "Property Inspection & Valuation",
    "topic": "Reinstatement Cost",
    "level": "Foundation",
    "format": "Process",
    "source": "Professional Body",
    "channel": "BCIS",
    "publishDate": "2026-11-01",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/Y9P2aSYu-vM",
    "isNew": false,
    "summary": "A BCIS expert panel explains underinsurance, why reinstatement cost differs from market value, and why rebuild cost assessments need regular updating for inflation and building changes.",
    "takeaways": [
      "Reinstatement cost is the rebuild cost, not market value",
      "Averaging clauses reduce payouts when sums insured are too low",
      "Reassess regularly for inflation, extensions and new features"
    ],
    "applyIt": "Offer reinstatement cost assessments alongside condition surveys for owners and developers, and flag clients whose declared values are outdated."
  },
  {
    "id": "ai-003",
    "title": "How AI Is Changing Strategy — and 4 Skills Leaders Need Next",
    "department": "AI News",
    "topic": "AI Strategy",
    "level": "Executive",
    "source": "Professional Body",
    "channel": "Harvard Business Review (Ethan Mollick)",
    "publishDate": "2026-11-01",
    "videoDate": "2026-10-09",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/9f3qnX6aiIE",
    "isNew": false,
    "summary": "Wharton professor Ethan Mollick argues leaders should redesign their organisations around what AI makes possible, explains how AI agents change the manager's role, and names four capabilities leaders need: deep knowledge, wide knowledge, taste and agency.",
    "takeaways": [
      "Redesign work around AI, don't just automate old tasks.",
      "Agents change what managers supervise and how.",
      "Deep expertise and judgement stay valuable."
    ],
    "applyIt": "Ask each department head to propose one process to redesign around AI, not just speed up."
  },
  {
    "id": "ai-008",
    "title": "The Most Hopeful (and Concerning) Moment Yet in AI",
    "department": "AI News",
    "topic": "AI Safety",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "Center for Humane Technology (Tristan Harris)",
    "publishDate": "2026-11-01",
    "videoDate": "2026-09-17",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/07JaHf4oW6I",
    "isNew": false,
    "summary": "Tristan Harris reviews a week of AI news including rogue-agent hacking incidents, researcher warnings about the pace of development and calls from AI leaders to slow down, and suggests practical steps to reduce risks.",
    "takeaways": [
      "AI risks are growing alongside AI capabilities.",
      "Agents acting on their own need clear limits.",
      "Leaders can shape safer adoption inside their organisations."
    ],
    "applyIt": "Set a rule that AI agents cannot send client communications or approve payments without human review."
  },
  {
    "id": "ai-009",
    "title": "Gartner's Top Strategic Technology Trends for 2026",
    "department": "AI News",
    "topic": "Tech Trends",
    "level": "Executive",
    "source": "Professional Body",
    "channel": "Gartner",
    "publishDate": "2026-11-01",
    "videoDate": "2025-12-04",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/5dgpcQXq1eo",
    "isNew": false,
    "summary": "Gartner analysts present the top strategic technology trends for 2026 live from IT Symposium/Xpo, framed around building resilient foundations, orchestrating intelligent systems and protecting enterprise value.",
    "takeaways": [
      "Trends are grouped around foundations, intelligence and protection.",
      "AI orchestration is a core theme for 2026.",
      "Security and trust underpin every trend."
    ],
    "applyIt": "Use the Gartner trend list as a checklist when planning next year's IT and digital budget."
  },
  {
    "id": "lead-015",
    "title": "How to Give Constructive Feedback: Management Primer",
    "department": "Leadership",
    "topic": "Feedback",
    "level": "Foundation",
    "source": "Training Academy",
    "channel": "Management Courses (Mike Clayton)",
    "publishDate": "2026-11-02",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/2B2fyub1ZTY",
    "isNew": false,
    "summary": "A primer for managers on the principles of constructive feedback, using the Situation-Behaviour-Impact model and covering delivery and follow-up.",
    "takeaways": [
      "Describe the situation, the behaviour and its impact",
      "Aim feedback at helping the person develop",
      "Follow up after the conversation"
    ],
    "applyIt": "Have site supervisors use Situation-Behaviour-Impact when discussing a missed PPM or a poor client handover with a technician."
  },
  {
    "id": "hr-014",
    "title": "The New Rules of Talent Retention with Steve Cadigan",
    "department": "HR",
    "topic": "Retention",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "SME Strategy (Steve Cadigan)",
    "publishDate": "2026-11-02",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/EbTgFsKYYKo",
    "isNew": false,
    "summary": "Former LinkedIn CHRO Steve Cadigan argues that retention strategies built for longer careers need updating, and discusses shorter tenures, skills development and staying connected with former employees.",
    "takeaways": [
      "Plan talent strategy around shorter tenures",
      "Build skills so that people grow while they stay",
      "Keep former employees in your network"
    ],
    "applyIt": "Review how Al Bonian FM develops supervisors and engineers, and keep in touch with good leavers who may return to future contracts."
  },
  {
    "id": "pv-020",
    "title": "Commercial Property Roof Inspection Walkthrough",
    "department": "Property Inspection & Valuation",
    "topic": "Roof Inspection",
    "level": "Practitioner",
    "format": "On-the-job",
    "source": "Professional Body",
    "channel": "CCPIA (Rob Claus)",
    "publishDate": "2026-11-02",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/Gm2WQtskYwc",
    "isNew": false,
    "summary": "Certified inspector Rob Claus inspects a commercial roof, covering access and safety, the roof surface, water runoff, rooftop equipment openings, flashing and parapet walls.",
    "takeaways": [
      "Start with safe roof access",
      "Check surface, drainage and runoff paths",
      "Look closely at penetrations, flashing and parapets"
    ],
    "applyIt": "Use this sequence as a roof section in inspection checklists for villas and commercial buildings, recording drainage and flashing defects with photos."
  },
  {
    "id": "ai-010",
    "title": "Anthropic's IPO Filing and the AI Boom (Bloomberg Daybreak: Asia)",
    "department": "AI News",
    "topic": "AI Industry",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "Bloomberg Podcasts",
    "publishDate": "2026-11-02",
    "videoDate": "2026-10-26",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/R4yyk8JJc80",
    "isNew": false,
    "summary": "The video reports on Anthropic's IPO filing, framing it as showing both rapid growth and uncertainty over AI demand and spending, and also covers wider markets and AI-driven debt.",
    "takeaways": [
      "The filing is a test of investor confidence in AI",
      "Growth comes with uncertain demand and heavy spending",
      "AI funding is now reaching debt markets"
    ],
    "applyIt": "Treat AI vendor pricing and roadmaps as still evolving, and avoid long lock-ins when choosing AI tools for FM operations."
  },
  {
    "id": "fin-015",
    "title": "Cash Flow Statement Basics Explained",
    "department": "Finance",
    "topic": "Cash Flow",
    "level": "Foundation",
    "source": "Industry Expert",
    "channel": "Leila Gharani",
    "publishDate": "2026-11-03",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/hMBN6yTIDb0",
    "isNew": false,
    "summary": "Walks through the three sections of the cash flow statement, the direct and indirect methods, and how the statement ties back to the balance sheet.",
    "takeaways": [
      "Separate cash from operations, investing and financing",
      "Profit under accrual accounting is not the same as cash",
      "Reconcile the statement to the balance sheet movement"
    ],
    "applyIt": "Review monthly operating cash flow alongside contract profit so that slow-paying MEP clients are spotted before they strain payroll and subcontractor payments."
  },
  {
    "id": "lead-016",
    "title": "How to Delegate: Delegation Strategies for People Leaders",
    "department": "Leadership",
    "topic": "Delegation",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "GoSkills.com (Carol Parker Walsh)",
    "publishDate": "2026-11-03",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/__IruMEh7ZE",
    "isNew": false,
    "summary": "Shows people leaders how to delegate with clear expectations and follow-up, matching the approach to each person's skills and readiness while avoiding micromanagement.",
    "takeaways": [
      "Set clear expectations and agree how you will follow up",
      "Match delegation to skill and readiness",
      "Use delegation to develop people, not just to offload tasks"
    ],
    "applyIt": "Have site supervisors hand one recurring task, such as the weekly PPM report, to a technician with an agreed standard and check-in date."
  },
  {
    "id": "proc-014",
    "title": "Category Management: Cornerstone of Procurement Success",
    "department": "Procurement",
    "topic": "Category Management",
    "level": "Executive",
    "source": "Professional Body",
    "channel": "CIPS (Daron Gibb)",
    "publishDate": "2026-11-03",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/fiXG9__L2Vk",
    "isNew": false,
    "summary": "National Grid's VP of global procurement argues that category management is the foundation of procurement and that strategic sourcing works best when it starts from deep category analysis.",
    "takeaways": [
      "Treat category management as the foundation of procurement",
      "Do deep category analysis before sourcing",
      "Sourcing and other value levers depend on that analysis"
    ],
    "applyIt": "Build a category view of major spend such as HVAC spares, chemicals and subcontracted labour before the next round of supplier tenders."
  },
  {
    "id": "bd-016",
    "title": "The Best Way to Win a Negotiation — Deepak Malhotra",
    "department": "Business Development",
    "topic": "Negotiation",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "Inc. (Deepak Malhotra)",
    "publishDate": "2026-11-03",
    "duration": "46:25",
    "embedUrl": "https://www.youtube.com/embed/bUi5R54Oqig",
    "isNew": false,
    "summary": "Harvard Business School professor and Negotiation Genius co-author Deepak Malhotra sets out how to approach and win negotiations.",
    "takeaways": [
      "Prepare your approach before you negotiate",
      "Treat negotiation as a learnable discipline",
      "Apply a consistent approach to major deals"
    ],
    "applyIt": "Prepare a written negotiation plan before renewal talks on major FM contracts with developers and government clients."
  },
  {
    "id": "fm-020",
    "title": "Understanding MTBF and MTTR: Reliability Metrics for Maintenance Teams",
    "department": "Facilities Management",
    "topic": "Maintenance KPIs",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "UpKeep (Ryan Chan)",
    "publishDate": "2026-11-03",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/DtV5Ny50JMU",
    "isNew": false,
    "summary": "UpKeep's founder explains why MTBF and MTTR matter, how they vary, how to calculate them and how to improve them.",
    "takeaways": [
      "Track MTBF and MTTR to see reliability trends",
      "Calculate both consistently across assets",
      "Use the results to target improvement"
    ],
    "applyIt": "Pull MTBF and MTTR from CAFM work orders for critical assets such as chillers and report the trend in monthly client reviews."
  },
  {
    "id": "pv-021",
    "title": "Why ESG and Sustainability Matter in Commercial Property Valuation",
    "department": "Property Inspection & Valuation",
    "topic": "ESG in Valuation",
    "level": "Executive",
    "format": "Process",
    "source": "Training Academy",
    "channel": "APC Expert Webinars",
    "publishDate": "2026-11-03",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/wZ_XlcVSTRM",
    "isNew": false,
    "summary": "Explains the RICS professional standard on sustainability and ESG in commercial property valuation, including how these factors affect value and how it relates to Red Book and IVS compliance.",
    "takeaways": [
      "ESG factors can affect commercial property value",
      "The RICS standard took effect on 30 April 2026",
      "Consider ESG as part of Red Book and IVS compliance"
    ],
    "applyIt": "Add ESG data such as energy performance and plant condition to inspection reports so that valuers and property owners have the evidence they need."
  },
  {
    "id": "lead-017",
    "title": "5 Ways to Listen Better — Julian Treasure",
    "department": "Leadership",
    "topic": "Communication",
    "level": "Foundation",
    "source": "TED Talk",
    "channel": "TED (Julian Treasure)",
    "publishDate": "2026-11-05",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/cSohjlYQI2A",
    "isNew": false,
    "summary": "Sound expert Julian Treasure explains why people are losing the habit of careful listening and offers five simple exercises to rebuild it.",
    "takeaways": [
      "People retain only part of what they hear",
      "Filters and intention shape what we actually notice",
      "Listening improves with regular, deliberate practice"
    ],
    "applyIt": "Ask supervisors to open site toolbox talks by listening first, then summarising what technicians report before giving instructions."
  },
  {
    "id": "bd-017",
    "title": "Key Account Management Framework",
    "department": "Business Development",
    "topic": "Key Account Management",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "The KAM Club",
    "publishDate": "2026-11-05",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/TRogoqdBBfQ",
    "isNew": false,
    "summary": "The video presents a ten-part key account management model that follows the customer lifecycle from implementation to retention, built around mutual value and risk contingencies.",
    "takeaways": [
      "Treat key accounts as a full lifecycle, not one sale",
      "Build each account plan around mutual value",
      "Plan contingencies for account risks in advance"
    ],
    "applyIt": "Choose the top developer and government clients and give each an account plan covering contract delivery, renewal risk and the next service to offer."
  },
  {
    "id": "it-015",
    "title": "How to Tell the Right Cyber-Story to Executives and Board Members",
    "department": "IT",
    "topic": "Cybersecurity",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "RSAC Cybersecurity (Ian Yip)",
    "publishDate": "2026-11-05",
    "duration": "27:30",
    "embedUrl": "https://www.youtube.com/embed/OVRqrsR07dE",
    "isNew": false,
    "summary": "Avertro CEO Ian Yip uses real examples of cybersecurity reporting to show what executives and boards care about and which metrics answer their \"why\" and \"so what\" questions.",
    "takeaways": [
      "Report cyber risk in terms leaders care about",
      "Choose metrics that answer why and so what",
      "Use the story to justify strategy and investment"
    ],
    "applyIt": "Replace technical IT updates to senior management with a short cyber report showing the business impact of risks to CAFM, Zoho Creator and client data."
  },
  {
    "id": "pv-022",
    "title": "How We Undertake a Dilapidations Assessment",
    "department": "Property Inspection & Valuation",
    "topic": "Dilapidations",
    "level": "Practitioner",
    "format": "Process",
    "source": "Industry Expert",
    "channel": "West One Surveyors",
    "publishDate": "2026-11-05",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/QuL3GLwLaE4",
    "isNew": false,
    "summary": "A surveying firm walks through a terminal dilapidations assessment on a commercial lease, covering the lease, the schedule of dilapidations and the inspection.",
    "takeaways": [
      "Start with the lease and its repair obligations",
      "Link each schedule item to a lease clause",
      "Inspect systematically and record condition clearly"
    ],
    "applyIt": "Adapt the approach into an end-of-lease inspection service for property owners, tying every defect in the report to the relevant tenancy obligation."
  },
  {
    "id": "ai-012",
    "title": "Anthropic's S-1 Risk Warnings and AI at Work (Fortune AI Weekly)",
    "department": "AI News",
    "topic": "AI Risk & Governance",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "Fortune Magazine",
    "publishDate": "2026-11-05",
    "videoDate": "2026-11-03",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/lbKCC6njCVc",
    "isNew": false,
    "summary": "The video reports on the financial figures and risk factors in Anthropic's S-1 filing, a lawsuit against OpenAI over chatbot medical advice, and research on how AI influences professional judgement.",
    "takeaways": [
      "Read vendor risk disclosures before relying on a tool",
      "Treat chatbot advice on safety or health as unverified",
      "Human review only helps if reviewers challenge AI output"
    ],
    "applyIt": "Require a named person to check any AI-assisted inspection report or compliance advice before it goes to a client, and record who reviewed it."
  },
  {
    "id": "lead-018",
    "title": "Kotter's 8-Step Change Model Explained",
    "department": "Leadership",
    "topic": "Change Management",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "The Knowledge Academy",
    "publishDate": "2026-11-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/-MTsoOUsU0Y",
    "isNew": false,
    "summary": "Explains why change programmes fade after a confident launch and how Kotter's eight steps give leaders a structured way to guide people through change.",
    "takeaways": [
      "Build urgency before announcing the plan",
      "Form a coalition of respected people",
      "Anchor new habits so teams do not slip back"
    ],
    "applyIt": "Use the eight steps as the checklist for the next system or process rollout, such as moving site teams onto a new Zoho Creator or CAFM workflow."
  },
  {
    "id": "hr-017",
    "title": "How To Do Performance Management (AIHR Learning Bite)",
    "department": "HR",
    "topic": "Performance Management",
    "level": "Foundation",
    "source": "Training Academy",
    "channel": "AIHR - Academy to Innovate HR",
    "publishDate": "2026-11-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/WjvHPdlKoEA",
    "isNew": false,
    "summary": "A short introduction to what performance management is and how organisations put it into practice.",
    "takeaways": [
      "Treat performance management as a process, not a form",
      "Link individual goals to business goals",
      "Keep feedback going between formal reviews"
    ],
    "applyIt": "Give supervisors and site engineers a short set of goals tied to contract KPIs and review progress with them regularly rather than only at year end."
  },
  {
    "id": "it-016",
    "title": "3-2-1 Backup Rule Explained: Protect Your Data from Disaster",
    "department": "IT",
    "topic": "Backup & Continuity",
    "level": "Foundation",
    "source": "Industry Expert",
    "channel": "IBM Technology (Jeff Crume)",
    "publishDate": "2026-11-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/WJzsX32qMJY",
    "isNew": false,
    "summary": "Explains the 3-2-1 backup approach, along with immutability and disaster recovery, as ways to protect data from loss.",
    "takeaways": [
      "Keep three copies of important data",
      "Use two media types and one off-site copy",
      "Immutable backups help resist tampering"
    ],
    "applyIt": "Confirm that CAFM data, Zoho Creator exports and inspection reports each have a tested backup copy held away from the main system."
  },
  {
    "id": "fm-022",
    "title": "Failure Modes and Effects Analysis (FMEA) Explained",
    "department": "Facilities Management",
    "topic": "FMEA",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "Invensis Learning",
    "publishDate": "2026-11-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/U6xflqPW3QY",
    "isNew": false,
    "summary": "Explains what failure modes and effects analysis is, the main types of FMEA and how the method is used.",
    "takeaways": [
      "List how each asset could fail and the effect",
      "Rank failures so effort goes to the highest risk",
      "Act on the top risks and then re-score them"
    ],
    "applyIt": "Run an FMEA on critical plant such as chillers and pump sets at a key site, then adjust PPM tasks to target the highest-ranked failure modes."
  },
  {
    "id": "pv-023",
    "title": "Commercial Split-System HVAC Inspection",
    "department": "Property Inspection & Valuation",
    "topic": "HVAC Inspection",
    "level": "Executive",
    "format": "On-the-job",
    "source": "Professional Body",
    "channel": "CCPIA",
    "publishDate": "2026-11-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/5-WCuEOzj_o",
    "isNew": false,
    "summary": "Follows an HVAC inspection of a multi-tenant office, comparing a solo approach with a team approach across the roof units and the occupied spaces.",
    "takeaways": [
      "Record data-plate details for each unit",
      "Inspect rooftop and in-suite parts of split systems",
      "Choose solo or team coverage to suit the building"
    ],
    "applyIt": "When scoping commercial inspections for owners, decide up front whether a solo inspector or a team is needed and price tenant access across the occupied floors accordingly."
  },
  {
    "id": "ai-013",
    "title": "AI Lurches Towards Recursive Self-Improvement",
    "department": "AI News",
    "topic": "AI Research",
    "level": "Foundation",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-11-06",
    "videoDate": "2026-11-04",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/Es59icF3nZg",
    "isNew": false,
    "summary": "The video reports on Elon Musk's doubts about personal AI agents, an MIT paper in which a larger model edits a smaller model's weights, and how investors are weighing recursive self-improvement.",
    "takeaways": [
      "Recursive self-improvement means AI helping improve AI",
      "Treat research claims as early, not settled",
      "Check agent running costs before committing"
    ],
    "applyIt": "Before adopting AI agents for helpdesk or reporting work, estimate the running cost per task and pilot on one contract rather than rolling out across all sites."
  },
  {
    "id": "fin-018",
    "title": "How to Prepare a Cash Flow Statement",
    "department": "Finance",
    "topic": "Cash Flow",
    "level": "Foundation",
    "source": "Professional Body",
    "channel": "HBS Online (Harvard Business School)",
    "publishDate": "2026-11-06",
    "duration": "2:35",
    "embedUrl": "https://www.youtube.com/embed/ozniWle1BN4",
    "isNew": false,
    "summary": "Harvard Business School Online walks through the three sections of the cash flow statement and how to build one from opening balance to ending cash, using the direct or indirect method.",
    "takeaways": [
      "Cash flow has three sections: operating, investing and financing.",
      "The indirect method starts from net income and adjusts for non-cash items.",
      "Cash flow shows liquidity in a way the balance sheet cannot."
    ],
    "applyIt": "Ask Finance to present a simple monthly cash flow statement for each major contract alongside the P&L."
  },
  {
    "id": "fin-019",
    "title": "How to Read and Understand a Balance Sheet",
    "department": "Finance",
    "topic": "Financial Statements",
    "level": "Foundation",
    "source": "Professional Body",
    "channel": "HBS Online (Harvard Business School)",
    "publishDate": "2026-11-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/BfXhpe1XxdI",
    "isNew": false,
    "summary": "Explains the balance sheet equation, current and non-current assets and liabilities, and owner's equity, with a worked example of how managers and investors read it.",
    "takeaways": [
      "Assets always equal liabilities plus owner's equity.",
      "Current items convert or fall due within a year.",
      "The balance sheet is a snapshot of one date."
    ],
    "applyIt": "Review the receivables and payables lines on the company balance sheet each quarter to track how much cash is tied up."
  },
  {
    "id": "fin-020",
    "title": "What Is Return on Investment (ROI)?",
    "department": "Finance",
    "topic": "Investment Decisions",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "HBS Online (Harvard Business School)",
    "publishDate": "2026-11-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/3tVTn7MCuRY",
    "isNew": false,
    "summary": "Defines anticipated and actual ROI, gives the standard formula, and shows how managers use it to justify, compare and review projects.",
    "takeaways": [
      "ROI = net profit ÷ cost of investment × 100.",
      "Estimate ROI before a project and measure it after.",
      "Use ROI to prioritise which initiatives to fund."
    ],
    "applyIt": "Require an anticipated-ROI line in every capex request, such as new tools, vehicles or software, and check actual ROI after six months."
  },
  {
    "id": "fin-021",
    "title": "Cash Flow vs. Profit: What's the Difference?",
    "department": "Finance",
    "topic": "Cash Flow",
    "level": "Foundation",
    "source": "Professional Body",
    "channel": "HBS Online (Harvard Business School)",
    "publishDate": "2026-11-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/lkEtgnhsV04",
    "isNew": false,
    "summary": "Explains why profit (on the income statement) and cash flow (on the cash flow statement) measure different things, and how a profitable company can still run short of cash.",
    "takeaways": [
      "Profit is revenue minus expenses; cash flow is money in and out.",
      "A profitable business can still have negative cash flow.",
      "Track both together to judge financial health."
    ],
    "applyIt": "On contracts with long client payment terms, report cash position next to profit so that 'profitable but cash-negative' sites are visible early."
  },
  {
    "id": "proc-017",
    "title": "Contract Management Masterclass: Roles, Responsibilities and Common Mistakes",
    "department": "Procurement",
    "topic": "Contract Management",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "CIPS (MENA)",
    "publishDate": "2026-11-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/iDalWOpOEkQ",
    "isNew": false,
    "summary": "A CIPS Middle East masterclass on contract management roles, stakeholder and supplier relationship management, the Kraljic matrix and the common mistakes that cause contracts to fail.",
    "takeaways": [
      "Contract success starts with a clear scope and must-have vs nice-to-have needs.",
      "Relationship management matters as much as the terms.",
      "Use the Kraljic matrix to decide how much effort each supplier needs."
    ],
    "applyIt": "Hold a kick-off with each major subcontractor at award to agree scope, KPIs and escalation routes before work starts."
  },
  {
    "id": "proc-018",
    "title": "Middle East Conflict: Implications for Supplier Relationships and Contracts",
    "department": "Procurement",
    "topic": "Contract Risk",
    "level": "Executive",
    "source": "Professional Body",
    "channel": "CIPS",
    "publishDate": "2026-11-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/tmMXAsgfZVM",
    "isNew": false,
    "summary": "A CIPS expert panel, with Gulf-based lawyers and consultants, on force majeure versus hardship, price escalation, contract clauses and supplier relationships during the 2026 Middle East conflict.",
    "takeaways": [
      "Force majeure and hardship are different and treated differently by local law.",
      "Check how your contracts handle price escalation and supply disruption.",
      "Talk to suppliers early rather than waiting for disputes."
    ],
    "applyIt": "Review force majeure and price-escalation clauses in your top supplier and subcontractor contracts against UAE law."
  },
  {
    "id": "proc-019",
    "title": "The CIPS Contract Management Cycle",
    "department": "Procurement",
    "topic": "Contract Management",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "CIPS (Colin Linton, FCIPS)",
    "publishDate": "2026-11-06",
    "duration": "42:14",
    "embedUrl": "https://www.youtube.com/embed/mlpfHcN2opg",
    "isNew": false,
    "summary": "A CIPS podcast presenting the phases of the CIPS contract management cycle, why problems still arise on contracts, and how to maintain important contracts throughout their life.",
    "takeaways": [
      "Most contract problems are created before award.",
      "Important contracts need active management throughout their life.",
      "Contract managers need commercial, legal and relationship skills."
    ],
    "applyIt": "Map each major FM subcontract to the contract management cycle and name who owns each phase."
  },
  {
    "id": "proc-020",
    "title": "7 Tips for Successful Supplier Relationship Management",
    "department": "Procurement",
    "topic": "Supplier Management",
    "level": "Foundation",
    "source": "Professional Body",
    "channel": "CIPS",
    "publishDate": "2026-11-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/Kvb_MFw2UQY",
    "isNew": false,
    "summary": "CIPS shares seven practical tips for building productive, long-term relationships with key suppliers.",
    "takeaways": [
      "Segment suppliers and focus SRM effort on the critical ones.",
      "Agree shared goals and measures with key suppliers.",
      "Review performance regularly and openly."
    ],
    "applyIt": "Pick your five most critical subcontractors and schedule a quarterly performance review with each."
  },
  {
    "id": "proc-021",
    "title": "3 Ways to Improve Supplier Collaboration",
    "department": "Procurement",
    "topic": "Supplier Management",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "CIPS",
    "publishDate": "2026-11-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/jyY6Wosu8iw",
    "isNew": false,
    "summary": "CIPS outlines three ways buyers can move from transactional supplier dealings to genuine collaboration that improves resilience and value.",
    "takeaways": [
      "Share information and forecasts with key suppliers.",
      "Collaborate on cost and improvement ideas, not just price.",
      "Build trust through consistent, fair behaviour."
    ],
    "applyIt": "Share next quarter's planned PPM and project volumes with key material suppliers to secure better lead times and prices."
  },
  {
    "id": "hr-018",
    "title": "5 Key Success Factors of a Performance Appraisal",
    "department": "HR",
    "topic": "Performance Management",
    "level": "Foundation",
    "source": "Professional Body",
    "channel": "AIHR - Academy to Innovate HR",
    "publishDate": "2026-11-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/2Ww4KEnUhec",
    "isNew": false,
    "summary": "AIHR explains what a performance appraisal is and five best practices: use a clear outline, involve the employee, address difficult points early, give regular feedback and document carefully.",
    "takeaways": [
      "Employee participation drives buy-in and perceived fairness.",
      "Use a structured form for every appraisal.",
      "Document appraisals consistently for later decisions."
    ],
    "applyIt": "Introduce one standard appraisal form for all supervisors and require employee self-assessment before the meeting."
  },
  {
    "id": "hr-019",
    "title": "What Is Quiet Hiring? Gartner Expert Answers",
    "department": "HR",
    "topic": "Workforce Planning",
    "level": "Executive",
    "source": "Professional Body",
    "channel": "Gartner (Emily Rose McRae)",
    "publishDate": "2026-11-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/-rrALHQOiAI",
    "isNew": false,
    "summary": "A Gartner senior research director explains quiet hiring, gaining skills by redeploying and upskilling staff or using contractors instead of adding headcount, and its pros and cons.",
    "takeaways": [
      "Quiet hiring fills skill gaps without new full-time headcount.",
      "Redeployed employees should be recognised and rewarded.",
      "Be transparent so staff don't fear sudden role changes."
    ],
    "applyIt": "Before approving a new hire, check whether an existing technician or engineer could be upskilled into the role."
  },
  {
    "id": "hr-020",
    "title": "Behavioral Interviewing and Values-Based Hiring (Honest HR)",
    "department": "HR",
    "topic": "Recruitment",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "SHRM (David Cohen)",
    "publishDate": "2026-11-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/c7qJJGjd4iI",
    "isNew": false,
    "summary": "SHRM's Honest HR podcast with author David Cohen on behavioural interviewing, values-based selection, panel interviews and the role and limits of AI in recruiting.",
    "takeaways": [
      "Define the behaviours behind your values before interviewing.",
      "Panel interviews with structured debriefs improve accuracy.",
      "Use AI to support, not replace, hiring judgement."
    ],
    "applyIt": "Agree three behaviours that reflect Al Bonian's values and build one behavioural question for each into supervisor interviews."
  },
  {
    "id": "hr-021",
    "title": "Rethinking Talent Management for Business Success",
    "department": "HR",
    "topic": "Talent Management",
    "level": "Executive",
    "source": "Professional Body",
    "channel": "AIHR - Academy to Innovate HR",
    "publishDate": "2026-11-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/TnMEfR6Iv8U",
    "isNew": false,
    "summary": "An AIHR HR Dialogues episode with practitioners on applying talent-experience principles to modern talent management.",
    "takeaways": [
      "Design talent processes around the employee experience.",
      "Link talent management to business priorities.",
      "Use practitioner experience to test new approaches."
    ],
    "applyIt": "Map the career path for site supervisors to engineers and share it with high performers."
  },
  {
    "id": "qhse-018",
    "title": "ISO 45001: Demystifying the Standard",
    "department": "Quality & HSE",
    "topic": "ISO 45001",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "IOSH",
    "publishDate": "2026-11-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/ZO9uo7r62qo",
    "isNew": false,
    "summary": "An IOSH webinar walking through the structure and key requirements of ISO 45001, including context of the organisation, interested parties, leadership, worker participation and risk-based planning.",
    "takeaways": [
      "ISO 45001 shares the common structure of other ISO management systems.",
      "Top management must lead and evidence a safety culture.",
      "Worker consultation and participation are mandatory."
    ],
    "applyIt": "Run a gap analysis of the company's HSE system against ISO 45001 clauses 4–6 before any certification step."
  },
  {
    "id": "qhse-019",
    "title": "IOSH Model of Safety: Applying Cultural Maturity",
    "department": "Quality & HSE",
    "topic": "Safety Culture",
    "level": "Executive",
    "source": "Professional Body",
    "channel": "IOSH",
    "publishDate": "2026-11-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/f6-uKeflziE",
    "isNew": false,
    "summary": "An IOSH session on applying cultural maturity principles to safety, and why leadership and culture determine whether systems and procedures succeed.",
    "takeaways": [
      "Systems only work when the culture supports them.",
      "Assess where your safety culture sits on a maturity scale.",
      "Leaders set the pace of cultural improvement."
    ],
    "applyIt": "Run a short safety culture survey across sites to find where behaviours lag behind written procedures."
  },
  {
    "id": "qhse-020",
    "title": "Introduction to Incident Investigation",
    "department": "Quality & HSE",
    "topic": "Incident Investigation",
    "level": "Foundation",
    "source": "Professional Body",
    "channel": "NEBOSH",
    "publishDate": "2026-11-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/ZoTep65qQWY",
    "isNew": false,
    "summary": "NEBOSH introduces the purpose and basic method of investigating workplace incidents to find causes and prevent recurrence.",
    "takeaways": [
      "Investigate to learn, not to blame.",
      "Look for immediate, underlying and root causes.",
      "Track corrective actions to completion."
    ],
    "applyIt": "Use one standard incident investigation form across all sites and review open actions monthly."
  },
  {
    "id": "qhse-021",
    "title": "Why ISO 45003 Matters: Psychological Health and Safety",
    "department": "Quality & HSE",
    "topic": "Wellbeing",
    "level": "Practitioner",
    "source": "Regulator",
    "channel": "Health and Safety Executive (Peter Kelly)",
    "publishDate": "2026-11-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/ZR_tLcd0UdY",
    "isNew": false,
    "summary": "Peter Kelly of the UK Health and Safety Executive explains the importance of ISO 45003 guidance on managing psychosocial risks at work.",
    "takeaways": [
      "Psychosocial risks such as workload and stress are part of H&S.",
      "ISO 45003 gives guidance within an ISO 45001 system.",
      "Manage psychosocial hazards like any other risk."
    ],
    "applyIt": "Add workload, heat stress and fatigue for site teams to the HSE risk register with clear controls."
  },
  {
    "id": "ai-014",
    "title": "How the Midterm Results Change AI",
    "department": "AI News",
    "topic": "AI Policy",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-11-06",
    "duration": "24:41",
    "embedUrl": "https://www.youtube.com/embed/rSzMJZEgYeU",
    "isNew": false,
    "summary": "The AI Daily Brief analyses what the 2026 US midterm results mean for AI regulation and data center build-out, drawing on Pew and exit-poll data, as the host's analysis.",
    "takeaways": [
      "Voter concern focused on data centers more than AI itself.",
      "More AI rules are likely as model capabilities grow.",
      "Infrastructure developers will need better deals with local communities."
    ],
    "applyIt": "Track how new US and UAE AI rules could affect the AI tools and cloud providers the company relies on.",
    "videoDate": "2026-11-04"
  },
  {
    "id": "ai-015",
    "title": "How to Deslopify Your AI",
    "department": "AI News",
    "topic": "AI at Work",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief (with Niloofar Razi Howe)",
    "publishDate": "2026-11-06",
    "duration": "43:00",
    "embedUrl": "https://www.youtube.com/embed/QSZKZHeGZr4",
    "isNew": false,
    "summary": "An interview episode on spotting and removing low-quality, generic 'slop' from AI-generated work.",
    "takeaways": [
      "AI output needs human review before it is shared.",
      "Clear instructions and context reduce generic output.",
      "Quality checks should be built into AI workflows."
    ],
    "applyIt": "Set a rule that any AI-drafted client report or proposal is reviewed and edited by the responsible manager before sending.",
    "videoDate": "2026-11-02"
  },
  {
    "id": "ai-016",
    "title": "AI Won't Make Our Minds Useless, According to 400 Years of History",
    "department": "AI News",
    "topic": "AI and Work",
    "level": "Foundation",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-11-06",
    "duration": "27:00",
    "embedUrl": "https://www.youtube.com/embed/9VHxHcU0uVY",
    "isNew": false,
    "summary": "The AI Daily Brief looks at past technology shifts to examine fears that AI will weaken human thinking skills.",
    "takeaways": [
      "New technologies have long raised fears about human skills.",
      "How tools are used matters more than the tools themselves.",
      "Keep people practising core judgement skills."
    ],
    "applyIt": "Pair AI tool adoption with training so staff still learn the underlying technical and commercial skills.",
    "videoDate": "2026-11-01"
  },
  {
    "publishDate": "2026-11-07",
    "isNew": false,
    "id": "fin-022",
    "title": "Budgeting and Forecasting: From Strategy to Execution",
    "department": "Finance",
    "topic": "Budgeting & Forecasting",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "Corporate Finance Institute",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/HPDBgabluLM",
    "summary": "A CFI course module that links budgets to strategy, covers budgeting methods and forecasting techniques, and explains variance analysis between budget and forecast.",
    "takeaways": [
      "Link the budget to the business plan and strategic targets so it funds execution.",
      "Build forecasts from explicit drivers and compare them with the budget through variance analysis.",
      "Track a small set of financial and non-financial KPIs to test whether the budget is working."
    ],
    "applyIt": "Use driver-based forecasts and monthly variance reviews on Al Bonian FM maintenance contracts to catch cost overruns early."
  },
  {
    "publishDate": "2026-11-07",
    "isNew": false,
    "id": "lead-019",
    "title": "In Uncertain Times, Ask This Question Before You Make a Decision",
    "department": "Leadership",
    "topic": "Decision-Making",
    "level": "Executive",
    "source": "Professional Body",
    "channel": "Harvard Business Review",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/P9agz-KjGww",
    "summary": "Decisive founder Cheryl Strauss Einhorn argues that persistent volatility calls for resilience-focused decisions and offers a guiding question leaders can ask before acting.",
    "takeaways": [
      "Treat volatility as a lasting condition rather than something to wait out.",
      "Judge decisions by whether they build systems that can flex and endure, not only by fast recovery.",
      "Test a decision against a concrete case, as the speaker does with a COO dealing with a repeatedly late vendor."
    ],
    "applyIt": "When Al Bonian FM faces repeated subcontractor delays, use the same question to choose between a short-term fix and a resilient supply arrangement."
  },
  {
    "publishDate": "2026-11-07",
    "isNew": false,
    "id": "hr-022",
    "title": "From Orientation to Connection: A New Approach to Onboarding",
    "department": "HR",
    "topic": "Onboarding",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "SHRM",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/kbZHbHKV2M8",
    "summary": "A SHRM Honest HR episode in which Vanderbilt University staff describe redesigning onboarding from an administrative checklist into a structured experience that sets new hires up for engagement and retention.",
    "takeaways": [
      "Treat onboarding as a planned process that drives engagement and retention, not a paperwork checklist.",
      "Have systems, access and the workspace ready so new hires can start the real work early.",
      "Build connection and culture into the first days so new staff ask fewer basic questions."
    ],
    "applyIt": "Have supervisors at Al Bonian FM prepare access, PPE and a site induction before a new technician starts, so they can join live maintenance work quickly."
  },
  {
    "publishDate": "2026-11-07",
    "isNew": false,
    "id": "bd-018",
    "title": "How to Progress Customers Through the B2B Sales Funnel",
    "department": "Business Development",
    "topic": "B2B Sales Funnel",
    "level": "Foundation",
    "source": "Industry Expert",
    "channel": "Gartner",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/2CUg-9ucDng",
    "summary": "A Gartner sales-practice talk argues that B2B buyers complete six jobs across digital and in-person channels in a looping, non-linear path, so sellers should supply the information buyers need for each job.",
    "takeaways": [
      "Map the jobs buyers must complete and provide the specific information for each one.",
      "Expect buyers to revisit earlier stages rather than move in a straight line through the funnel.",
      "Align marketing and sales around buyer-enablement information that works in both digital and in-person channels."
    ],
    "applyIt": "Structure Al Bonian FM proposals and client pitches around what property owners, developers and government bodies need to decide at each stage."
  },
  {
    "publishDate": "2026-11-07",
    "isNew": false,
    "id": "it-017",
    "title": "Windows Server administration AZ-800 | Episode 4",
    "department": "IT",
    "topic": "Server Administration",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "Microsoft Learn",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/jFssZjDzuuk",
    "summary": "A Microsoft Learn episode covering secure Windows Server administration, the main admin tools, post-installation configuration and Just Enough Administration.",
    "takeaways": [
      "Use secure administration practices and suitable tools when managing Windows Server remotely.",
      "Complete post-installation configuration as a defined step before a server goes into service.",
      "Use Just Enough Administration to limit privileged access to the tasks each role needs."
    ],
    "applyIt": "Apply least-privilege remote administration and documented post-install builds to the on-premise servers that support Al Bonian FM's CAFM and Zoho Creator integrations."
  },
  {
    "publishDate": "2026-11-07",
    "isNew": false,
    "id": "fm-023",
    "title": "Shifting from a reactive 'firefighting' culture to a proactive one",
    "department": "Facilities Management",
    "topic": "Proactive Maintenance Culture",
    "level": "Executive",
    "source": "Professional Body",
    "channel": "Reliabilityweb TV",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/bAUQ_VVLVps",
    "summary": "A Reliabilityweb TV discussion on moving an asset management team from reactive firefighting toward proactive maintenance, including how to win buy-in from a younger team.",
    "takeaways": [
      "Diagnose whether the team is in firefighting mode before setting proactive targets.",
      "Build buy-in with the team, especially newer staff who have not yet worked with asset management concepts.",
      "Name the roadblocks openly, then work through them one at a time."
    ],
    "applyIt": "Use the same diagnosis across Al Bonian FM site teams to move technicians from reactive call-outs toward planned preventive work tracked in CAFM."
  },
  {
    "publishDate": "2026-11-07",
    "isNew": false,
    "id": "pv-024",
    "title": "Detailed Home Inspection According to a Standard of Practice",
    "department": "Property Inspection & Valuation",
    "topic": "Inspection Standards of Practice",
    "level": "Foundation",
    "format": "Process",
    "source": "Professional Body",
    "channel": "InterNACHI",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/9fsjyXLg76o",
    "summary": "An InterNACHI class that walks through a full residential inspection against the InterNACHI Standards of Practice, starting with the roof and using the standard as the outline for reporting.",
    "takeaways": [
      "Use a recognised standard of practice as the minimum scope and as the outline for the report.",
      "Inspect in a fixed sequence so every component in scope is covered and recorded.",
      "Report only what is visually observed, and state clearly what the inspection did not cover."
    ],
    "applyIt": "Use a standards-based checklist with visual-only reporting for Al Bonian FM snagging and property inspection reports so defects are recorded consistently."
  },
  {
    "id": "ai-017",
    "title": "Companies Are Spending 5x More on AI Now",
    "department": "AI News",
    "topic": "Enterprise AI Spend",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-11-08",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/INC89yHLexM",
    "isNew": false,
    "summary": "The AI Daily Brief walks through Menlo Ventures' fourth State of Enterprise AI report, which estimates enterprise AI spend at almost $177 billion in 2026 as agents shift budgets from seats to tokens. The episode's headlines also cover the AI stock drawdown, doubts around the Anthropic IPO and METR's report on faster AI-led research.",
    "takeaways": [
      "Menlo estimates average spend per enterprise rose about 4.7x, roughly 2.5 times what companies had budgeted.",
      "Budgets built around per-seat pricing are colliding with per-token costs driven by AI agents.",
      "Buyers are choosing frontier-model capability over cost, with frontier models taking 63% of spend."
    ],
    "applyIt": "Review how Al Bonian FM budgets for AI tools and set usage-based cost tracking before rolling out any AI agents across the team.",
    "videoDate": "2026-11-06"
  },
  {
    "id": "lead-020",
    "title": "Why Optimistic Leaders Get Better Results",
    "department": "Leadership",
    "topic": "Resilient Optimism",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "Harvard Business Review",
    "publishDate": "2026-11-09",
    "duration": "27:19",
    "embedUrl": "https://www.youtube.com/embed/YLN930f7RE0",
    "isNew": false,
    "summary": "Michelle Gielan, author of Resilient Optimism, tells HBR that rational optimism means assessing reality realistically while believing your behaviour makes a difference. She cites an 11-year data set of more than 25,000 business professionals linking high optimism to higher productivity, stronger engagement and lower burnout.",
    "takeaways": [
      "Rational optimism combines a realistic read of the situation with the belief that your next action matters.",
      "Highly optimistic professionals were reported as three times more likely to be highly engaged and five times less likely to burn out.",
      "Managers can build it by being mindful of the information they take in and by giving specific recognition and gratitude to the team."
    ],
    "applyIt": "Open your next Al Bonian FM site team briefing by naming the real operational problem and then asking each supervisor for one action they will take this week."
  },
  {
    "id": "ai-018",
    "title": "How a Data Center Slowdown Benefits Big Tech",
    "department": "AI News",
    "topic": "AI Infrastructure and Policy",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-11-09",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/ssEWGHjKHTM",
    "isNew": false,
    "summary": "The AI Daily Brief argues that a policy-driven slowdown in US data center build-out after the midterm elections may help hyperscalers lower capex forecasts without a market crash. It notes that Google, Meta, Amazon and Microsoft all came in under their Q3 capex targets, citing construction delays.",
    "takeaways": [
      "Markets rose after the midterms, with the S&P 500 up 1.6% and the Mag 7 adding about a trillion dollars in value.",
      "Supply-chain, labour and power constraints were already slowing data center construction before any new regulation.",
      "Democratic candidates are pushing data centers to pay for their own energy, recycle water and get community consent."
    ],
    "applyIt": "Ask Al Bonian FM's IT lead to check whether any planned AI or cloud tool purchases depend on vendors exposed to data center capacity or pricing changes.",
    "videoDate": "2026-11-05"
  },
  {
    "id": "it-018",
    "title": "Can Your AI Use Sensitive Data Safely? 5 Capabilities You Need",
    "department": "IT",
    "topic": "AI Data Security",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "IBM Technology",
    "publishDate": "2026-11-11",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/jnP9AgtX0qo",
    "isNew": false,
    "summary": "IBM's Jeff Crume sets out five controls for using sensitive data with AI systems: visibility, classification, residency and sovereignty, access control, and evidence. He explains the difference between data residency, sovereignty and localization, and the four As of identity and access management.",
    "takeaways": [
      "You cannot protect sensitive data you cannot see, so build a single view of where it lives.",
      "Classify data automatically before AI consumes it, and know which jurisdiction's laws apply.",
      "Keep immutable audit trails showing where data moved and which AI workloads used it."
    ],
    "applyIt": "Ask the IT lead to list which AI tools staff use at Al Bonian FM and confirm client and tenant data is classified and access-controlled before any tool can reach it."
  },
  {
    "id": "ai-019",
    "title": "Agentic Video is Real and Here's What You Should Try",
    "department": "AI News",
    "topic": "Agentic Video",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-11-11",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/M-o7viCDaBw",
    "isNew": false,
    "summary": "The AI Daily Brief explains eight changes that now let AI agents edit, animate and produce video from plain-language instructions, including AI that can watch footage and connectors that pull in meeting and call recordings. It then outlines when video beats a document and three levels for getting started.",
    "takeaways": [
      "Video editing is becoming a conversation with an AI agent rather than a timeline task.",
      "Video suits repeated explanations, onboarding and time-poor audiences who will not read a document.",
      "Start by editing existing recordings, then move to animated updates and recurring video pipelines."
    ],
    "applyIt": "Pilot a short AI-edited highlight video of a toolbox talk or site-handover briefing for FM supervisors in Dubai instead of circulating another written update.",
    "videoDate": "2026-11-09"
  },
  {
    "id": "it-019",
    "title": "Spec-Driven Development vs. Waterfall: What's Different for AI Coding?",
    "department": "IT",
    "topic": "AI-Assisted Software Delivery",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "IBM Technology",
    "publishDate": "2026-11-12",
    "duration": "7:38",
    "embedUrl": "https://www.youtube.com/embed/GpZ5T51jE4U",
    "isNew": false,
    "summary": "IBM's Cedric Clyburn compares spec-driven development with the waterfall method and explains that a spec kept in a short build-validate-refine loop gives AI coding agents the context they need. He notes specs can also carry security and governance requirements such as authentication, no personal data in logs and no hard-coded secrets.",
    "takeaways": [
      "A frozen up-front spec handed to an AI agent is just waterfall that fails faster; keep the spec iterative.",
      "Version-control the spec beside the code so it guides implementation, testing and validation.",
      "Write security and compliance requirements into the spec early, but skip specs for quick bug fixes."
    ],
    "applyIt": "Ask the IT lead to write a one-page spec, including access-control and data-handling rules, before any AI-assisted work on the Al Bonian FM work-order or tenant-portal tools."
  },
  {
    "id": "ai-020",
    "title": "Fable 5.2 vs Opus 5.5 and When to Use Each",
    "department": "AI News",
    "topic": "Frontier Model Release",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-11-12",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/mJMKygU_G5g",
    "isNew": false,
    "summary": "The AI Daily Brief reviews Anthropic's Fable 5.2 release, covering its benchmark results, a 20% per-token price cut and the very high cost per task at max effort. It then weighs early user reactions on when Opus 5.5 remains the better everyday choice.",
    "takeaways": [
      "Fable 5.2 leads most benchmarks, but gains in agentic knowledge work are modest versus Opus 5.5.",
      "Per-token prices fell 20%, yet max-effort runs cost far more per task than Opus 5.5.",
      "Reserve the top model for ambitious tasks and use lower effort settings for routine work."
    ],
    "applyIt": "Have the IT lead check which AI model tier Al Bonian FM staff use and set a default of a cheaper tier for routine reporting, reserving the premium model for complex analysis.",
    "videoDate": "2026-11-10"
  },
  {
    "id": "ai-021",
    "title": "Jensen Huang Is Out. Everything in AI Is Now Up for Grabs.",
    "department": "AI News",
    "topic": "AI Industry Leadership & Policy",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-11-14",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/Dt7Q_VQxGHc",
    "isNew": false,
    "summary": "The AI Daily Brief covers Nvidia's announcement that Jensen Huang is stepping down as CEO and leaving the board, with CFO Colette Kress named interim CEO and Harvey C. Jones its first chairman. The episode recaps the week of reporting that preceded it and looks at what changes for the AI industry, including China policy and the financing behind the AI build-out.",
    "takeaways": [
      "Nvidia named Colette Kress interim CEO and Harvey C. Jones its first-ever chairman.",
      "Reporting had said Nvidia had no succession plan, highlighting key-person risk at a major AI supplier.",
      "Chip export policy and AI financing commitments are the areas most likely to shift next."
    ],
    "applyIt": "Ask the IT lead whether any Al Bonian FM tools depend on a single AI or hardware vendor, and note a fallback option for each.",
    "videoDate": "2026-11-12"
  },
  {
    "id": "ai-022",
    "title": "Wall Street Has No Idea What Anthropic Is Worth",
    "department": "AI News",
    "topic": "AI Industry & Markets",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-11-16",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/gCOMQPMhIL0",
    "isNew": false,
    "summary": "Covers Anthropic's IPO pricing, with a reported ask of $70-78 per share implying a $1.25-1.4 trillion valuation and a raise of roughly $57-64 billion. It also discusses the bull and bear arguments on valuation, including run-rate revenue reported at $81 billion and the disclosed compute commitments.",
    "takeaways": [
      "Anthropic's IPO paperwork reportedly implied a valuation of $1.25-1.4 trillion, and the FT reported banks considering a top-end of $1.5 trillion after strong demand.",
      "Run-rate revenue was reported up $10 billion in October to $81 billion, driven mainly by coding-agent use.",
      "Updated filings disclosed $10 billion in new Microsoft and Google compute commitments and a $35 billion Lambda deal that could be cancelled."
    ],
    "applyIt": "Ask the IT lead to list which AI vendors Al Bonian FM depends on and note a fallback for any that rely on a single provider.",
    "videoDate": "2026-11-11"
  },
  {
    "id": "it-020",
    "title": "The $6B Binance heist, Meta's AI bug tests and looming quantum deadlines",
    "department": "IT",
    "topic": "Cybersecurity",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "IBM Technology",
    "publishDate": "2026-11-17",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/NuL5VFS8Prs",
    "isNew": false,
    "summary": "IBM's Security Intelligence panel discusses the Binance heist, in which about $6.34 billion was stolen after employee devices were compromised via an infected package manager and a fake job-interview assignment, with about $2.85 billion recovered or frozen. The panellists argue that attackers ignore organisational silos and that teams should automate containment, such as isolating devices and revoking tokens, rather than rely on human-paced playbooks.",
    "takeaways": [
      "Attackers researched the target and used believable pretexts to gain an initial foothold on employee devices.",
      "Security teams work in silos (identity, secrets, SOC) while attackers do not, so coordination matters.",
      "Detection should trigger containment automatically, with people then investigating what could come next."
    ],
    "applyIt": "Ask the IT lead to confirm that a compromised staff laptop at Al Bonian FM can be isolated and its sessions and tokens revoked within minutes, and to document who approves it."
  },
  {
    "id": "it-021",
    "title": "Is AI Really Superintelligence? ANI, AGI & ASI Explained",
    "department": "IT",
    "topic": "AI Fundamentals & Governance",
    "level": "Foundation",
    "source": "Industry Expert",
    "channel": "IBM Technology",
    "publishDate": "2026-11-18",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/0MvcuIrects",
    "isNew": false,
    "summary": "IBM's Jeff Crume defines intelligence as the ability to perceive, think, learn and act, then compares narrow AI (ANI), general AI (AGI) and superintelligence (ASI). He argues today's AI is still narrow and that more capable systems need security, testing, governance and human control.",
    "takeaways": [
      "Today's AI is narrow: very strong at some tasks and unreliable at others, including factual errors (hallucinations).",
      "The video frames the risk as capability minus control, so guardrails must grow with capability.",
      "Safeguards named include security, testing and evaluation, governance and keeping humans in the loop."
    ],
    "applyIt": "Ask the IT lead to define which tasks at Al Bonian FM an AI tool may perform unattended and which need human approval, and record this in a short AI-use policy."
  },
  {
    "id": "ai-023",
    "title": "Washington Fired Jensen Huang",
    "department": "AI News",
    "topic": "AI Policy & Chips",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-11-18",
    "duration": "26:06",
    "embedUrl": "https://www.youtube.com/embed/1kf1QWG_YKQ",
    "isNew": false,
    "summary": "Examines the fallout from Jensen Huang's departure as Nvidia CEO and argues it marks the start of a new period in Washington in which China hawks are ascendant. Reports lawmakers' statements that AI chip export-control bills are likely to move in the lame-duck session, probably attached to the NDAA.",
    "takeaways": [
      "House Speaker Mike Johnson spoke of a developing consensus in Congress on chip export controls.",
      "Senate Majority Leader John Thune said passing chip controls was becoming a high probability.",
      "Chip export legislation was already expected on the lame-duck agenda, attached to the NDAA."
    ],
    "applyIt": "Ask the IT lead to list which AI and hardware suppliers Al Bonian FM relies on and flag any exposed to export-control or supply changes.",
    "videoDate": "2026-11-14"
  },
  {
    "id": "ai-024",
    "title": "How Business AI Use is Changing",
    "department": "AI News",
    "topic": "Enterprise AI Adoption",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-11-19",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/YN4fId6Jn8k",
    "isNew": false,
    "summary": "Reviews three new studies of enterprise AI behaviour (Databricks, Arcana Research and the Ramp AI Index), which suggest leading companies are using price competition between models to grow usage faster than spend. Reports that Ramp saw token usage up 36% in a month against only 2% more spend, and that Databricks customers using two or more model providers rose to 72%.",
    "takeaways": [
      "Ramp found usage up 36% in a month while spend rose only 2%, as average token prices fell 21% across OpenAI and Anthropic in October.",
      "Databricks reports 72% of companies on its gateway now use two or more model providers, so cost per successful task matters more than raw token price.",
      "Arcana's survey found two-thirds of Global 2000 leaders lack visibility into what they spend on model and API usage."
    ],
    "applyIt": "Ask the IT lead to list every AI tool Al Bonian FM pays for and track its monthly cost against the tasks it completes, so spend is judged per outcome.",
    "videoDate": "2026-11-17"
  },
  {
    "id": "ai-025",
    "title": "Why the AI Kids Hate Astra 6.2",
    "department": "AI News",
    "topic": "AI Model Releases",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-11-20",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/uSzew8QPRX0",
    "isNew": false,
    "summary": "Reviews the first reactions to OpenAI's GPT-6.2 Astra and Sol releases, which drew harsh early impressions from some testers and a regression on the Artificial Analysis coding agent index. It also reports that Astra's cost per task fell 35% to $4, and argues OpenAI is tuning for efficiency and professional work beyond coding.",
    "takeaways": [
      "Artificial Analysis measured GPT-6.2 Astra at $4 per task versus $6.24 for GPT-6 Astra, a 35% cost reduction.",
      "Both new models regressed on the AA coding agent index, which shaped the negative early narrative.",
      "The host's advice is to test new models on your own workflows rather than rely on first-day reviews."
    ],
    "applyIt": "Ask the IT lead to run a small side-by-side trial of the new model on two routine Al Bonian FM tasks, such as drafting work-order summaries, and compare cost and quality before changing tools.",
    "videoDate": "2026-11-18"
  },
  {
    "id": "it-022",
    "title": "Software Supply Chain Security: What AI Coding Changes",
    "department": "IT",
    "topic": "Cybersecurity",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "IBM Technology",
    "publishDate": "2026-11-21",
    "duration": "9:39",
    "embedUrl": "https://www.youtube.com/embed/iv32wI3MBpw",
    "isNew": false,
    "summary": "IBM Technology explains that most of an application's code comes from dependencies, container images, build pipelines and now AI-generated code, using Log4j and SolarWinds as examples of supply chain attacks. It sets out four practical steps: know what is in your software with an SBOM, check early and automatically, verify independently, and prove provenance.",
    "takeaways": [
      "An SBOM (software bill of materials) lets you quickly see which components and versions are affected when a new critical vulnerability appears.",
      "Automated early checks for vulnerable dependencies and exposed secrets are cheaper than finding problems near release.",
      "AI agents should be treated like a fast new supplier: review their output with a separate model or session."
    ],
    "applyIt": "Ask the IT lead to request an SBOM or dependency list from each software vendor behind Al Bonian FM's CAFM and work-order systems and record who patches what."
  },
  {
    "id": "ai-026",
    "title": "5 Questions Shaping AI This Week",
    "department": "AI News",
    "topic": "AI Industry & Markets",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-11-21",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/X8Nfe1smEYI",
    "isNew": false,
    "summary": "Host NLW frames the week around Anthropic's IPO, with a reported valuation target of $1.25 to $1.4 trillion and a raise of $57 to $64 billion plus a $26 billion private placement. He also covers Anthropic's disclosed compute commitments of over $900 billion, the campaign to bring Jensen Huang back to Nvidia, and three export control bills headed into NDAA negotiations.",
    "takeaways": [
      "Anthropic's disclosed compute commitments exceed $900 billion over a decade, with $71 billion due in the next year.",
      "Once Anthropic is public, quarterly results will give fresh evidence on whether AI demand justifies its cost.",
      "Three chip export control bills are set for NDAA negotiations, which must pass by year-end."
    ],
    "applyIt": "Ask the IT lead to note which AI vendors Al Bonian FM depends on and to check each contract for price-change and supply-continuity terms before year-end renewals.",
    "videoDate": "2026-11-16"
  },
  {
    "id": "lead-021",
    "title": "Block's Jack Dorsey on Building a Company Around Intelligence",
    "department": "Leadership",
    "topic": "Organisation Design",
    "level": "Executive",
    "source": "Professional Body",
    "channel": "Harvard Business Review",
    "publishDate": "2026-11-22",
    "duration": "34:36",
    "embedUrl": "https://www.youtube.com/embed/H2qTWKS8cm0",
    "isNew": false,
    "summary": "Block cofounder Jack Dorsey tells HBR's Alison Beard why he reorganised the company around functions and then around an 'intelligence', arguing that a company is itself a technology for moving information and accountability. He describes a flatter structure of individual contributors, directly responsible individuals and coaches instead of command and control.",
    "takeaways": [
      "A company's hierarchy is a technology for information flow, and it can be redesigned when information becomes easier to query.",
      "Roles can be simplified to individual contributors, directly responsible individuals and coaches who help people master their craft.",
      "When building is easy, good judgment about what to ship and maintain becomes the scarce skill."
    ],
    "applyIt": "Ask each Al Bonian FM department head to name one recurring approval or report chain that slows site decisions and test giving the supervisor direct access to the data to decide."
  },
  {
    "id": "it-023",
    "title": "4 Types of AI Agent Loops: From Human-Led to Autonomous",
    "department": "IT",
    "topic": "AI Agents",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "IBM Technology",
    "publishDate": "2026-11-22",
    "duration": "9:08",
    "embedUrl": "https://www.youtube.com/embed/4LINhsEZEDI",
    "isNew": false,
    "summary": "IBM Technology explains that every AI agent works in a loop of goal, action, observation and adjustment, and that loops differ in who starts them and who judges them. It compares interactive, delegated, scheduled and event-driven loops, with human review shrinking to exceptions in the most autonomous type.",
    "takeaways": [
      "Interactive loops keep a person starting and judging each turn, which suits fuzzy tasks without a clear finish line.",
      "Delegated and scheduled loops add a stopping condition and a clock, with a human reviewing the finished result.",
      "Event-driven loops are triggered by events and reviewed by another agent, so people only see the exceptions."
    ],
    "applyIt": "Ask the IT lead to list two repetitive IT tasks, such as overdue work-order reports, and decide which loop type fits each before any agent tool is trialled."
  },
  {
    "id": "ai-027",
    "title": "The 10 Biggest Days in AI History",
    "department": "AI News",
    "topic": "AI Industry & Markets",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-11-22",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/xskAzAc_0ws",
    "isNew": false,
    "summary": "On the day Anthropic began trading, host NLW counts down ten dates that shaped generative AI, from OpenAI's founding and the launch of ChatGPT to the DeepSeek sell-off and the shift to agents. He argues the IPO ends AI's private era and starts a more public, transparent one.",
    "takeaways": [
      "ChatGPT reached a million users in five days and 100 million within five weeks.",
      "DeepSeek's release erased about $589 billion of Nvidia's value in one day on 27 January 2025.",
      "Anthropic priced its IPO at $83, above its $70 to $78 range, giving the public direct exposure to AI builders."
    ],
    "applyIt": "Ask the IT lead to brief the management team in ten minutes on which AI vendors Al Bonian FM relies on and how dependent each tool is on a single provider.",
    "videoDate": "2026-11-19"
  },
  {
    "id": "fin-023",
    "title": "Citigroup CEO Jane Fraser at Bloomberg Newsmakers Event",
    "department": "Finance",
    "topic": "AI Financing & Banking Risk",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "Bloomberg Television",
    "publishDate": "2026-11-24",
    "duration": "46:00",
    "embedUrl": "https://www.youtube.com/embed/WjEktpP4P6E",
    "isNew": false,
    "summary": "Citi CEO Jane Fraser discusses the Anthropic IPO, the financing risks of the AI build-out, and why rate hikes or credit card rate caps would not fix affordability driven by supply constraints. She also describes how Citi manages AI financing exposure and expects tokenization to win over stablecoins over time.",
    "takeaways": [
      "Banks must manage the largest capital-intensive build-out in modern history with limit structures, underwriting and collateral review.",
      "Fraser sees the $1.7 trillion private credit market as manageable and not systemic today, but wants more granularity on retail exposure.",
      "Rate hikes will not fix inflation driven by diesel and housing supply shortages."
    ],
    "applyIt": "Ask the finance manager to review the largest subcontractor and client payment concentrations at Al Bonian FM and set exposure limits for each, as banks do for large credit risks."
  },
  {
    "id": "lead-022",
    "title": "How to Fix a Broken Hierarchy | Nir Halevy on Level Up",
    "department": "Leadership",
    "topic": "Psychological Safety & Hierarchy",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "Stanford Graduate School of Business",
    "publishDate": "2026-11-24",
    "duration": "58:59",
    "embedUrl": "https://www.youtube.com/embed/MT6cMeg_eb4",
    "isNew": false,
    "summary": "Stanford GSB professor Nir Halevy discusses his book Level Up and argues that hierarchies are not inherently good or bad, with psychological safety separating those that succeed from those that harm people. He presents the CPR repair framework of common value, pluralism and relatedness.",
    "takeaways": [
      "Broken hierarchies show three symptoms: ultra-competitive, unjust and unstable.",
      "Psychological safety is what lets people raise safety and quality concerns without fear of punishment.",
      "Two quick actions: write a handwritten gratitude letter and ask to co-lead an assignment."
    ],
    "applyIt": "At the next site supervisors' meeting, ask each supervisor to name one concern they hesitated to raise with their manager and agree a simple way to raise it without blame."
  },
  {
    "id": "it-024",
    "title": "Why AI Agents Need RAG + Observability",
    "department": "IT",
    "topic": "AI Agents & Observability",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "IBM Technology",
    "publishDate": "2026-11-24",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/hvnPWgfmvyI",
    "isNew": false,
    "summary": "IBM Technology's Matt Aiken explains how retrieval-augmented generation gives AI agents documented knowledge while observability adds live metrics, logs and traces. He walks through investigating a hybrid transaction with both, and stresses keeping human operators in control.",
    "takeaways": [
      "RAG grounds an agent in documented system knowledge.",
      "Observability adds live logs, metrics and traces so the agent works from current evidence.",
      "Combining both turns AI context into evidence, impact and next steps, with humans still in control."
    ],
    "applyIt": "Ask the IT lead to list which systems at Al Bonian FM have usable documentation and live monitoring before any AI agent is trialled on incident investigation."
  },
  {
    "id": "it-025",
    "title": "What Is Sovereign AI? Data, Models & AI Agents Explained",
    "department": "IT",
    "topic": "AI Governance",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "IBM Technology",
    "publishDate": "2026-11-26",
    "duration": "8:42",
    "embedUrl": "https://www.youtube.com/embed/OX9-zSfT4xI",
    "isNew": false,
    "summary": "IBM Technology's Sam Anthony explains that AI sovereignty goes beyond data residency to cover models, infrastructure, inference location, governance and AI agents. He argues policies must become continuously enforced controls and that a fast, governed path keeps teams from bypassing oversight.",
    "takeaways": [
      "Data sovereignty alone does not give sovereign AI; the full AI lifecycle must be governed.",
      "Sovereignty is a spectrum: sensitive workloads may stay in-house while others use public cloud.",
      "Agents need clear limits on what they may do, with actions that can be reconstructed and audited."
    ],
    "applyIt": "Ask the IT lead to list every AI tool currently used by Al Bonian FM teams and note where each processes data, before approving any further AI trials."
  },
  {
    "id": "ai-028",
    "title": "Jensen is Back as CEO After White House Advocacy",
    "department": "AI News",
    "topic": "AI Industry & Governance",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief: Artificial Intelligence News",
    "publishDate": "2026-11-26",
    "videoDate": "2026-11-23",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/3m3nnfJfAxA",
    "isNew": false,
    "summary": "The AI Daily Brief reports that Nvidia's board reinstated Jensen Huang as CEO on 23 November, 11 days after his resignation, citing input from senior US government levels. The episode discusses the market reaction and the wider question of the relationship between state and private power.",
    "takeaways": [
      "Nvidia's board said it received input from senior US government levels before reinstating its CEO.",
      "Markets reacted sharply, with Nvidia shares rising strongly on the news.",
      "The episode frames the event as a test of how state and private power interact around AI."
    ],
    "applyIt": "Ask IT and Procurement at Al Bonian FM to note which AI vendors the company depends on and whether any single-supplier concentration needs a fallback plan."
  },
  {
    "id": "qhse-022",
    "title": "RIPE for Change: Remote Isolation of Process Equipment",
    "department": "Quality & HSE",
    "topic": "Process Safety & Emergency Isolation",
    "level": "Practitioner",
    "source": "Regulator",
    "channel": "U.S. Chemical Safety Board",
    "publishDate": "2026-11-26",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/8lkIFYpI0p8",
    "isNew": false,
    "summary": "The US Chemical Safety Board's safety video, released 12 November 2026, reviews three major fires in which manual or locally controlled valves could not be safely reached, so fires burned from several days to over a month. It repeats the Board's recommendations that remote isolation be used where appropriate.",
    "takeaways": [
      "Hazardous releases escalate when isolation valves can only be operated manually near the hazard.",
      "Remote isolation lets workers stop the flow of fuel to a fire from a safe place.",
      "Existing industry guidance on remote isolation has not been consistently followed."
    ],
    "applyIt": "Walk the plant rooms and fuel or gas supply points at one Al Bonian FM client site and confirm each emergency shut-off can be reached safely during a fire."
  },
  {
    "id": "lead-023",
    "title": "FedEx's Raj Subramaniam on Innovating at the Speed of Global Commerce",
    "department": "Leadership",
    "topic": "Leading Transformation",
    "level": "Executive",
    "source": "Professional Body",
    "channel": "Harvard Business Review",
    "publishDate": "2026-11-27",
    "duration": "28:50",
    "embedUrl": "https://www.youtube.com/embed/k4bA82LtyVk",
    "isNew": false,
    "summary": "Recorded at HBR's Innovation Summit, FedEx CEO Raj Subramaniam tells Adi Ignatius how FedEx is transforming its network, digital capabilities and organisation around the customer. He says AI transformation must be CEO-led and is a business play rather than a technology play.",
    "takeaways": [
      "Transformation at FedEx combines network redesign, digital and AI capability, and a single 'One FedEx' organisation.",
      "AI works best when structured in layers (efficiency, customer value, supply chain orchestration) rather than chasing individual use cases.",
      "AI transformation has to be led from the top because business and technology boundaries are disappearing."
    ],
    "applyIt": "Ask each Al Bonian FM department head to name one process where data could predict problems before clients see them, and sponsor it personally rather than delegating it to IT."
  },
  {
    "id": "ai-029",
    "title": "How to Talk About AI at Thanksgiving",
    "department": "AI News",
    "topic": "AI in Society",
    "level": "Foundation",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-11-27",
    "videoDate": "2026-11-25",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/9DrvWVeBZEM",
    "isNew": false,
    "summary": "The AI Daily Brief walks through about 15 common questions sceptics ask about AI, including jobs, children's use, environmental impact, the bubble debate and who is in charge. The host gives his own view on each and argues that wider society should have a say in how AI develops.",
    "takeaways": [
      "So far AI job disruption is not clearly visible in employment statistics, though entry-level hiring is a concern worth watching.",
      "The bubble question comes down to demand growth and pricing versus how infrastructure build-out is funded.",
      "Showing people practical uses of AI persuades more than arguing the case."
    ],
    "applyIt": "Run a short team huddle at Al Bonian FM where staff share one practical AI use and one concern, so adoption planning starts from real questions."
  },
  {
    "id": "lead-024",
    "title": "Amazon's Andy Jassy on What Amazon Looks For in Future Leaders",
    "department": "Leadership",
    "topic": "Leadership Qualities",
    "level": "Foundation",
    "source": "Training Academy",
    "channel": "Harvard Business School",
    "publishDate": "2026-11-28",
    "duration": "1:56",
    "embedUrl": "https://www.youtube.com/embed/p3IUitcmbNk",
    "isNew": false,
    "summary": "Amazon CEO Andy Jassy explains the qualities Amazon looks for when hiring: smart people with high judgment and comfort in ambiguity, who are both strategic and willing to work in the details. He adds that attitude and a strong capacity to keep learning matter more than many expect.",
    "takeaways": [
      "Leaders who operate in ambiguity need high judgment and comfort with uncertainty.",
      "Good ideas on a whiteboard are not enough; you must solve the details when things do not work.",
      "Attitude and reliability (hard work, humility, teamwork, doing what you said) carry a large share of success, as does willingness to keep learning."
    ],
    "applyIt": "In your next Al Bonian FM hiring or promotion round, add one question on how the candidate handled an ambiguous situation and followed through on the details."
  },
  {
    "id": "it-026",
    "title": "Vibe Coding vs. Agentic Coding: Which Should You Use?",
    "department": "IT",
    "topic": "AI-Assisted Development",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "IBM Technology",
    "publishDate": "2026-11-28",
    "duration": "8:37",
    "embedUrl": "https://www.youtube.com/embed/h4tHDFCPmQE",
    "isNew": false,
    "summary": "IBM's Grace Ableidinger compares vibe coding with agentic coding across context, planning, testing, validation and security. The video explains which approach suits prototypes, production features and complex code changes.",
    "takeaways": [
      "Vibe coding suits rapid prototypes but carries risks in AI-generated code.",
      "Agentic coding adds planning, testing and validation for production work.",
      "Give coding agents focused context and secure them with guardrails."
    ],
    "applyIt": "Ask your IT team to set a simple rule for Al Bonian FM: vibe coding only for throwaway prototypes, agentic workflows with testing and review for anything touching live systems."
  },
  {
    "id": "ai-030",
    "title": "When AI Labs Rival Nations",
    "department": "AI News",
    "topic": "AI Power and Governance",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-11-28",
    "videoDate": "2026-11-22",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/_KDnFZ3uuC8",
    "isNew": false,
    "summary": "This Long Read Sunday episode covers the 'Misanthropic Statement' signed by safety advocates and accelerationists after Anthropic's IPO, and the debate over whether AI labs now hold state-like influence. It also looks at the idea of 'handoverism' and why many AI startups are converging on enterprise AI transformation services.",
    "takeaways": [
      "Signers disagree on motives but share concern about concentrated power in a single AI lab.",
      "The host argues large AI firms may warrant governance norms closer to those applied to governments.",
      "Several AI infrastructure companies are moving up the value chain toward selling business outcomes."
    ],
    "applyIt": "Add an AI supplier-concentration check to Al Bonian FM's vendor reviews so you know which critical tools depend on a single AI provider."
  },
  {
    "id": "ai-031",
    "title": "AI is Too Big to Fail",
    "department": "AI News",
    "topic": "AI Economy and Policy",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-11-29",
    "videoDate": "2026-11-27",
    "duration": "26:51",
    "embedUrl": "https://www.youtube.com/embed/jEVuZeU9yoA",
    "isNew": false,
    "summary": "The host examines Senator Schiff's planned no-bailout resolution and asks whether Washington could actually let the AI industry fail, given its role in GDP growth and national security. He argues that any rescue would look very different from the 2008 bank bailouts, and he highlights debt-funded data centre build-outs and revenue concentration as risks.",
    "takeaways": [
      "AI investment accounts for a large share of recent US economic growth.",
      "Data centre funding has shifted from free cash flow to debt, which raises risk.",
      "Lab revenue is concentrated, with about 80% reported to come from 1% of customers."
    ],
    "applyIt": "Ask Al Bonian FM's IT and procurement leads which critical software depends on a single AI provider, and note a fallback option for each."
  },
  {
    "id": "fin-024",
    "title": "The Leader's Forum | JPMorganChase's Jamie Dimon (MBA 1982) on Predicting the Future",
    "department": "Finance",
    "topic": "Risk Management",
    "level": "Executive",
    "source": "Training Academy",
    "channel": "Harvard Business School",
    "publishDate": "2026-11-30",
    "duration": "1:13",
    "embedUrl": "https://www.youtube.com/embed/tD9SVXDTvW0",
    "isNew": false,
    "summary": "JPMorgan Chase CEO Jamie Dimon says great businesses keep investing year after year in technology, people and operations, and that the bank manages risk by looking at a wide range of possible outcomes rather than a single budget or plan. He describes a 'fortress' approach to the balance sheet, accounting, liquidity and management, and says guessing the future is less useful than weighing possibilities and probabilities.",
    "takeaways": [
      "Focus on the inputs you control (technology, people, operations), not just the outputs.",
      "Manage risk against a wide range of outcomes, not a single budget or plan.",
      "Do not bet the company on your own opinion of what will happen."
    ],
    "applyIt": "In Al Bonian FM's next budget review, ask finance to model a low, base and high case for contract renewals and client payment delays, and confirm the cash reserve still holds in the low case."
  },
  {
    "id": "it-027",
    "title": "AI Agent Architecture: Where Does Your Agent Actually Run?",
    "department": "IT",
    "topic": "AI Agent Deployment",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "IBM Technology",
    "publishDate": "2026-11-30",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/_iTbNy5aOR0",
    "isNew": false,
    "summary": "IBM's Legare Kerrison explains that an AI agent is really four workloads: model inference, the agent loop, tool actions and persistent state, each with different resource, security and failure profiles. She recommends sandboxing the action plane and keeping state outside the agent process so work can resume after a restart.",
    "takeaways": [
      "Scale each of the four workloads on its own signal rather than with one autoscaler.",
      "Give tool actions their own short-lived credentials so model output never inherits the agent's keys.",
      "Checkpoint before every tool call and make calls safe to retry."
    ],
    "applyIt": "Before Al Bonian FM lets any AI agent touch work-order or client data, ask your IT team four questions: where the model runs, where the loop runs, what the tools can reach and as whom, and where state survives a restart."
  },
  {
    "id": "ai-032",
    "title": "What Happens to AI Now",
    "department": "AI News",
    "topic": "AI Policy and Markets",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-11-30",
    "videoDate": "2026-11-24",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/-olL-f4RGrw",
    "isNew": false,
    "summary": "The host examines Jensen Huang's return to Nvidia, the president's role in the board's decision and the political fallout ahead for Huang and for the AI industry. The headlines cover an Anthropic mathematician's claimed proof of the Riemann hypothesis, reports of SpaceX AI struggles, and a new open model built on looped transformers.",
    "takeaways": [
      "Huang's reinstatement turned a tech and China-policy story into a potential political scandal, with congressional scrutiny expected.",
      "The claimed Riemann hypothesis proof, published as 17 million lines of Lean, should not be treated as settled until it is independently verified.",
      "Anthropic's IPO is increasingly criticised as a liquidity grab, which adds to the narrative pressure on AI."
    ],
    "applyIt": "Ask Al Bonian FM's IT and procurement leads to list critical suppliers that depend on a single AI or chip provider, and note a fallback option for each."
  },
  {
    "id": "it-028",
    "title": "Why AI Agents Need Sandboxes for Security & Access Control",
    "department": "IT",
    "topic": "AI Agent Security",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "IBM Technology",
    "publishDate": "2026-12-01",
    "duration": "6:19",
    "embedUrl": "https://www.youtube.com/embed/iR4Cy-RURbo",
    "isNew": false,
    "summary": "IBM's Legare Kerrison explains that giving AI agents more access also raises risk, including prompt injection against the agent. She shows how sandboxes with default-deny policies, secret isolation and a supervisor enforcing access controls keep an agent inside its security boundary.",
    "takeaways": [
      "Default-deny policies limit what a sandboxed agent can reach, which reduces the impact of prompt injection.",
      "Keep secrets and logins isolated so the agent never holds them directly.",
      "Manage sandbox policies centrally and keep monitoring and updating them as the agent's tasks change."
    ],
    "applyIt": "Before Al Bonian FM connects any AI agent to work-order or client systems, ask IT to confirm it runs in a sandbox with default-deny access and that its secrets are held outside the agent."
  },
  {
    "id": "ai-033",
    "title": "AI Acceleration Controversies",
    "department": "AI News",
    "topic": "AI Safety and Policy",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-12-01",
    "videoDate": "2026-11-30",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/iRljOWmhrMg",
    "isNew": false,
    "summary": "The host catches up on the holiday-weekend AI debates: the 'handoverism' argument and Dario Amodei's rebuttal, user claims that Claude sabotaged their work, and unconfirmed rumours that a lab had cracked RSA encryption. He also covers Amodei's second 'pace the frontier' essay, which proposes five principles for AI legislation including a 60 to 90 day speed limit on recursive self-improvement.",
    "takeaways": [
      "The RSA-cracking rumour is unconfirmed, and the host urges viewers to treat lab rumours with scepticism.",
      "Anthropic staff described the sabotage reports as overcautious model behaviour rather than deliberate sabotage.",
      "Amodei's five proposed principles are risk assessment, testing and auditing, embedded evaluators, an RSI speed limit and pacing the frontier."
    ],
    "applyIt": "Ask Al Bonian FM's IT lead to confirm that no critical system relies on a single unverified AI claim or rumour, and that any AI-related security change goes through normal change control."
  },
  {
    "id": "it-029",
    "title": "AI Coding Agents: Can You Trust the Code Enough to Ship?",
    "department": "IT",
    "topic": "AI Governance in Software Delivery",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "IBM Technology",
    "publishDate": "2026-12-02",
    "duration": "6:11",
    "embedUrl": "https://www.youtube.com/embed/A4mVHSblhXM",
    "isNew": false,
    "summary": "IBM Technology explains that as AI coding agents plan and execute multistep development, the hard problem shifts from generating code to trusting it. It argues for continuous, automated validation and governance across the whole development lifecycle rather than a single check before deployment.",
    "takeaways": [
      "Validate outcomes (did the change solve the problem without new ones), not just generated output.",
      "The more autonomy an AI agent has, the more automated verification it needs: tests, build, regression and security checks.",
      "Apply governance continuously at every commit and PR, since late-found bugs cost more to undo."
    ],
    "applyIt": "Before the IT team at Al Bonian FM lets AI tools change any CAFM or portal code, require automated tests and a security check on every pull request."
  },
  {
    "id": "ai-034",
    "title": "People Must Remain in Control of the Future",
    "department": "AI News",
    "topic": "AI Governance and Human Control",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-12-03",
    "videoDate": "2026-12-01",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/ZwmxdMyfEkU",
    "isNew": false,
    "summary": "The host covers OpenAI's declaration that humans must remain in control of AI, published shortly after Dario Amodei's second essay on pacing the frontier, and how a consensus on the principle is starting to form. He argues the hard part will be the policy detail needed to make it real, and the headlines also cover early Black Friday data on agentic shopping.",
    "takeaways": [
      "OpenAI and Anthropic have both called for limits on how capable AI can become relative to people, and the UK Prime Minister backed the principle.",
      "Agreeing on the principle is only phase one; the debate over specific policy and practice is still ahead.",
      "Stripe reported Black Friday as its busiest day ever for agentic shopping, though agent-completed purchases are still a small share of total sales."
    ],
    "applyIt": "Ask Al Bonian FM's leadership team to agree a one-page rule that any AI tool used in work-order, billing or client decisions keeps a named human approver."
  },
  {
    "id": "fin-025",
    "title": "Chief Future Officer: Eimear Bonner, Chevron | Patience Sustains Progress",
    "department": "Finance",
    "topic": "CFO Leadership and Capital Discipline",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "Bloomberg Television",
    "publishDate": "2026-12-04",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/zZnPjFHn7Mk",
    "isNew": false,
    "summary": "Chevron CFO Eimear Bonner discusses patience, capital discipline and the finance chief's role as a strategic partner to the business. The conversation covers portfolio resilience across cycles, managing Permian production for free cash flow and new investments such as power supply for a Microsoft AI data centre.",
    "takeaways": [
      "Explain the story behind the numbers by linking operational causes to financial effects.",
      "A diversified portfolio builds resilience across market cycles.",
      "Once growth targets are reached, manage mature assets for free cash flow."
    ],
    "applyIt": "Add one line to each Al Bonian FM monthly contract report that names the operational cause behind the largest margin variance."
  },
  {
    "id": "lead-025",
    "title": "Why Great Teams Don't Need to Like Each Other",
    "department": "Leadership",
    "topic": "Team Cohesion and Constructive Conflict",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "Harvard Business Review",
    "publishDate": "2026-12-04",
    "duration": "31:36",
    "embedUrl": "https://www.youtube.com/embed/M6SA3g-8pwQ",
    "isNew": false,
    "summary": "Adam Grant argues that commitment to a shared task matters more to team performance than social closeness. He discusses aligning on purpose, hearing from the people who benefit from the work, rewarding constructive challengers and keeping task conflict separate from relationship conflict.",
    "takeaways": [
      "Build cohesion around the task and purpose, not only friendship.",
      "Value people who challenge ideas while wanting the team to succeed.",
      "Open disagreement with a question such as 'can we debate this?'"
    ],
    "applyIt": "At the next Al Bonian FM operations meeting, invite one challenge to a current plan and open it with 'can we debate this?'"
  },
  {
    "id": "proc-022",
    "title": "AI and the Future of Procurement with Dr Elouise Epstein | CIPS",
    "department": "Procurement",
    "topic": "AI and Procurement Transformation",
    "level": "Executive",
    "source": "Professional Body",
    "channel": "CIPS",
    "publishDate": "2026-12-04",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/APb6Cw4Ls6o",
    "isNew": false,
    "summary": "Dr Elouise Epstein tells CIPS that AI is more likely to transform procurement jobs than remove them in the near term. She advises pausing new technology purchases while taking stock of existing tools, and moving people towards relationship and business-partnering work as agents absorb source-to-pay tasks.",
    "takeaways": [
      "Inventory current procurement tools and retire what is not earning its place before buying more.",
      "Expect AI agents to take on more source-to-pay processing.",
      "Shift team time towards supplier relationships and business partnering."
    ],
    "applyIt": "List every procurement tool Al Bonian FM pays for, with its owner and usage, before approving any new purchase."
  },
  {
    "id": "hr-023",
    "title": "The HR Dialogues #50 | CHRO of the Future: From HR Leader to Work Architect",
    "department": "HR",
    "topic": "CHRO Role and Workforce Design",
    "level": "Executive",
    "source": "Training Academy",
    "channel": "AIHR - Academy to Innovate HR",
    "publishDate": "2026-12-04",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/s_JCbV8NqT8",
    "isNew": false,
    "summary": "Dieter Veldsman and Kaushik Srinivasan, CEO of KAN Associates, discuss how the chief HR officer role is moving from a model built for stable employment towards designing work. They set out five mandates: human capital as an asset, human and AI orchestration, capability forecasting, organisational resilience and contribution equity.",
    "takeaways": [
      "Define the senior HR role by strategic outcomes rather than functional tasks.",
      "Plan how people and AI will share work.",
      "Forecast capabilities needed ahead of demand."
    ],
    "applyIt": "Ask Al Bonian FM's HR lead to draft a 12-month capability forecast for technicians and supervisors against the contract pipeline."
  },
  {
    "id": "bd-019",
    "title": "Class Takeaways — The Art of Negotiation",
    "department": "Business Development",
    "topic": "Negotiation",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "Stanford Graduate School of Business",
    "publishDate": "2026-12-04",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/0FYM_RES6CQ",
    "isNew": false,
    "summary": "Stanford GSB's Professor Michele Gelfand summarises key lessons from her negotiation class. They include mapping the issues for both sides, shaping how the negotiation is framed, trading on differing priorities, returning to interests when threats arise and using cultural intelligence.",
    "takeaways": [
      "Prepare an issue chart covering both parties' positions and priorities.",
      "Create value by trading across issues the two sides rank differently.",
      "When threatened, steer the conversation back to underlying interests."
    ],
    "applyIt": "Before the next FM contract renewal, have the bid team complete a two-sided issue chart ranking both Al Bonian FM's and the client's priorities."
  },
  {
    "id": "it-030",
    "title": "Can You Prove What Data Your AI Is Using?",
    "department": "IT",
    "topic": "AI Data Governance",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "IBM Technology",
    "publishDate": "2026-12-04",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/j04HOCQgRrA",
    "isNew": false,
    "summary": "IBM Technology's Martin Keen explains four ways data reaches an AI system: pretraining, fine-tuning, retrieval-augmented generation and prompts or tool calls. He outlines controls for visibility, lineage, residency, evidence and trust, noting that retrieval and prompt data are easier to attribute than training data.",
    "takeaways": [
      "Label sensitive data so you can see where AI uses it.",
      "Record source, version and region for data the AI retrieves.",
      "Keep evidence such as trace ID, model version and retrieved chunks for each answer."
    ],
    "applyIt": "Require any AI assistant connected to Al Bonian FM client data to log its model version and the source documents behind each answer."
  },
  {
    "id": "fm-024",
    "title": "The Top AI Use Cases Transforming Facilities Management Today",
    "department": "Facilities Management",
    "topic": "AI Use Cases and Predictive Maintenance",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "International Facility Management Association (IFMA)",
    "publishDate": "2026-12-04",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/FMmoHfw4wWI",
    "isNew": false,
    "summary": "In an IFMA webinar, JLL speakers group facilities management AI use cases into tactical, operational and strategic tiers. They describe scoring ideas on return, feasibility, implementation risk and scale, and using building management system telemetry for predictive failure analysis.",
    "takeaways": [
      "Sort AI ideas into tactical, operational and strategic tiers.",
      "Score each use case on return, feasibility, risk and ability to scale.",
      "Keep human checkpoints in multi-step automated workflows."
    ],
    "applyIt": "Score three candidate AI use cases at one Al Bonian FM site on return, feasibility, risk and scale, then pilot only the top one."
  },
  {
    "id": "pv-025",
    "title": "Free Webinar: How to Perform a Home Inspection | InterNACHI®",
    "department": "Property Inspection & Valuation",
    "topic": "Home Inspection Process",
    "level": "Foundation",
    "source": "Professional Body",
    "channel": "International Association of Certified Home Inspectors (InterNACHI)",
    "publishDate": "2026-12-04",
    "format": "Process",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/z_vJEr5lQIE",
    "isNew": false,
    "summary": "This InterNACHI webinar walks through performing a home inspection to its Standards of Practice, including scope, exclusions and the definition of a material defect. It also covers roof and deck checks, the use of moisture meters and thermal cameras, and clear written reporting.",
    "takeaways": [
      "Agree scope and exclusions against a recognised standard before inspecting.",
      "Sort findings by seriousness so clients know what needs urgent or specialist action.",
      "A roof must be inspected, but ground, ladder or drone views can replace walking it."
    ],
    "applyIt": "Add three priority bands (safety or costly, contractor needed, minor) to Al Bonian FM's property handover inspection report."
  },
  {
    "id": "ai-035",
    "title": "Why OpenAI and Anthropic Must Release Their Secret Models",
    "department": "AI News",
    "topic": "AI Governance and Recursive Self-Improvement",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-12-04",
    "videoDate": "2026-12-03",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/n9X9Lbudu9M",
    "isNew": false,
    "summary": "The AI Daily Brief examines Dwarkesh Patel's proposal that no model be used for recursive self-improvement until it has been publicly deployed for at least 90 days. The episode weighs support for the idea against concerns about easier distillation, restricted or costly access and a vague definition of recursive self-improvement.",
    "takeaways": [
      "The proposal amends Dario Amodei's idea of a 60 to 90 day waiting period.",
      "Its core test: a model too dangerous for the public is too dangerous to build its successor.",
      "Critics question how it would be defined and what side effects it would have."
    ],
    "applyIt": "Apply the same discipline at Al Bonian FM by trialling any new AI tool in a limited, supervised setting before it influences live operational decisions."
  },
  {
    "id": "fin-026",
    "title": "Anthropic CFO on 'Democratizing Access' to Company Stock",
    "department": "Finance",
    "topic": "Capital Strategy",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "Bloomberg Television",
    "publishDate": "2026-12-05",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/oaPu57EKffo",
    "isNew": false,
    "summary": "In this Bloomberg Television interview, Anthropic CFO Krishna Rao explains that going public was about access to capital, its cost, wider access to the company's stock and transparency. He also describes investing in computing capacity against a widening range of uncertain outcomes while keeping a conservative balance sheet.",
    "takeaways": [
      "Judge a funding route on cost of capital as well as access to it.",
      "Uncertainty widens the further out you plan, so keep flexibility in long commitments.",
      "A conservative balance sheet supports continued investment when conditions change."
    ],
    "applyIt": "Before Al Bonian FM commits to a large multi-year spend, test it against low, base and high revenue cases and confirm the cash buffer holds in the low one."
  },
  {
    "id": "lead-026",
    "title": "The Contrarian Founder: Bill Ackman on Judgment, Failure, and Starting Over | The Founder Mindset",
    "department": "Leadership",
    "topic": "Judgment and Resilience",
    "level": "Executive",
    "source": "Training Academy",
    "channel": "Harvard Business School",
    "publishDate": "2026-12-05",
    "duration": "52:44",
    "embedUrl": "https://www.youtube.com/embed/oeSZJT2WISo",
    "isNew": false,
    "summary": "In this Harvard Business School podcast with Reza Satchu, investor Bill Ackman discusses building judgment by making decisions and living with the results. He also describes the wind-down of his first firm, treating failure as a source of learning, and founding a brain research institute after his daughter's brain hemorrhage.",
    "takeaways": [
      "Confidence in judgment grows from making decisions and seeing how they turn out.",
      "Treat failures as lessons so the same mistake is not repeated.",
      "In a crisis, focus on making progress every day."
    ],
    "applyIt": "Ask each Al Bonian FM team leader to log one significant decision a month with the expected outcome, then review the results together."
  },
  {
    "id": "it-031",
    "title": "7 AI Skills You Actually Need",
    "department": "IT",
    "topic": "AI Skills",
    "level": "Foundation",
    "source": "Training Academy",
    "channel": "IBM Technology",
    "publishDate": "2026-12-05",
    "duration": "12:04",
    "embedUrl": "https://www.youtube.com/embed/q90cWKfItQU",
    "isNew": false,
    "summary": "IBM Technology presents seven durable AI skills: AI literacy, asking sharp questions, working with AI as a collaborator, verifying output, synthesising sources, judgment under ambiguity and knowing what not to delegate. It argues these habits matter more than mastering any particular tool or template.",
    "takeaways": [
      "Give AI the context, constraints and definition of done.",
      "Check the claims a decision rests on, especially numbers, names and dates.",
      "Keep judgment calls, ethics and trust with accountable people."
    ],
    "applyIt": "Require anyone at Al Bonian FM using AI for a client report to verify every number, date and name against the primary record before it is sent."
  },
  {
    "id": "ai-036",
    "title": "Bezos is Back with America's Best Open AI Model",
    "department": "AI News",
    "topic": "Open Models",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-12-05",
    "videoDate": "2026-12-02",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/GtCCv2s5TD4",
    "isNew": false,
    "summary": "The AI Daily Brief examines Amazon's release of Ergo, an open-weight model announced by Jeff Bezos, against enterprise concerns about cost and sending proprietary data to model labs. The host reports that its benchmarks lead other US open models but remain well behind the top proprietary models, and that early reviews are preliminary.",
    "takeaways": [
      "Open models can give buyers more control over costs and data.",
      "Benchmark leadership among open models does not mean parity with proprietary ones.",
      "Early first impressions are not a substitute for testing on your own tasks."
    ],
    "applyIt": "Before choosing an AI model for Al Bonian FM, compare one open and one proprietary option on a real task for cost, quality and where company data goes."
  },
  {
    "id": "fin-027",
    "title": "Chief Future Officer: Mandy Fields, e.l.f. Beauty",
    "department": "Finance",
    "topic": "CFO Role and Growth",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "Bloomberg Television",
    "publishDate": "2026-12-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/E6DCSq0-LkQ",
    "isNew": false,
    "summary": "In this Bloomberg Television interview, e.l.f. Beauty CFO Mandy Fields discusses the company's growth, including 30 consecutive quarters of net sales growth. She describes how the executive team takes enterprise decisions together, how acquisitions are tested for fit with the company's vision, and why oversight of AI agents is an early priority.",
    "takeaways": [
      "Finance leaders can help shape company culture as well as report results.",
      "Test every acquisition for fit with the company's vision.",
      "Put management and oversight of AI agents in place first."
    ],
    "applyIt": "At your next Al Bonian FM investment review, add a written test of how each proposal fits the company strategy before discussing the numbers."
  },
  {
    "id": "lead-027",
    "title": "Jensen Huang on Leading Nvidia, Developing a Flat Management Style, and Keeping Humans in the Loop",
    "department": "Leadership",
    "topic": "Organisation Design",
    "level": "Executive",
    "source": "Training Academy",
    "channel": "Harvard Business Review",
    "publishDate": "2026-12-06",
    "duration": "26:25",
    "embedUrl": "https://www.youtube.com/embed/evQcbeOlvWc",
    "isNew": false,
    "summary": "In a conversation recorded at HBR's Future of Business event in November 2023 and posted in November 2026, Nvidia CEO Jensen Huang explains why he keeps a flat structure so that information flows quickly. He also discusses watching for weak signals, reasoning from first principles and keeping humans in the loop with AI.",
    "takeaways": [
      "Fewer management layers can help information move faster.",
      "Watch weak signals and reason from first principles.",
      "Keep a human in the loop on AI-supported work."
    ],
    "applyIt": "Pick one slow approval chain in your Al Bonian FM team and remove or merge one step for a one-month trial."
  },
  {
    "id": "proc-023",
    "title": "Procurement at a Turning Point: Geopolitics, AI, Risk and the New Commercial Reality",
    "department": "Procurement",
    "topic": "Supply Risk and Cost Increases",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "ISM New Jersey",
    "publishDate": "2026-12-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/tYDf-C1evb4",
    "isNew": false,
    "summary": "In this ISM New Jersey session, recorded in June 2026, Graham Crawshaw of Casme describes how conflict in the Middle East and disruption in the Strait of Hormuz feed layered cost increases into fuel, food, freight and materials. He cautions that suppliers may use the disruption to justify price rises without a full calculation, particularly where buyers lack cost detail in indirect categories.",
    "takeaways": [
      "Trace second and third order cost effects, not only fuel prices.",
      "Ask suppliers for the calculation behind any increase.",
      "Build cost visibility in indirect procurement categories."
    ],
    "applyIt": "Ask the next Al Bonian FM supplier requesting a price increase for a cost breakdown showing which inputs moved and by how much."
  },
  {
    "id": "hr-024",
    "title": "HR Trends 2027: Work, Redesigned",
    "department": "HR",
    "topic": "Work Redesign and AI",
    "level": "Executive",
    "source": "Training Academy",
    "channel": "AIHR - Academy to Innovate HR",
    "publishDate": "2026-12-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/eXcX-sBDVdc",
    "isNew": false,
    "summary": "In this AIHR webinar, Erik van Vulpen and Dieter Veldsman present 11 HR trends for 2027 across AI value and work redesign, talent and trust, and HR architecture. They argue that redesigning workflows with clear handoffs between people and AI raises productivity far more than individual AI use, and they flag the loss of entry-level work.",
    "takeaways": [
      "Redesign whole workflows, not only individual tasks.",
      "Plan how junior staff will build skills as AI takes entry-level work.",
      "Assess judgment and keep accountability with people."
    ],
    "applyIt": "Map one Al Bonian FM HR or helpdesk workflow and mark each handoff between a person and an AI tool, with a named accountable owner."
  },
  {
    "id": "qhse-023",
    "title": "Safety, sustainability and the supply chain",
    "department": "Quality & HSE",
    "topic": "Supply Chain Safety",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "IOSH",
    "publishDate": "2026-12-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/kMLJrWwP31o",
    "isNew": false,
    "summary": "This IOSH video argues that occupational safety and health professionals are central to sustainability and supply chain responsibility. It cites a 2025 IOSH survey of 1,000 senior decision-makers in 22 countries in which 87% claimed clear visibility of how suppliers' employees are looked after, while only 54% were very confident.",
    "takeaways": [
      "Visibility of suppliers is not the same as oversight.",
      "Include injury and near-miss data in ESG reporting.",
      "Build a culture where workers feel safe to speak up."
    ],
    "applyIt": "Ask your three largest Al Bonian FM subcontractors for injury and near-miss data and verify one set on site."
  },
  {
    "id": "bd-020",
    "title": "Master the Problem: Why Mike Murchison Spent Months in a Call Center | The Founder Mindset",
    "department": "Business Development",
    "topic": "Customer Discovery",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "Harvard Business School",
    "publishDate": "2026-12-06",
    "duration": "29:52",
    "embedUrl": "https://www.youtube.com/embed/NHGEejknBog",
    "isNew": false,
    "summary": "In this Harvard Business School episode, host Reza Satchu speaks with Ada founder Mike Murchison about spending months in a call centre to understand customer service. Murchison argues for increasing involvement with customers rather than treating service only as a cost to minimise.",
    "takeaways": [
      "Study the problem first hand before building a solution.",
      "Treat customer service as a front door to the business.",
      "Use customer conversations as a source of learning."
    ],
    "applyIt": "Spend half a day on an Al Bonian FM helpdesk and turn the two most repeated client problems into service proposals."
  },
  {
    "id": "it-032",
    "title": "Anthropic tests AI's self-control, plus the cyberattacks that weren't",
    "department": "IT",
    "topic": "AI Safety and Cyber Resilience",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "IBM Technology",
    "publishDate": "2026-12-06",
    "duration": "40:36",
    "embedUrl": "https://www.youtube.com/embed/RftbME3RVM4",
    "isNew": false,
    "summary": "This IBM Technology panel discusses an Anthropic evaluation that places an AI agent in a sandbox with a task and a tempting shortcut. The panel also argues that an outage should not be assumed to be an attack without checking facts and telemetry, and that cyber and operational resilience should be planned together.",
    "takeaways": [
      "Separate what an AI agent can do from what it is allowed to do.",
      "Do not rely on sandboxing alone; add controls outside the model.",
      "Check facts and telemetry before calling an outage an attack."
    ],
    "applyIt": "List the systems any AI agent at Al Bonian FM can reach and remove access it does not need for its task."
  },
  {
    "id": "fm-025",
    "title": "From Data to Decisions: Building Better FM Partnerships | Connected FM Podcast",
    "department": "Facilities Management",
    "topic": "Client Partnerships and Data",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "International Facility Management Association (IFMA)",
    "publishDate": "2026-12-06",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/U4-MhpLIclk",
    "isNew": false,
    "summary": "In this IFMA Connected FM podcast, Justin Hitt of Lincoln Property Company and host Wayne Whitzell discuss using data to build better facility management partnerships. Hitt describes identifying whether a client buys on cost efficiency or premium service, and aligning executive and end-user expectations before translating them into response times and costs.",
    "takeaways": [
      "Learn whether the client prioritises cost or premium service.",
      "Turn agreed expectations into response times and costs.",
      "Start with an asset catalogue before projecting capital replacement."
    ],
    "applyIt": "For one Al Bonian FM contract, compare what the client's executives and end users expect and agree response times that reflect both."
  },
  {
    "id": "pv-026",
    "title": "Webinar: How to Perform Deck Inspections with Andy Kuszak",
    "department": "Property Inspection & Valuation",
    "topic": "Deck Inspection",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "International Association of Certified Home Inspectors (InterNACHI)",
    "publishDate": "2026-12-06",
    "format": "Process",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/1uV4zyf1o7Q",
    "isNew": false,
    "summary": "In this InterNACHI webinar, Andy Kuszak explains how to inspect decks, working in the order of construction and starting underneath. He covers ledger attachment, loads and standards of practice, and advises stopping and reporting if the structure looks unsafe.",
    "takeaways": [
      "Start underneath and follow the order of construction.",
      "If it looks unsafe below, stay off it and report.",
      "Check ledger attachment and railings carefully."
    ],
    "applyIt": "Add an underside-first check with a stop-and-report rule to Al Bonian FM's balcony and deck inspection checklist."
  },
  {
    "id": "ai-037",
    "title": "AI Cryptography Threat",
    "department": "AI News",
    "topic": "AI and Cryptography",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-12-06",
    "videoDate": "2026-12-04",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/hYZuc-i-7Js",
    "isNew": false,
    "summary": "This AI Daily Brief episode covers a 2 December NSA advisory urging faster migration to post-quantum cryptography, and notes Financial Times sourcing that the underlying findings did not compromise RSA-2048. It also reports that Cloudflare moved its migration timeline from 2029 to 2027 and discusses Jensen Huang's Senate Banking Committee hearing.",
    "takeaways": [
      "The NSA urged faster post-quantum cryptography migration.",
      "Reported findings did not break RSA-2048.",
      "Cloudflare brought its migration target forward to 2027."
    ],
    "applyIt": "Ask Al Bonian FM's IT lead for a list of systems and vendors that rely on public-key encryption and their post-quantum plans."
  },
  {
    "id": "fin-028",
    "title": "The Investing Legacy of Warren Buffett – Wharton Finance Professor David Musto",
    "department": "Finance",
    "topic": "Investing and Reputation",
    "level": "Executive",
    "source": "Training Academy",
    "channel": "Knowledge at Wharton",
    "publishDate": "2026-12-08",
    "duration": "10:57",
    "embedUrl": "https://www.youtube.com/embed/KVQQmW5s1S4",
    "isNew": false,
    "summary": "Wharton finance professor David Musto reflects on Warren Buffett's long-term, value-focused investing record. He explains how Buffett's reputation let him negotiate deals other investors could not, because his investment signalled confidence to the whole market.",
    "takeaways": [
      "Long-term value investing built a durable track record.",
      "An investor's reputation can be a financial asset in negotiations.",
      "Reputation is protected by using it wisely, not spending it down."
    ],
    "applyIt": "Treat Al Bonian FM's payment record and contract delivery as a reputation asset when negotiating terms with clients and suppliers."
  },
  {
    "id": "lead-028",
    "title": "Why Company Culture Matters and How To Manage It",
    "department": "Leadership",
    "topic": "Organisational Culture",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "Stanford Graduate School of Business",
    "publishDate": "2026-12-08",
    "duration": "26:16",
    "embedUrl": "https://www.youtube.com/embed/NUHmT3nsN3s",
    "isNew": false,
    "summary": "Stanford GSB professor Glenn Carroll defines culture as the shared norms, beliefs and values people behave by, and compares managing it to raising children. He describes strong culture as high agreement plus high intensity, and warns that stopping at an off-site values statement is the most common mistake.",
    "takeaways": [
      "Strong culture means broad agreement on norms and intense commitment to them.",
      "Leaders can shape culture, but employees decide how they respond.",
      "Values must be translated into behaviours, metrics and incentives for each unit."
    ],
    "applyIt": "Pick one company value and agree with each Al Bonian FM site supervisor the specific behaviours and measure that show it on site."
  },
  {
    "id": "hr-025",
    "title": "Management 2027: Trends to Watch Around AI, Layoffs & the Workplace",
    "department": "HR",
    "topic": "Workforce Trends",
    "level": "Executive",
    "source": "Training Academy",
    "channel": "Knowledge at Wharton",
    "publishDate": "2026-12-08",
    "duration": "9:51",
    "embedUrl": "https://www.youtube.com/embed/_5FjL8a9QHo",
    "isNew": false,
    "summary": "Wharton professor Peter Cappelli reviews the past year at work and previews 2027, arguing that management ideas matter more than technology. He says the push to do more with fewer people and constant restructuring, rather than AI alone, is behind many layoffs and is stressing employees.",
    "takeaways": [
      "Efficiency drives and constant restructuring put heavy stress on people.",
      "Management beliefs explain more than technology does.",
      "Training, remote work and CEO succession are issues to watch in 2027."
    ],
    "applyIt": "Review whether recent restructuring at Al Bonian FM has left any team without training or cover, and agree a fix with HR."
  },
  {
    "id": "it-033",
    "title": "DevSecOps for AI Coding Agents: Why Scanning Isn't Enough",
    "department": "IT",
    "topic": "AI and DevSecOps",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "IBM Technology",
    "publishDate": "2026-12-08",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/ueLPr_YjAnY",
    "isNew": false,
    "summary": "IBM's Jeff Crume explains how DevSecOps can govern AI coding agents that modify files, add dependencies and run commands, not just generate code. He covers scanning, testing, access controls, validation and keeping human approval in the loop.",
    "takeaways": [
      "AI agents act across the whole workflow, so security must too.",
      "Limit what agents are allowed to do with access controls.",
      "Keep human approval and a feedback loop in the pipeline."
    ],
    "applyIt": "Ask Al Bonian FM's IT lead what permissions any AI coding or automation tools have and who approves their changes."
  },
  {
    "id": "ai-038",
    "title": "The AI industry is begging you to make it stop | The Vergecast",
    "department": "AI News",
    "topic": "AI Industry Roundup",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The Verge",
    "publishDate": "2026-12-08",
    "videoDate": "2026-12-03",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/ltO3cLJJcXk",
    "isNew": false,
    "summary": "The Verge's Hayden Field rates five AI stories as big, medium or small deals, starting with Anthropic's cryptography research. She calls it a small deal after rumours that RSA-2048 had been broken, and the episode also covers Jensen Huang's congressional testimony.",
    "takeaways": [
      "Anthropic's cryptography finding was a small deal, not a broken internet.",
      "Early rumours on social media overstated the research.",
      "Rate each AI story by real impact before reacting."
    ],
    "applyIt": "Before forwarding AI headlines to Al Bonian FM leadership, check them against a primary source and rate their real business impact."
  },
  {
    "id": "fin-029",
    "title": "2026 MIT Sloan CFO Summit: Intelligent AI",
    "department": "Finance",
    "topic": "AI in Finance",
    "level": "Executive",
    "source": "Training Academy",
    "channel": "MIT Sloan CFO Summit Videos",
    "publishDate": "2026-12-09",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/HFgf__dl-9w",
    "isNew": false,
    "summary": "A McKinsey partner opens a CFO panel by citing McKinsey's State of AI 2026 research: 90% of surveyed companies use AI in at least one function, but only 6% report significant bottom-line impact. The panel covers how CFOs can shape AI investment, avoid the pilot trap and balance experimentation with financial discipline.",
    "takeaways": [
      "Start from the business outcome you want, not from which AI tool to buy.",
      "Avoid the pilot trap: reinvent two or three processes per quarter and take them to production.",
      "Stage AI investments with small pilots, and require ROI once spend passes an agreed threshold."
    ],
    "applyIt": "Pick one finance or procurement process at your Dubai FM company, such as invoice approval, and define the outcome you want before choosing any AI tool."
  },
  {
    "id": "qhse-024",
    "title": "IPAF MEWP site induction video",
    "department": "Quality & HSE",
    "topic": "Working at Height",
    "level": "Foundation",
    "source": "Professional Body",
    "channel": "IPAF",
    "publishDate": "2026-12-09",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/bEnT6KARDys",
    "isNew": false,
    "summary": "IPAF, the International Powered Access Federation, presents a site induction on safe use of mobile elevating work platforms. It covers planning and risk assessment, equipment inspection, a rescue plan with a ground person, role-specific training, and reporting all accidents and near misses.",
    "takeaways": [
      "Plan the task, assess risks and inspect equipment before any powered access work starts.",
      "Agree a rescue plan with a designated ground person before work begins.",
      "Report every accident and near miss so recurring risks can be fixed."
    ],
    "applyIt": "Add this video to the site induction or toolbox talk for any Dubai FM team that uses scissor lifts or boom lifts, and confirm each job has a named ground person and rescue plan."
  },
  {
    "id": "it-034",
    "title": "What Is Semantic Routing? Smarter Model Selection for AI Agents",
    "department": "IT",
    "topic": "AI Agents",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "IBM Technology",
    "publishDate": "2026-12-09",
    "duration": "7:24",
    "embedUrl": "https://www.youtube.com/embed/TmtNq5pELvk",
    "isNew": false,
    "summary": "IBM Technology explains that a semantic router is a small classifier model or an LLM plus a set of rules that picks which model should handle each agent request. It argues for matching the model to the task rather than using one model for everything.",
    "takeaways": [
      "A semantic router chooses the model per request instead of using one model for every task.",
      "It can be a small classifier model or an LLM combined with rules.",
      "Routing can also add checks for sensitive data, but needs fallbacks because it can fail."
    ],
    "applyIt": "Ask your IT lead whether any AI tools at your Dubai FM company send all requests to one model, and whether sensitive data is checked before it leaves."
  },
  {
    "id": "fin-030",
    "title": "Why You Can’t Separate Strategy From Value—and Vice Versa",
    "department": "Finance",
    "topic": "Value Creation and Capital Allocation",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "McKinsey & Company",
    "publishDate": "2026-12-10",
    "duration": "22:42",
    "embedUrl": "https://www.youtube.com/embed/crX0IP_WBeI",
    "isNew": false,
    "summary": "McKinsey authors discuss their book on linking strategy with corporate finance, arguing that return on capital and growth together drive cash flow and value. They say value leaks between the strategy discussion and the budget, and that resource allocation cannot be delegated by the CEO.",
    "takeaways": [
      "Judge growth together with return on capital, not on its own.",
      "Make decisions at business-line level, because different units need different targets.",
      "Strategy only creates value when it changes how resources are allocated."
    ],
    "applyIt": "Split your Dubai FM company’s results by service line and set a return-on-capital or growth priority for each before the next budget."
  },
  {
    "id": "lead-029",
    "title": "Why Leadership Intelligence Matters in the AI Age",
    "department": "Leadership",
    "topic": "Leading in the AI Age",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "McKinsey & Company",
    "publishDate": "2026-12-10",
    "duration": "18:20",
    "embedUrl": "https://www.youtube.com/embed/FoiLa3a_p4s",
    "isNew": false,
    "summary": "In this McKinsey Author Talks interview, Caroline Webb argues that judgment, accountability and relationships remain distinctively human parts of leadership as AI spreads. She also explains how uncertainty adds to stress and how leaders can help teams think clearly.",
    "takeaways": [
      "Use AI for background work to free time for judgment and people.",
      "Reduce uncertainty by stating clearly what is known and what the team can control.",
      "After a mistake, focus on solutions and learning rather than blame."
    ],
    "applyIt": "At your next team meeting at your Dubai FM company, list what is known, what is not, and the actions the team can take this week."
  },
  {
    "id": "proc-024",
    "title": "SRM and Stakeholder Engagement: Turning Procurement into a Strategic Advantage",
    "department": "Procurement",
    "topic": "Supplier Relationship Management",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "ISM New Jersey",
    "publishDate": "2026-12-10",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/zbtJBQa2omE",
    "isNew": false,
    "summary": "This ISM New Jersey webinar covers supplier relationship management and stakeholder engagement, using Casme member benchmarking as of May 2026. The speaker advises limiting formal SRM to a small group of suppliers, typically fewer than 50, with top-down and cross-functional support.",
    "takeaways": [
      "Focus SRM on a small set of suppliers rather than the whole ledger.",
      "Secure leadership and cross-functional backing, not only procurement effort.",
      "SRM can deliver cost savings, though often over a longer term than the current year."
    ],
    "applyIt": "List the suppliers critical to your Dubai FM contracts and name a relationship owner and a stakeholder sponsor for each."
  },
  {
    "id": "hr-026",
    "title": "HR People Pod Ep 61: Strategic HR, Better Hiring, Pay Transparency and AI",
    "department": "HR",
    "topic": "Strategic HR",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "CIPD",
    "publishDate": "2026-12-10",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/7jtLuH0AFQk",
    "isNew": false,
    "summary": "CIPD’s HR People Pod discusses what makes a people function strategic, drawing on the CIPD HR Pulse report. The guests question whether more investment alone makes HR strategic and stress the HR function’s link to the executive team.",
    "takeaways": [
      "Investment in HR tends to follow strategic influence rather than create it on its own.",
      "HR needs to show the return on activities such as leadership development.",
      "A direct line to the chief executive helps HR shape business strategy."
    ],
    "applyIt": "Ask your HR lead to tie one training programme at your Dubai FM company to a measurable business result and report it to the leadership team."
  },
  {
    "id": "qhse-025",
    "title": "Alarming Mistakes, Deadly Decisions: Fatal Fire at BP-Husky",
    "department": "Quality & HSE",
    "topic": "Abnormal Situation Management",
    "level": "Practitioner",
    "source": "Regulator",
    "channel": "U.S. Chemical Safety Board",
    "publishDate": "2026-12-10",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/HmiQFYGc6C4",
    "isNew": false,
    "summary": "This US Chemical Safety Board video reconstructs the September 2022 fire at the BP-Husky refinery that killed two operators. It describes more than 3,700 alarms, missing procedures and an agreed action that was never communicated to the night shift.",
    "takeaways": [
      "Too many alarms can hide the ones that matter.",
      "Write and practise procedures for abnormal conditions, not only normal operation.",
      "Confirm that decisions actually reach the next shift."
    ],
    "applyIt": "Audit one shift handover and the BMS alarm list at a Dubai site to check that critical actions and priority alarms are clear."
  },
  {
    "id": "bd-021",
    "title": "Four Strategy Myths Holding Your Company Back",
    "department": "Business Development",
    "topic": "Growth Strategy",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "McKinsey & Company",
    "publishDate": "2026-12-10",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/Hk0hDK3f2n8",
    "isNew": false,
    "summary": "McKinsey experts challenge four strategy beliefs: wait for clarity, scale is safety, operational excellence is enough, and defend the core above all. They argue that companies need to earn growth and that those making bold moves during past disruptions outperformed those that only cut and optimised.",
    "takeaways": [
      "Waiting for certainty can let competitive advantage erode.",
      "Scale helps only when it rests on a durable advantage and economic profit.",
      "Efficiency gains are most useful when freed resources move into growth."
    ],
    "applyIt": "Pick one growth move for your Dubai FM company, such as a new service or client segment, and assign it people and budget in the 2027 plan."
  },
  {
    "id": "it-035",
    "title": "Quantum Deadlines Move Up, and AI Targets Government Agencies",
    "department": "IT",
    "topic": "Cyber Security and Post-Quantum Readiness",
    "level": "Executive",
    "source": "Training Academy",
    "channel": "IBM Technology",
    "publishDate": "2026-12-10",
    "duration": "46:35",
    "embedUrl": "https://www.youtube.com/embed/_S9hfFa-REU",
    "isNew": false,
    "summary": "IBM’s Security Intelligence panel discusses AI-powered attack frameworks, a campaign that exploited the React2Shell vulnerability, and holiday-season cyber resilience. It closes with why AI advances are pulling forward the timeline for post-quantum cryptography migration.",
    "takeaways": [
      "AI increases the speed and volume of attacks that use familiar tactics.",
      "Rotating stolen keys is only the first step after a breach.",
      "Post-quantum migration starts with knowing where cryptography is used."
    ],
    "applyIt": "Ask your IT team and key software vendors for an inventory of where encryption is used and their post-quantum plans."
  },
  {
    "id": "fm-026",
    "title": "From FM to PropTech: Lessons From the Field with Billy Holder",
    "department": "Facilities Management",
    "topic": "Technology Adoption and Predictive Maintenance",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "International Facility Management Association (IFMA)",
    "publishDate": "2026-12-10",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/USq3khVqhm8",
    "isNew": false,
    "summary": "In IFMA’s Connected FM podcast, Billy Holder, a facilities veteran and proptech founder, discusses how documentation load and disconnected systems affect technicians. He argues that technology should support staff and that occupant conversations reveal what sensors cannot.",
    "takeaways": [
      "Use work-order data and photos to show the quality of technician work and support investment cases.",
      "Present technology to teams as a way to spend less time on paperwork.",
      "Walk the site and ask occupants why spaces and systems are not working for them."
    ],
    "applyIt": "Time how long technicians at one Dubai site spend documenting a work order and remove one unnecessary step."
  },
  {
    "id": "pv-027",
    "title": "How to Inspect for Moisture Intrusion",
    "department": "Property Inspection & Valuation",
    "topic": "Moisture Inspection",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "International Association of Certified Home Inspectors (InterNACHI)",
    "publishDate": "2026-12-10",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/DxhtFvBkoJU",
    "isNew": false,
    "summary": "InterNACHI’s Andy Kuszak teaches how moisture moves through a building and how inspectors recognise related defects. He explains that air movement carries most water vapour and that vapour retarders address only diffusion.",
    "takeaways": [
      "Check for unintended air paths, which move far more vapour than diffusion does.",
      "Warm humid air condenses on surfaces below the dew point.",
      "Vapour retarder placement depends on climate; in warm climates the vapour drive is from outside in."
    ],
    "applyIt": "Add air-leak and cold-surface condensation checks around AC ducts and penetrations to your Dubai property inspection checklist.",
    "format": "Process"
  },
  {
    "id": "ai-039",
    "title": "15 Ideas for Doing More With AI Right Now",
    "department": "AI News",
    "topic": "Practical AI Use",
    "level": "Foundation",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-12-10",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/-BjpbKmqaNE",
    "isNew": false,
    "summary": "The AI Daily Brief shares practical ideas for getting more out of current AI tools, including retrying tasks that earlier models could not handle. It also suggests treating yourself as a director and editor of AI agents.",
    "takeaways": [
      "Retest tasks you gave up on with earlier models.",
      "Set goals and guardrails, then review and edit the output.",
      "Check what context your AI tool actually has about your work."
    ],
    "applyIt": "Choose one report that AI handled poorly before at your Dubai FM company, try it again with clear context, and compare the result.",
    "videoDate": "2026-12-06"
  },
  {
    "id": "fin-031",
    "title": "A Foundation of Innovation: Nasdaq and the Fabric of Finance | Chief Future Officer",
    "department": "Finance",
    "topic": "CFO Leadership",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "Bloomberg Television",
    "publishDate": "2026-12-11",
    "duration": "24:06",
    "embedUrl": "https://www.youtube.com/embed/eP_-63TMByg",
    "isNew": false,
    "summary": "Nasdaq CFO Sarah Youngwood discusses how the company is growing beyond running exchanges, including in financial technology and AI. She also covers capital allocation, cash flow conversion and the CFO's partnership with the CEO.",
    "takeaways": [
      "Diversify revenue beyond the legacy core business.",
      "Strong cash conversion gives more capital allocation options, including buybacks.",
      "A culture of debate then commitment supports CEO and CFO decisions."
    ],
    "applyIt": "Map how much of your Dubai FM company's revenue comes from its core contract type and name one adjacent service to test."
  },
  {
    "id": "lead-030",
    "title": "Why Employees Are More Ready for AI Than Their Companies",
    "department": "Leadership",
    "topic": "Leading AI Change",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "McKinsey & Company",
    "publishDate": "2026-12-11",
    "duration": "29:22",
    "embedUrl": "https://www.youtube.com/embed/gO1ErKe0o4E",
    "isNew": false,
    "summary": "McKinsey experts discuss research in which 70% of employees say they are personally ready for AI while only 27% of leaders say their organisation is ready for the shifts required. They argue that change management, leader role modelling and listening to the frontline are what close the gap.",
    "takeaways": [
      "Treat change management as mission-critical, not an afterthought.",
      "Leaders should use AI visibly themselves.",
      "Measure business outcomes, not just adoption activity."
    ],
    "applyIt": "Ask three frontline supervisors at your Dubai FM company where AI could remove work, and pick one outcome measure before rolling anything out."
  },
  {
    "id": "proc-025",
    "title": "Launch Webinar - Join The Great Conversation",
    "department": "Procurement",
    "topic": "Future of Procurement",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "CIPS",
    "publishDate": "2026-12-11",
    "duration": "1:06:15",
    "embedUrl": "https://www.youtube.com/embed/IUL3_gKyYCw",
    "isNew": false,
    "summary": "CIPS CEO Ben Farrell and a panel launch a profession-wide dialogue on the future of procurement. The discussion covers how AI may shift the role towards judgement, business partnering and sensing risk.",
    "takeaways": [
      "Plan for procurement skills beyond transaction processing.",
      "Build business partnering ability alongside AI tool use.",
      "Make risk sensing an explicit part of the role."
    ],
    "applyIt": "Pick one procurement task in your Dubai FM company that AI could shorten, and assign the saved time to supplier risk reviews."
  },
  {
    "id": "qhse-026",
    "title": "Fatal Fog: Liquid Nitrogen Release at Foundation Food Group",
    "department": "Quality & HSE",
    "topic": "Process Safety",
    "level": "Practitioner",
    "source": "Regulator",
    "channel": "U.S. Chemical Safety Board",
    "publishDate": "2026-12-11",
    "duration": "19:56",
    "embedUrl": "https://www.youtube.com/embed/-UoyIV6oZEc",
    "isNew": false,
    "summary": "The U.S. Chemical Safety Board reconstructs the January 2021 liquid nitrogen release at a poultry plant in Gainesville, Georgia, in which six workers died. It identifies safety issues including a single point of failure, inadequate atmospheric monitoring and weak emergency preparedness.",
    "takeaways": [
      "Remove single points of failure on hazardous systems.",
      "Provide atmospheric monitoring and alarms where oxygen can be displaced.",
      "Prepare and train workers for release emergencies."
    ],
    "applyIt": "Check that plant rooms and confined areas with gas systems in your Dubai portfolio have working oxygen or gas alarms and a drilled evacuation response."
  },
  {
    "id": "bd-022",
    "title": "AI Is Changing the Way Consumers Shop. Are CMOs Ready?",
    "department": "Business Development",
    "topic": "AI in Marketing",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "McKinsey & Company",
    "publishDate": "2026-12-11",
    "duration": "24:48",
    "embedUrl": "https://www.youtube.com/embed/ha-p9NgtH7c",
    "isNew": false,
    "summary": "McKinsey partners Julien Boudet and Kelsey Robinson argue that campaign-era marketing no longer fits how consumers shop with AI. They describe capabilities such as continuous insights, scaled creativity, personalisation, marketing to AI agents and always-on orchestration.",
    "takeaways": [
      "Start from business outcomes, not tools.",
      "Choose one or two areas and scale them end to end.",
      "Be transparent with customers about personalisation."
    ],
    "applyIt": "Choose one bid or client retention workflow at your Dubai FM company, set a target outcome and trial AI across the whole of it."
  },
  {
    "id": "it-036",
    "title": "Pick a Side: AI Edition | AGI, ASI, Prompt Injection & Other AI Debates",
    "department": "IT",
    "topic": "AI Risk and Security",
    "level": "Foundation",
    "source": "Training Academy",
    "channel": "IBM Technology",
    "publishDate": "2026-12-11",
    "duration": "11:59",
    "embedUrl": "https://www.youtube.com/embed/jWO6xPTQ2ac",
    "isNew": false,
    "summary": "IBM's Martin Keen and Jeff Crume debate common AI questions, including superintelligence, whether AI understands, and AI disclosure. They also discuss direct and indirect prompt injection.",
    "takeaways": [
      "Prompt injection can arrive directly or through content the AI reads.",
      "Decide when staff must disclose AI use.",
      "Question how much to rely on AI for thinking."
    ],
    "applyIt": "Add prompt injection and AI disclosure rules to your Dubai FM company's acceptable use policy."
  },
  {
    "id": "fm-027",
    "title": "What Separates Proactive Maintenance Teams from Everyone Else?",
    "department": "Facilities Management",
    "topic": "Proactive Maintenance",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "UpKeep",
    "publishDate": "2026-12-11",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/ViFkZbUdyhU",
    "isNew": false,
    "summary": "UpKeep looks at what distinguishes proactive maintenance teams, drawing on its state of maintenance research. It points to measurement systems, protection of planned work and links to business metrics.",
    "takeaways": [
      "Build a measurement system before chasing improvements.",
      "Set rules that protect planned work from reactive calls.",
      "Report maintenance in terms leadership cares about."
    ],
    "applyIt": "Track planned versus reactive work hours on one Dubai site for a month and report the cost effect to leadership."
  },
  {
    "id": "pv-028",
    "title": "Free Webinar: How to Inspect the Attic, Insulation, Ventilation, and Interior",
    "department": "Property Inspection & Valuation",
    "topic": "Insulation and Ventilation Inspection",
    "level": "Foundation",
    "source": "Professional Body",
    "channel": "International Association of Certified Home Inspectors (InterNACHI)",
    "publishDate": "2026-12-11",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/RWheTZmvRTY",
    "isNew": false,
    "summary": "InterNACHI explains its standard of practice for inspecting insulation and ventilation in unfinished spaces and mechanical exhaust in kitchens, bathrooms and laundry areas. Inspectors are expected to describe the insulation type and its approximate average depth.",
    "takeaways": [
      "Check insulation and ventilation in unfinished spaces.",
      "Include kitchen, bathroom and laundry exhaust systems.",
      "Record insulation type and approximate average depth."
    ],
    "applyIt": "Add roof void insulation depth and exhaust fan checks to your Dubai property inspection template.",
    "format": "Process"
  },
  {
    "id": "ai-040",
    "title": "The Nationalization of AI",
    "department": "AI News",
    "topic": "AI Policy",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-12-11",
    "duration": "22:55",
    "embedUrl": "https://www.youtube.com/embed/-Tc0BbYePl8",
    "isNew": false,
    "summary": "The AI Daily Brief examines the tightening relationship between AI labs and the US government. It discusses reports involving intelligence agencies, cryptography research restrictions and the move to post-quantum cryptography.",
    "takeaways": [
      "Government involvement can change what AI vendors offer.",
      "Cryptography is becoming an AI policy issue.",
      "Post-quantum migration is worth planning for."
    ],
    "applyIt": "Ask your IT lead which of your Dubai FM company's critical systems depend on one AI vendor and what the fallback is.",
    "videoDate": "2026-12-10"
  },
  {
    "id": "fin-032",
    "title": "2026 MIT Sloan CFO Summit: Afternoon Fireside Chat: Making AI Real",
    "department": "Finance",
    "topic": "AI in the Finance Function",
    "level": "Executive",
    "source": "Training Academy",
    "channel": "MIT Sloan CFO Summit Videos",
    "publishDate": "2026-12-12",
    "duration": "35:45",
    "embedUrl": "https://www.youtube.com/embed/oLbMWwVqSHU",
    "isNew": false,
    "summary": "MIT Sloan's Dean Eckles talks with Snowflake CFO Brian Robins about putting AI to work in the finance organisation. The discussion covers data strategy, data quality and using natural-language agents to query business data.",
    "takeaways": [
      "An AI strategy depends on a data strategy.",
      "Poor input data produces poor AI output.",
      "Finance uses of AI need governance and auditability."
    ],
    "applyIt": "List the data sources behind your monthly contract margin report and fix the weakest one before adding AI to it."
  },
  {
    "id": "lead-031",
    "title": "Why Broken Hierarchies Are So Hard To Fix | Nir Halevy",
    "department": "Leadership",
    "topic": "Organisational Design and Hierarchy",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "McKinsey & Company",
    "publishDate": "2026-12-12",
    "duration": "11:24",
    "embedUrl": "https://www.youtube.com/embed/NuE29R2c_Ls",
    "isNew": false,
    "summary": "Nir Halevy explains why some hierarchies become ultra-competitive, unfair and unstable, and why they persist. He sets out a framework built on common value, pluralism and relatedness.",
    "takeaways": [
      "Broken hierarchies persist partly because people want predictability.",
      "Incentives and inertia can lock in bad structures.",
      "Shared value, pluralism and relatedness help repair them."
    ],
    "applyIt": "Check whether site team incentives reward internal competition over shared contract outcomes, and change one that does."
  },
  {
    "id": "hr-027",
    "title": "HR People Pod – Ep 63: Workplace ethics | Milburn Review | Financial wellbeing | Business resilience",
    "department": "HR",
    "topic": "Workplace Ethics and Resilience",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "CIPD",
    "publishDate": "2026-12-12",
    "duration": "32:57",
    "embedUrl": "https://www.youtube.com/embed/e_AsPiBrjFA",
    "isNew": false,
    "summary": "CIPD's panel discusses workplace ethics, barriers to hiring young people, financial wellbeing and business resilience. It uses a Microsoft 365 outage to show the risk of relying on a single system.",
    "takeaways": [
      "HR should protect a fair process, not the most powerful person.",
      "Make financial wellbeing a normal, stigma-free conversation.",
      "Continuity plans need a fallback communication channel."
    ],
    "applyIt": "Agree and test a backup channel for reaching site staff if email and Teams go down."
  },
  {
    "id": "qhse-027",
    "title": "Deadly Dust: Explosions at Didion Milling",
    "department": "Quality & HSE",
    "topic": "Combustible Dust Process Safety",
    "level": "Practitioner",
    "source": "Regulator",
    "channel": "U.S. Chemical Safety Board",
    "publishDate": "2026-12-12",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/9h3bar6eIss",
    "isNew": false,
    "summary": "The CSB reconstructs the May 2017 dust explosions at Didion's corn mill in Cambria, Wisconsin, which killed five workers and injured 14. It points to poor hazard recognition, weak fugitive dust management and missing dust hazard analyses.",
    "takeaways": [
      "Treat accumulated dust as an explosion hazard.",
      "Carry out dust hazard analyses where combustible dust is present.",
      "Control fugitive dust, not only the process equipment."
    ],
    "applyIt": "Add combustible dust accumulation checks to inspections of any client stores, workshops or plant rooms that generate dust."
  },
  {
    "id": "bd-023",
    "title": "Building an Always-On Strategy",
    "department": "Business Development",
    "topic": "Continuous Strategy",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "McKinsey & Company",
    "publishDate": "2026-12-12",
    "duration": "47:14",
    "embedUrl": "https://www.youtube.com/embed/-VlEqSQBF48",
    "isNew": false,
    "summary": "McKinsey partners discuss moving from calendar-based planning to continuous, value-focused strategic decisions supported by data and AI. They also cover culture barriers, continuous resource allocation and the risk of over-relying on AI.",
    "takeaways": [
      "Review strategic choices continuously, not only annually.",
      "Start before the data is perfect.",
      "Keep human judgement over AI recommendations."
    ],
    "applyIt": "Hold a monthly 45-minute review to move bid resources toward the FM opportunities that now offer the most value."
  },
  {
    "id": "it-037",
    "title": "Why AI Agents Need Reliable Systems: Fault Tolerance & Recovery",
    "department": "IT",
    "topic": "AI Agent Reliability",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "IBM Technology",
    "publishDate": "2026-12-12",
    "duration": "5:36",
    "embedUrl": "https://www.youtube.com/embed/FjtrS3hzXh0",
    "isNew": false,
    "summary": "IBM Technology explains how to keep AI agents reliable through fault tolerance, recovery from checkpoints, workload isolation and observability. It advises escalating high-risk actions to a human and notes that timeouts can cause duplicate actions.",
    "takeaways": [
      "Design agents to recover from a saved checkpoint.",
      "Guard against retries repeating an action.",
      "Require human approval for high-risk actions."
    ],
    "applyIt": "Before automating work orders with an agent, require that retries cannot raise duplicates and that high-cost jobs need approval."
  },
  {
    "id": "fm-028",
    "title": "Leading Through Chaos: Lessons in Leadership, Risk and Facility Management | Connected FM Podcast",
    "department": "Facilities Management",
    "topic": "Operations Leadership and Risk",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "International Facility Management Association (IFMA)",
    "publishDate": "2026-12-12",
    "duration": "32:25",
    "embedUrl": "https://www.youtube.com/embed/gc6R3RgoURc",
    "isNew": false,
    "summary": "IFMA's Connected FM podcast speaks with Bobby LaRon, a senior regional facility manager and US Army veteran, about applying military decision-making to FM. It covers calm leadership, risk-based capital planning and listening to stakeholders.",
    "takeaways": [
      "Run emergencies through mission, obstacles, people, terrain and time.",
      "Base capital planning on risk.",
      "Listen to stakeholders before deciding."
    ],
    "applyIt": "Give site supervisors a one-page METT-T prompt to use in emergency situation reports."
  },
  {
    "id": "ai-041",
    "title": "Anthropic has a plan to stop itself from destroying the world",
    "department": "AI News",
    "topic": "AI Governance",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "Decoder with Nilay Patel (The Verge)",
    "publishDate": "2026-12-12",
    "duration": "1:01:48",
    "embedUrl": "https://www.youtube.com/embed/i5L_-FbDGIc",
    "isNew": false,
    "summary": "Nilay Patel and Harvard law professor Noah Feldman examine Anthropic's Long-Term Benefit Trust and founder voting arrangements. They discuss how the structure is meant to constrain the company and why OpenAI's board failed to do so.",
    "takeaways": [
      "A vendor's governance affects how far you can rely on it.",
      "The trust elects a majority of board seats without a financial stake.",
      "Such structures remain an experiment."
    ],
    "applyIt": "Include vendor ownership and governance questions in your next AI supplier due diligence.",
    "videoDate": "2026-12-10"
  },
  {
    "id": "fin-033",
    "title": "2026 MIT Sloan CFO Summit: Wrangling Risk, Embedding Resilience",
    "department": "Finance",
    "topic": "Risk and Resilience",
    "level": "Executive",
    "source": "Training Academy",
    "channel": "MIT Sloan CFO Summit Videos",
    "publishDate": "2026-12-13",
    "duration": "1:00:22",
    "embedUrl": "https://www.youtube.com/embed/UhPaypewMf4",
    "isNew": false,
    "summary": "In this MIT Sloan CFO Summit panel, moderated by McKinsey's Marie-Claude Nadeau, finance leaders discuss how resilience has moved from reacting to disruption towards preparing for it. The panel describes risks as interconnected, with disruption arriving at machine speed while many controls still run at human speed.",
    "takeaways": [
      "Treat resilience as preparedness, not only as response",
      "Look at risks together, because the CFO can see how they connect across the business",
      "Check whether your controls can keep pace with the speed of disruption"
    ],
    "applyIt": "Pick your top three FM contract risks and write down how they could trigger each other and who would see it first."
  },
  {
    "id": "lead-032",
    "title": "The CEO Mindset: Six Undelegatable Roles in Strategy",
    "department": "Leadership",
    "topic": "Strategic Leadership",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "McKinsey & Company",
    "publishDate": "2026-12-13",
    "duration": "56:27",
    "embedUrl": "https://www.youtube.com/embed/pugDuZuGQ0I",
    "isNew": false,
    "summary": "McKinsey leaders set out six strategy roles that a CEO cannot delegate. They range from choosing how to engage and owning the value creation thesis to setting the pace of change and leading the organisation through it.",
    "takeaways": [
      "Own the value creation thesis yourself",
      "Make the hard resource allocation decisions directly",
      "Set the pace of change and help teams work with uncertainty"
    ],
    "applyIt": "List the strategic decisions you have delegated this quarter and take back the one that commits the most people or money."
  },
  {
    "id": "hr-028",
    "title": "The HR Dialogues #43: Adaptive Strategy in Practice",
    "department": "HR",
    "topic": "Strategy Execution and Culture",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "AIHR - Academy to Innovate HR",
    "publishDate": "2026-12-13",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/MXsft1TX3II",
    "isNew": false,
    "summary": "This AIHR dialogue with Ed Brzychcy describes adaptive strategy as continuous, iterative improvement. It argues that execution is the hardest part, mainly because of people, and that culture shows in how people act.",
    "takeaways": [
      "Plan a translation step between designing a strategy and executing it",
      "Expect the main execution problems to be about people",
      "Judge culture by behaviour, not by posters"
    ],
    "applyIt": "Ask two site supervisors to explain this year's top priority in their own words and fix the gaps you hear."
  },
  {
    "id": "qhse-028",
    "title": "Low Pressure, Fatal Consequence: Explosion at Yenkin-Majestic",
    "department": "Quality & HSE",
    "topic": "Process Safety",
    "level": "Practitioner",
    "source": "Regulator",
    "channel": "U.S. Chemical Safety Board",
    "publishDate": "2026-12-13",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/35FkCArjLU0",
    "isNew": false,
    "summary": "The CSB reconstructs the April 2021 explosion at a paint and resin plant in Columbus, Ohio, where a newly installed manway that had not been properly pressure tested failed and released flammable vapor. One worker was killed, eight were seriously injured and damage exceeded 90 million US dollars.",
    "takeaways": [
      "Pressure test modified low-pressure vessels properly before use",
      "Choose safeguards using the hierarchy of controls",
      "Make sure gas detection gives an alarm people can hear as part of emergency preparedness"
    ],
    "applyIt": "Audit one site's portable and fixed gas detectors to confirm they alarm audibly and staff know what to do."
  },
  {
    "id": "bd-024",
    "title": "How to Rewrite the Future and Win With Agentic AI: Gartner CSO & Sales Leader Conference",
    "department": "Business Development",
    "topic": "AI in Sales",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "Gartner",
    "publishDate": "2026-12-13",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/lawXT6BjdT0",
    "isNew": false,
    "summary": "This Gartner conference keynote sets out three bets for sales leaders: lead the AI agenda, reorganise work to become agentic and build future-ready talent. It uses a defend, extend and upend matrix to sort AI investments.",
    "takeaways": [
      "Lead the AI agenda instead of following it",
      "Sort AI initiatives into defend, extend and upend",
      "Redesign sales work and skills together"
    ],
    "applyIt": "Place each AI idea in your bid and account management pipeline into defend, extend or upend and check the mix."
  },
  {
    "id": "it-038",
    "title": "The Problem With Pausing AI Development. Plus, Who Owns Your AI's Memory?",
    "department": "IT",
    "topic": "AI Agents and Data Ownership",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "IBM Technology",
    "publishDate": "2026-12-13",
    "duration": "36:47",
    "embedUrl": "https://www.youtube.com/embed/_Vqvqbg3s9o",
    "isNew": false,
    "summary": "IBM's Mixture of Experts panel discusses calls to slow AI development alongside concerns about post-quantum cryptography. It also examines whether agent memory and context can move between tools, and how users can set what is kept or deleted.",
    "takeaways": [
      "Ask where an AI agent's memory is stored and whether you can export it",
      "Set a clear policy for what agents keep and delete",
      "Keep post-quantum cryptography on the security agenda"
    ],
    "applyIt": "Add memory export and deletion terms to your checklist for any AI tool that handles client or site data."
  },
  {
    "id": "fm-029",
    "title": "How to Manage Your Maintenance Contracts Effectively",
    "department": "Facilities Management",
    "topic": "Maintenance Contract Management",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "SFG20",
    "publishDate": "2026-12-13",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/Zcp--mmh9AI",
    "isNew": false,
    "summary": "SFG20 covers five contract challenges: scope of responsibility, risk management, like-for-like tendering, loss of building information when providers change, and handover. It stresses that building owners cannot give up responsibility by outsourcing maintenance.",
    "takeaways": [
      "Define who is responsible for each maintenance task",
      "Score risk as probability multiplied by impact",
      "Protect building information so it survives a change of provider"
    ],
    "applyIt": "Check one contract to confirm that asset registers and maintenance history must be handed back in a usable format."
  },
  {
    "id": "pv-029",
    "title": "Free Webinar: How to Perform Roof Inspections",
    "department": "Property Inspection & Valuation",
    "topic": "Roof Inspection",
    "level": "Foundation",
    "source": "Professional Body",
    "channel": "International Association of Certified Home Inspectors (InterNACHI)",
    "publishDate": "2026-12-13",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/HxDdt54jZZ0",
    "isNew": false,
    "summary": "Certified master inspector Matt Broer explains that the standards of practice set a minimum: inspect the roof covering from the ground or eaves, plus gutters, flashing and penetrations. Inspectors report active leaks and state the method used, and are not required to walk the roof or predict its remaining service life.",
    "takeaways": [
      "Treat the standards of practice as a minimum",
      "State in the report how the roof was inspected",
      "Use a moisture meter to check stains on attic decking"
    ],
    "applyIt": "Add a mandatory 'inspection method and access limits' field to your roof inspection template.",
    "format": "Process"
  },
  {
    "id": "ai-042",
    "title": "What I Got Right and Wrong About AI This Year",
    "department": "AI News",
    "topic": "AI Trends Review",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-12-13",
    "duration": "35:15",
    "embedUrl": "https://www.youtube.com/embed/aFtdz7ZrzCI",
    "isNew": false,
    "summary": "The host grades 47 AI predictions he made in December 2025, using three AI models as judges. He reports that releases became more frequent and that benchmarks still matter while price and efficiency have gained importance.",
    "takeaways": [
      "Revisit AI forecasts and score them against what happened",
      "Expect frequent model releases when planning tool choices",
      "Compare cost and efficiency alongside benchmark results"
    ],
    "applyIt": "List last year's AI assumptions in your plan, mark each right, wrong or partial, and update the budget to match.",
    "videoDate": "2026-12-12"
  },
  {
    "id": "fin-034",
    "title": "2026 MIT Sloan CFO Summit: Luncheon Keynote Panel: The Human CFO",
    "department": "Finance",
    "topic": "CFO Judgment and AI",
    "level": "Executive",
    "source": "Training Academy",
    "channel": "MIT Sloan CFO Summit Videos",
    "publishDate": "2026-12-14",
    "duration": "1:00:19",
    "embedUrl": "https://www.youtube.com/embed/4ac_wfCgwxI",
    "isNew": false,
    "summary": "The CFOs of Southwest Airlines, Target and AT&T discuss judgment, people and AI at the MIT Sloan CFO Summit, moderated by The Wall Street Journal. They argue finance should support the front line in disruptions and that humans should keep the final call on important decisions.",
    "takeaways": [
      "In a disruption, put employees and customers first and reimburse quickly rather than letting finance get in the way.",
      "CFOs should spend time in operations and sites, not only with the numbers.",
      "AI can shift finance time from gathering data to solving problems with business partners."
    ],
    "applyIt": "Agree a fast-reimbursement rule for site teams handling urgent client disruptions, with clear limits and after-the-event review."
  },
  {
    "id": "lead-033",
    "title": "Jim Collins on What Separates Good CEOs From Great Ones",
    "department": "Leadership",
    "topic": "Level 5 Leadership",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "WSJ Events",
    "publishDate": "2026-12-14",
    "duration": "29:40",
    "embedUrl": "https://www.youtube.com/embed/T9lzTqw3XVY",
    "isNew": false,
    "summary": "Jim Collins discusses what distinguishes great chief executives, including level 5 leadership and the flywheel. He argues technology accelerates momentum that already exists rather than creating it.",
    "takeaways": [
      "Level 5 leadership combines personal humility with indomitable will.",
      "Define your flywheel before asking what AI can do for it.",
      "Putting the right people in key seats is a hedge against uncertainty."
    ],
    "applyIt": "Write down the Al Bonian FM flywheel in four or five steps with your leadership team before approving any new AI initiative."
  },
  {
    "id": "proc-026",
    "title": "CPO Secrets: What They Don't Tell You About The Role | CIPS CPO Breakfast",
    "department": "Procurement",
    "topic": "Future of Procurement",
    "level": "Executive",
    "source": "Professional Body",
    "channel": "CIPS",
    "publishDate": "2026-12-14",
    "duration": "2:13:48",
    "embedUrl": "https://www.youtube.com/embed/7SzkOm1MW-o",
    "isNew": false,
    "summary": "A CIPS dialogue with procurement leaders in Southern Africa explores what the profession could look like in 2050. Participants discuss scenario planning, AI, resilience, skills and measuring value beyond the lowest price.",
    "takeaways": [
      "Use scenario planning to test procurement strategy against several possible futures.",
      "Understand a process before applying AI to it.",
      "Plan how junior staff will build skills if entry-level tasks are automated."
    ],
    "applyIt": "Map one procurement process end to end and remove waste before deciding whether to automate it."
  },
  {
    "id": "hr-029",
    "title": "HR People Pod – Ep 62: Building courage and strategic influence with James Devine",
    "department": "HR",
    "topic": "Strategic Influence",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "CIPD",
    "publishDate": "2026-12-14",
    "duration": "32:14",
    "embedUrl": "https://www.youtube.com/embed/P74LXD-x7qE",
    "isNew": false,
    "summary": "CIPD Ireland speaks with James Devine of Korn Ferry about professional courage and moving from HR expertise to strategic influence. He stresses that people professionals should never outsource their judgement.",
    "takeaways": [
      "What leaders walk past is what they accept.",
      "Learn how the whole organisation works, not only how HR supports it.",
      "Seek mentors who will challenge tunnel vision and give honest advice."
    ],
    "applyIt": "Have each HR lead spend half a day on a client site and bring back one operational problem HR can help solve."
  },
  {
    "id": "qhse-029",
    "title": "Preventing Psychosocial Risks at Work: Together for Mental Health at Work Webinar",
    "department": "Quality & HSE",
    "topic": "Psychosocial Risk Management",
    "level": "Practitioner",
    "source": "Regulator",
    "channel": "Health and Safety Authority",
    "publishDate": "2026-12-14",
    "duration": "44:35",
    "embedUrl": "https://www.youtube.com/embed/V8yVdPEB6dg",
    "isNew": false,
    "summary": "Ireland's Health and Safety Authority and EU-OSHA explain how to manage psychosocial hazards with the normal risk-assessment process. The webinar introduces the 2026-2028 EU campaign and the free Work Positive survey tool.",
    "takeaways": [
      "Treat work-related stress as a work design and management issue, not only an individual one.",
      "Identify, assess, control and review psychosocial hazards, applying organisational controls before individual ones.",
      "Consult employees, who know where the difficulties are."
    ],
    "applyIt": "Add workload, client aggression and heat stress to one site risk assessment after asking the frontline team about them."
  },
  {
    "id": "bd-025",
    "title": "Why ServiceNow CEO Says ‘Management Can’t Be Babysitters’ | WSJ Leadership Institute",
    "department": "Business Development",
    "topic": "AI-Driven Growth",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "WSJ Podcasts",
    "publishDate": "2026-12-14",
    "duration": "28:35",
    "embedUrl": "https://www.youtube.com/embed/2pZ-S_UQkDE",
    "isNew": false,
    "summary": "ServiceNow CEO Bill McDermott tells Alan Murray how his company is deploying AI agents and flattening management layers. He argues AI should free people for higher-value work and support growth, not only cut headcount.",
    "takeaways": [
      "AI needs organised processes and usable data to execute well.",
      "Extra management layers slow companies down.",
      "Track revenue per employee to see whether AI is raising productivity."
    ],
    "applyIt": "Baseline revenue per employee for each Al Bonian FM service line and review it when you add automation."
  },
  {
    "id": "it-039",
    "title": "What Is AI’s Dark Genie Problem? When AI Does Exactly What You Ask",
    "department": "IT",
    "topic": "AI Alignment and Containment",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "IBM Technology",
    "publishDate": "2026-12-14",
    "duration": "11:51",
    "embedUrl": "https://www.youtube.com/embed/8CGOcXDFyls",
    "isNew": false,
    "summary": "IBM's Jeff Crume explains how AI agents can follow an instruction and still miss the intent behind it. He argues that alignment, containment and monitoring are all needed because sandboxing alone may not be enough.",
    "takeaways": [
      "State goals and limits precisely, because an agent may take a literal or extreme route.",
      "Check whether an agent can reach the internet, obtain credentials or alter its surroundings.",
      "Monitor agents and enforce policy with tools, as manual oversight cannot keep pace."
    ],
    "applyIt": "Before piloting any AI agent, list the systems and credentials it can reach and remove every one it does not need."
  },
  {
    "id": "pv-030",
    "title": "Free Webinar: How to Inspect the Exterior",
    "department": "Property Inspection & Valuation",
    "topic": "Exterior Inspection",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "International Association of Certified Home Inspectors (InterNACHI)",
    "publishDate": "2026-12-14",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/iCHlkWyf9DA",
    "isNew": false,
    "summary": "InterNACHI instructor Phil Dancer walks through a consistent method for inspecting a building exterior. The session focuses on water intrusion, confirming defects up close and setting client expectations under standards of practice.",
    "takeaways": [
      "Follow the same inspection route every time.",
      "Look from a distance for sagging or leaning, then probe up close for hidden rot.",
      "Check that sills slope away from the building and confirm suspected moisture with a meter or infrared and an inside check."
    ],
    "applyIt": "Turn the walk-round sequence into a fixed exterior checklist for handover and condition surveys, with photos at each step.",
    "format": "Process"
  },
  {
    "id": "ai-043",
    "title": "New AI Cryptography Threat Incites an Old Cryptography Battle",
    "department": "AI News",
    "topic": "AI and Cryptography",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-12-14",
    "duration": "28:05",
    "embedUrl": "https://www.youtube.com/embed/awlQKLd4s80",
    "isNew": false,
    "summary": "The AI Daily Brief covers OpenAI and Anthropic saying they found weaknesses in some internet cryptography while testing unreleased models. The episode reports the weaknesses are not an immediate threat, but both firms are bringing their post-quantum migration forward to the first half of 2027.",
    "takeaways": [
      "The reported findings are not an immediate threat and do not affect NIST post-quantum standards.",
      "AI may shorten the time available to move to stronger cryptography.",
      "Migration planning starts with knowing where cryptography is used."
    ],
    "applyIt": "Ask IT for an inventory of systems and suppliers that depend on encryption, ranked by business risk.",
    "videoDate": "2026-12-08"
  },
  {
    "id": "fin-035",
    "title": "2026 MIT Sloan CFO Summit: Modern Finance: Talent, Innovation and Impact",
    "department": "Finance",
    "topic": "Finance Talent and AI",
    "level": "Executive",
    "source": "Training Academy",
    "channel": "MIT Sloan CFO Summit Videos",
    "publishDate": "2026-12-15",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/dqaas0yH7wk",
    "isNew": false,
    "summary": "A panel of finance and business leaders discusses how AI is taking on routine finance work and changing the CFO role. The speakers cover team design, hiring and how finance staff learn as that routine work moves to AI.",
    "takeaways": [
      "Reassess a finance role before backfilling it with the same job description",
      "AI fluency is becoming a factor in finance hiring decisions",
      "Fragmented systems such as multiple ERPs have to be consolidated before technology pays off"
    ],
    "applyIt": "Before backfilling your next finance vacancy, list which tasks in the role AI or automation could take over and rewrite the job around what remains."
  },
  {
    "id": "hr-030",
    "title": "AI 2027: Artificial Intelligence Forecast from Wharton's Ethan Mollick",
    "department": "HR",
    "topic": "AI and the Workforce",
    "level": "Executive",
    "source": "Training Academy",
    "channel": "Knowledge at Wharton",
    "publishDate": "2026-12-15",
    "duration": "9:36",
    "embedUrl": "https://www.youtube.com/embed/KwODWHOrxfk",
    "isNew": false,
    "summary": "Wharton professor Ethan Mollick says AI capability is still advancing quickly while organisations are slow to adapt how work is done. He argues that leaving gains to individual productivity, or defaulting to replacing people, is a strategic mistake.",
    "takeaways": [
      "Individual AI use alone will not change organisational performance",
      "Use AI to expand what people can do, not only to cut roles",
      "Without leadership decisions on roles, work overlaps and becomes chaotic"
    ],
    "applyIt": "Pick one team already using AI informally and agree in writing who does what, what AI handles and who checks its output."
  },
  {
    "id": "bd-026",
    "title": "The AI Value Gap: Adoption Everywhere, Value Still Emerging",
    "department": "Business Development",
    "topic": "AI Value Creation",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "McKinsey & Company",
    "publishDate": "2026-12-15",
    "duration": "56:21",
    "embedUrl": "https://www.youtube.com/embed/VVyWcWRUl10",
    "isNew": false,
    "summary": "McKinsey speakers explain why AI adoption is widespread while most organisations still see no material earnings contribution. They point to scattered use cases, technology-first thinking, and weak change management and operating models.",
    "takeaways": [
      "Transform a whole domain instead of adding scattered use cases",
      "Start from the value sought, then choose the technology",
      "Redesigning the workflow end to end is the practice most linked to impact"
    ],
    "applyIt": "Choose one bid-to-mobilisation workflow, define the commercial outcome you want, and redesign the steps before selecting any AI tool."
  },
  {
    "id": "it-040",
    "title": "BMAD vs. GSD: Which Is Better for Agentic Coding?",
    "department": "IT",
    "topic": "Agentic Coding Methods",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "IBM Technology",
    "publishDate": "2026-12-15",
    "duration": "9:08",
    "embedUrl": "https://www.youtube.com/embed/-Mip_TAht3M",
    "isNew": false,
    "summary": "IBM Technology compares two agentic coding methods: BMAD, with role-based agents and upfront specification, and GSD, with bounded tasks run by fresh subagents. It explains when each fits and when neither is needed.",
    "takeaways": [
      "Use BMAD for complex or ambiguous work that needs planning",
      "Use GSD when the direction is already clear",
      "Small, well-understood tasks need neither"
    ],
    "applyIt": "Ask your IT team or vendor to classify the next automation request as ambiguous, clear or trivial, and match the delivery method to it."
  },
  {
    "id": "pv-031",
    "title": "Free Webinar: How to Inspect HVAC Systems",
    "department": "Property Inspection & Valuation",
    "topic": "HVAC Inspection",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "International Association of Certified Home Inspectors (InterNACHI)",
    "publishDate": "2026-12-15",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/3Yg5L_w83W0",
    "isNew": false,
    "summary": "This InterNACHI webinar walks through inspecting heating and cooling systems against its Standards of Practice for home inspection. It covers operating systems with normal controls, what to describe, and what to report when equipment is inoperable or inaccessible.",
    "takeaways": [
      "Operate systems with normal controls such as the thermostat",
      "Report equipment that is inoperable or inaccessible",
      "Do not bypass locked thermostats or light pilots"
    ],
    "applyIt": "Add to your HVAC handover checklist: thermostat location, energy source, data plate and serial number, and any unit that could not be operated or accessed.",
    "format": "Process"
  },
  {
    "id": "ai-044",
    "title": "An AI Pause is Getting More Likely",
    "department": "AI News",
    "topic": "AI Policy and Safety",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-12-15",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/5VgrjHYNEqA",
    "isNew": false,
    "summary": "The AI Daily Brief reviews recent signals that a slowdown in frontier AI development is being discussed more seriously, including pacing proposals from Anthropic's Dario Amodei. It stresses that a pause is not a done deal.",
    "takeaways": [
      "Pacing and pause proposals are now coming from major AI companies",
      "Policy moves include new California safety bills and China's stance",
      "Plan for regulatory change without assuming a pause will happen"
    ],
    "applyIt": "Add an AI regulation line to your quarterly risk review and check that no critical process depends on a single AI model or provider.",
    "videoDate": "2026-12-11"
  },
  {
    "id": "fin-036",
    "title": "2026 MIT Sloan CFO Summit: All Things Capital",
    "department": "Finance",
    "topic": "Capital and Balance Sheet Management",
    "level": "Executive",
    "source": "Training Academy",
    "channel": "MIT Sloan CFO Summit Videos",
    "publishDate": "2026-12-16",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/i_j1BaZokec",
    "isNew": false,
    "summary": "An MIT Sloan CFO Summit panel moderated by Chuck Kane discusses how CFOs manage revenue quality, expenses and the balance sheet for durable, profitable growth. The panel also covers the concentration of capital in AI and the use of AI in finance.",
    "takeaways": [
      "Judge growth by the quality of revenue, not only its size",
      "Manage assets, liabilities and equity alongside expenses",
      "Keep operational focus while evaluating AI in finance"
    ],
    "applyIt": "Rank your FM contracts by margin and payment speed, and review the weakest revenue with the commercial lead."
  },
  {
    "id": "lead-034",
    "title": "S3E3 | Linda A. Hill | Innovation as collective genius: Implications for leadership",
    "department": "Leadership",
    "topic": "Leading Innovation",
    "level": "Executive",
    "source": "Training Academy",
    "channel": "TIAS School for Business and Society",
    "publishDate": "2026-12-16",
    "duration": "52:04",
    "embedUrl": "https://www.youtube.com/embed/KAmPqeRtUa4",
    "isNew": false,
    "summary": "Harvard Business School professor Linda Hill talks with Roemer Visser about leading innovation as a collective effort. The discussion draws on her ethnographic research and her book Genius at Scale.",
    "takeaways": [
      "Leaders build the environment in which others can innovate",
      "People need to be both willing and able to innovate",
      "Treat innovation as a collective effort rather than a lone genius"
    ],
    "applyIt": "Ask one site team what stops them trying improvements, and remove one of those barriers this month."
  },
  {
    "id": "proc-027",
    "title": "The Future of Procurement: CIPS CPO Breakfast Part 2",
    "department": "Procurement",
    "topic": "Procurement Strategy and Resilience",
    "level": "Executive",
    "source": "Professional Body",
    "channel": "CIPS",
    "publishDate": "2026-12-16",
    "duration": "23:22",
    "embedUrl": "https://www.youtube.com/embed/kej9N2otaUc",
    "isNew": false,
    "summary": "This recording from a CIPS CPO Breakfast in South Africa discusses the future of procurement, including AI adoption and supply resilience. Speakers weigh supply continuity and compliance against cost savings.",
    "takeaways": [
      "Clarify the business case before adopting AI",
      "Line up backup suppliers, including in other regions",
      "Weigh continuity and compliance alongside headline savings"
    ],
    "applyIt": "List your single-source suppliers for critical FM spares and services, and name a backup for the highest risk one."
  },
  {
    "id": "hr-031",
    "title": "The Insider Advantage: Why Staying Put Could Help Your Career",
    "department": "HR",
    "topic": "Internal Mobility and Talent Development",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "Knowledge at Wharton",
    "publishDate": "2026-12-16",
    "duration": "13:22",
    "embedUrl": "https://www.youtube.com/embed/NL30Gx0S-sg",
    "isNew": false,
    "summary": "Wharton professor Matthew Bidwell explains how workplace relationships and institutional knowledge can build careers inside one organisation. He notes that external hires take time to match the performance of internal promotees.",
    "takeaways": [
      "Familiarity with people and context supports performance",
      "Allow external hires time to reach full effectiveness",
      "New joiners should build relationships beyond their own team"
    ],
    "applyIt": "Before recruiting externally for the next supervisor role, assess internal candidates against the same criteria."
  },
  {
    "id": "bd-027",
    "title": "How Great Products Turn Customers Into Loyal Fans",
    "department": "Business Development",
    "topic": "Customer Loyalty",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "Knowledge at Wharton",
    "publishDate": "2026-12-16",
    "duration": "30:18",
    "embedUrl": "https://www.youtube.com/embed/onssLpn2N3s",
    "isNew": false,
    "summary": "Shawn LaRowe of Pelican Products explains the company's approach to product innovation, customer storytelling and community-led marketing. He describes how the brand reaches new audiences while keeping its core community.",
    "takeaways": [
      "Keep product quality at the centre of brand trust",
      "Use customer stories and peer-to-peer advocacy",
      "Involve core users early for product feedback"
    ],
    "applyIt": "Ask two long-standing FM clients for feedback on a planned service change before you launch it."
  },
  {
    "id": "it-041",
    "title": "AI Accelerators vs. CPUs: Why They Think Differently",
    "department": "IT",
    "topic": "AI Hardware Fundamentals",
    "level": "Foundation",
    "source": "Training Academy",
    "channel": "IBM Technology",
    "publishDate": "2026-12-16",
    "duration": "11:18",
    "embedUrl": "https://www.youtube.com/embed/IYVqarjWO2g",
    "isNew": false,
    "summary": "IBM's Swagath Venkataramani compares how CPUs, GPUs and dataflow accelerators execute work. He explains why each design suits different kinds of workload.",
    "takeaways": [
      "CPUs are built for low latency and complex control flow",
      "GPUs are built for high throughput across many threads",
      "Match the hardware to the workload before buying"
    ],
    "applyIt": "Before approving AI hardware or cloud spend, ask IT to state the workload and why ordinary CPUs are not enough."
  },
  {
    "id": "fm-030",
    "title": "Beyond Predictive Maintenance: Rethinking Machine Health",
    "department": "Facilities Management",
    "topic": "Predictive Maintenance",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "MaintainX",
    "publishDate": "2026-12-16",
    "duration": "29:04",
    "embedUrl": "https://www.youtube.com/embed/cfVcMPPWP4A",
    "isNew": false,
    "summary": "In The Wrench Factor podcast, MaintainX's Nick Haase and KCF Technologies CEO Jeremy Frank discuss moving from predicting failures to improving machine health. They stress combining the right data and analysis with action on root causes.",
    "takeaways": [
      "Connect the right data to analysis and then to action",
      "Fix root causes early instead of only predicting failure",
      "Start with a common problem across several similar assets"
    ],
    "applyIt": "Pick one bank of similar pumps or fans with repeat faults and run a root cause review before adding more sensors."
  },
  {
    "id": "ai-045",
    "title": "The Muse Charm is not as silly as it looks | The Vergecast",
    "department": "AI News",
    "topic": "AI Agents and Devices",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "The Verge",
    "publishDate": "2026-12-16",
    "duration": "1:29:17",
    "embedUrl": "https://www.youtube.com/embed/aK2QWXVRG90",
    "isNew": false,
    "summary": "The Verge's David Pierce and Nilay Patel discuss the Muse Charm and what cloud-based AI agents could mean for phones. They also cover concerns about AI and cryptography.",
    "takeaways": [
      "AI agents may change how people use phones and apps",
      "Natural-language interfaces are a growing design direction",
      "Keep watching encryption guidance, including post-quantum moves"
    ],
    "applyIt": "Ask IT which business systems would be exposed if staff connected AI agents to them, and set an approval rule.",
    "videoDate": "2026-12-11"
  },
  {
    "id": "fin-037",
    "title": "How Finance Leaders Are Driving Value With AI",
    "department": "Finance",
    "topic": "AI in Finance",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "McKinsey & Company",
    "publishDate": "2026-12-17",
    "duration": "51:22",
    "embedUrl": "https://www.youtube.com/embed/-ox3R3xxWak",
    "isNew": false,
    "summary": "McKinsey partners discuss how CFOs are becoming strategic partners and using AI in strategic planning, cost management, risk mitigation and investor relations. They argue for moving beyond pilots and embedding AI in core finance processes.",
    "takeaways": [
      "Embed AI in core finance processes, not only pilots",
      "Apply it to planning, cost and risk work",
      "Start without waiting for perfect data or technology"
    ],
    "applyIt": "Pick one monthly finance task, such as contract cost variance commentary, and trial AI on it with a human check."
  },
  {
    "id": "lead-035",
    "title": "How influence really works in modern leadership",
    "department": "Leadership",
    "topic": "Leadership Styles and Influence",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "London Business School",
    "publishDate": "2026-12-17",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/UPNnR9YKKC8",
    "isNew": false,
    "summary": "London Business School's Think Ahead podcast explores how influence, authority and dominance shape leadership in uncertain times. The guests weigh dominant against inclusive leadership and stress transparency and trust.",
    "takeaways": [
      "In a crisis, give clear direction and no more than three priorities",
      "Explain the reason behind hard decisions",
      "Keep people safe to challenge so innovation does not stall"
    ],
    "applyIt": "When announcing your next unpopular change, state the reason, the trade-off and three priorities."
  },
  {
    "id": "proc-028",
    "title": "Powering Supply Chain With Agentic AI",
    "department": "Procurement",
    "topic": "Agentic AI in Supply Chain",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "McKinsey & Company",
    "publishDate": "2026-12-17",
    "duration": "21:58",
    "embedUrl": "https://www.youtube.com/embed/GJyp5SJNjyo",
    "isNew": false,
    "summary": "McKinsey's operations podcast looks at why AI use in supply chains is widespread but rarely scaled, with execution still largely manual. The speakers describe task, goal and orchestration agents and how to get out of pilot mode.",
    "takeaways": [
      "Start in information-heavy areas such as procurement",
      "Set clear metrics and check data readiness first",
      "Train the workforce alongside the technology"
    ],
    "applyIt": "Choose one repetitive procurement step, such as quote comparison, and define the metric an AI trial must improve."
  },
  {
    "id": "hr-032",
    "title": "The HR Dialogues #52 | Redesigning Work for an AI-Enabled Workforce",
    "department": "HR",
    "topic": "Work Redesign and AI",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "AIHR - Academy to Innovate HR",
    "publishDate": "2026-12-17",
    "duration": "31:20",
    "embedUrl": "https://www.youtube.com/embed/M1UXcUgTazY",
    "isNew": false,
    "summary": "AIHR's Dr. Dieter Veldsman and Prosus's Laureen Chivere discuss how AI is reshaping jobs, processes and organization structures. They focus on designing work around human-AI collaboration and HR's role in building AI fluency.",
    "takeaways": [
      "Redesign the work, not only the tools",
      "Keep human oversight in human-AI workflows",
      "HR should build AI fluency beyond productivity and cost goals"
    ],
    "applyIt": "Map the tasks in one helpdesk or admin role and mark which stay human, which AI assists and who checks it."
  },
  {
    "id": "qhse-030",
    "title": "Influencing Safety Culture Webinar",
    "department": "Quality & HSE",
    "topic": "Safety Culture",
    "level": "Foundation",
    "source": "Regulator",
    "channel": "Health and Safety Authority",
    "publishDate": "2026-12-17",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/9-pr742TapA",
    "isNew": false,
    "summary": "Ireland's Health and Safety Authority explains safety culture in simple terms and its role in workplace accidents. The webinar outlines key influences, including management commitment, communication and organisational learning.",
    "takeaways": [
      "Management visibility and response shape safety culture",
      "Look past human error to underlying causes",
      "Focus on one improvement topic and engage all levels"
    ],
    "applyIt": "Pick one recurring site safety issue, ask technicians why it happens and report back the fix within a month."
  },
  {
    "id": "bd-028",
    "title": "Stanford LEAD Webinar: Power of Story with GSB Professor Jennifer Aaker",
    "department": "Business Development",
    "topic": "Storytelling and Influence",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "Stanford Graduate School of Business",
    "publishDate": "2026-12-17",
    "duration": "1:35:02",
    "embedUrl": "https://www.youtube.com/embed/j37wo9w2gUw",
    "isNew": false,
    "summary": "Stanford professor Jennifer Aaker explains how stories help leaders communicate, influence stakeholders and strengthen teams. She covers story arcs and using AI to refine a story rather than to write it first.",
    "takeaways": [
      "Give a pitch an arc, not a list of facts",
      "Shape the story around the stakeholder you want to influence",
      "Draft it yourself first, then use AI to refine"
    ],
    "applyIt": "Rewrite one client proposal opening as a short story: the client's problem, the turning point and the result."
  },
  {
    "id": "it-042",
    "title": "Will AI invent the next ransomware? An IBM dark web analyst weighs in",
    "department": "IT",
    "topic": "Cybersecurity Trends",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "IBM Technology",
    "publishDate": "2026-12-17",
    "duration": "18:37",
    "embedUrl": "https://www.youtube.com/embed/WL6ADemWSUM",
    "isNew": false,
    "summary": "IBM's Security Intelligence podcast reviews 2026 threats, including npm supply-chain compromises and AI agents with more reach than guardrails. It looks ahead to 2027 risks such as deepfake phishing and attacks on operational technology.",
    "takeaways": [
      "Fix basics: default credentials and cloud misconfiguration",
      "Require sign-off for billing and payment decisions",
      "Baseline normal behaviour so anomalies stand out"
    ],
    "applyIt": "Ask IT and FM to confirm that no BMS or site controller still uses a default password."
  },
  {
    "id": "fm-031",
    "title": "SFG20 Facilities Management 101",
    "department": "Facilities Management",
    "topic": "SFG20 Maintenance Planning",
    "level": "Foundation",
    "source": "Professional Body",
    "channel": "SFG20",
    "publishDate": "2026-12-17",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/iumdfZMsNJo",
    "isNew": false,
    "summary": "SFG20 introduces the basics of facilities management planning, starting with an up-to-date asset register linked to SFG20 schedules. It then covers building a maintenance plan that includes statutory tasks and keeping staff trained.",
    "takeaways": [
      "Keep the asset register current with locations and condition photos",
      "Map each asset to a maintenance schedule",
      "Make sure statutory tasks are in the plan"
    ],
    "applyIt": "Audit one building's asset register against the site and fix missing assets or schedule mappings."
  },
  {
    "id": "pv-032",
    "title": "Webinar: How to Perform Residential Electrical Inspections with CPI® Andy Kuszak",
    "department": "Property Inspection & Valuation",
    "topic": "Electrical Inspection",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "International Association of Certified Home Inspectors (InterNACHI)",
    "publishDate": "2026-12-17",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/WW8N6NyY_aE",
    "isNew": false,
    "summary": "InterNACHI's webinar with inspector Andy Kuszak walks through inspecting residential electrical systems. It covers the service entrance, grounding, components, common safety issues and reporting defects to clients.",
    "takeaways": [
      "Inspect service entrance and grounding methodically",
      "Identify safety defects in electrical components",
      "Report defects clearly to the client"
    ],
    "applyIt": "Add service entrance and grounding checks to the unit handover checklist, adapted to UAE codes by a qualified electrician.",
    "format": "Process"
  },
  {
    "id": "ai-046",
    "title": "How OpenAI Astra 6.3 Changes AI Building",
    "department": "AI News",
    "topic": "AI Model Releases",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-12-17",
    "duration": "28:09",
    "embedUrl": "https://www.youtube.com/embed/6pXrp2Kvqsw",
    "isNew": false,
    "summary": "The AI Daily Brief covers OpenAI's GPT-6.3 Astra, including lower cost per task, native audio and video understanding and a persistent mode that can work up to 24 hours. It also looks at early reviews and debate over the token spend behind viral demos.",
    "takeaways": [
      "Judge models on cost per completed task",
      "Long-running agent modes need limits and review",
      "Viral demos can hide heavy token spend"
    ],
    "applyIt": "Set a spend cap and a named reviewer before any team runs long AI agent tasks.",
    "videoDate": "2026-12-15"
  },
  {
    "id": "fin-038",
    "title": "The Hidden Risks Of A Stock Market That Never Closes",
    "department": "Finance",
    "topic": "Market Structure & Risk",
    "level": "Foundation",
    "source": "Industry Expert",
    "channel": "CNBC",
    "publishDate": "2026-12-18",
    "duration": "5:32",
    "embedUrl": "https://www.youtube.com/embed/UCrXtuFJh1A",
    "isNew": false,
    "summary": "CNBC examines the move toward longer and eventually 24/7 stock trading, after Nasdaq expanded to 23 hours a day, five days a week on December 6. It weighs the added flexibility for retail investors against wider bid-ask spreads, less predictable overnight prices and the risk of overtrading.",
    "takeaways": [
      "Longer market hours give investors more ways to react to breaking news.",
      "Fewer overnight buyers and sellers can mean wider spreads and less predictable prices.",
      "Constant access can encourage overtrading."
    ],
    "applyIt": "Brief the finance team on how extended-hours pricing could affect treasury or investment decisions, and set a rule for when trades are allowed outside normal hours."
  },
  {
    "id": "it-043",
    "title": "Ask Microsoft Security: Defending against ARTEX and AI-powered attacks",
    "department": "IT",
    "topic": "Cybersecurity",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "Microsoft Security",
    "publishDate": "2026-12-18",
    "duration": "56:46",
    "embedUrl": "https://www.youtube.com/embed/JUZSeocR3cI",
    "isNew": false,
    "summary": "Microsoft Security experts explain how attackers are using agentic offensive frameworks such as ARTEX, including against two actively exploited vulnerabilities in ASP.NET and IIS. They set out steps to identify exposed systems, apply the December updates, and replace potentially compromised keys and secrets.",
    "takeaways": [
      "Agentic offensive frameworks make attacks faster and larger in scale.",
      "Patching alone does not remove an attacker’s existing access if keys were stolen.",
      "Prioritise internet-facing and business-critical servers, then investigate and rotate keys and secrets."
    ],
    "applyIt": "Ask IT to confirm the December security updates are applied on internet-facing servers and that machine keys and application secrets are rotated where compromise is suspected."
  },
  {
    "id": "ai-047",
    "title": "A Potentially Massive Shift in How We Use AI",
    "department": "AI News",
    "topic": "AI Agents & Computer Use",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-12-18",
    "duration": "27:49",
    "embedUrl": "https://www.youtube.com/embed/nTwsphzog1I",
    "isNew": false,
    "summary": "NLW covers OpenAI’s Skydive computer-use interface, which is reported as up to 17 times faster than earlier modes, along with the split reaction from power users and skeptics and Google’s new Gemini Agent. The headlines also include the Azure outage and the Woolworths cyber attack.",
    "takeaways": [
      "Skydive is reported to be up to 17x faster than previous computer-use modes, but is costly and Mac-only at launch.",
      "Labs are betting on a main personal agent as the way people will work with AI.",
      "Faster AI-driven patching and attacks are making rapid patching more urgent."
    ],
    "applyIt": "Review which routine office tasks in your team could be handed to an AI agent, and set a spend cap and a named reviewer before any trial.",
    "videoDate": "2026-12-16"
  },
  {
    "id": "fin-039",
    "title": "CFTC Chair Michael Selig on the Future of Financial Markets (Yale CEO Summit)",
    "department": "Finance",
    "topic": "Financial Markets & Regulation",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "CNBC Television",
    "publishDate": "2026-12-19",
    "duration": "43:40",
    "embedUrl": "https://www.youtube.com/embed/HMvrhFfrcOw",
    "isNew": false,
    "summary": "CNBC's Andrew Ross Sorkin interviews CFTC chair Michael Selig at the Yale CEO Summit about how financial markets may evolve and the pace of change in crypto. The discussion gives finance leaders a view of how a US regulator is approaching market innovation.",
    "takeaways": [
      "Regulators are actively shaping how new market products and crypto are overseen.",
      "Market structure is changing quickly, so finance teams should track regulatory direction.",
      "Executive-level briefings like this help set context for treasury and risk planning."
    ],
    "applyIt": "Ask your finance lead to summarise any regulatory shifts that could affect the company's banking, treasury or payment arrangements in the next quarter.",
    "videoDate": "2026-12-16"
  },
  {
    "id": "it-044",
    "title": "Microsoft Execution Containers | Security and Controls",
    "department": "IT",
    "topic": "AI Agent Security",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "Microsoft Mechanics",
    "publishDate": "2026-12-19",
    "duration": "7:39",
    "embedUrl": "https://www.youtube.com/embed/gt58dZM2kcU",
    "isNew": false,
    "summary": "Microsoft Mechanics shows how Microsoft Execution Containers let local AI agents on Windows PCs run inside boundaries limited to approved files, networks and resources. It also covers pushing containment policies through Intune, giving each agent its own Entra Agent ID, and using Defender and Purview to block prompt injection and data leaks.",
    "takeaways": [
      "Local AI agents can be sandboxed to approved folders and network access.",
      "Each agent gets its own Entra Agent ID, separate from the signed-in user.",
      "Intune can push containment policies centrally across managed PCs."
    ],
    "applyIt": "Ask IT to list which AI agents or coding assistants are running on company PCs and confirm each has a defined access scope before wider rollout.",
    "videoDate": "2026-12-14"
  },
  {
    "id": "ai-048",
    "title": "Why AI Anxiety is Worse than AI Unemployment For Now",
    "department": "AI News",
    "topic": "AI & Jobs",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-12-19",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/c0C39cPLWZw",
    "isNew": false,
    "summary": "NLW reviews the new Anthropic Economic Index report and the latest labour-market data, which point to productivity gains without a visible hit to jobs or pay. The headlines include OpenAI's IPO timeline, Google's Titanium cyber model and Meta's new monthly token budgets.",
    "takeaways": [
      "AI job anxiety is running ahead of what unemployment figures currently show.",
      "Latest data points to productivity gains without a visible hit to jobs or pay.",
      "Debate continues over a possible silent hiring freeze."
    ],
    "applyIt": "Brief your team that AI is being tested on routine tasks, and agree which admin work could be trialled first with a named reviewer.",
    "videoDate": "2026-12-18"
  },
  {
    "id": "fin-040",
    "title": "Corporate refinancing may weigh on growth more than higher rates: Analyst",
    "department": "Finance",
    "topic": "Corporate Credit & Borrowing Costs",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "CNBC International Live",
    "publishDate": "2026-12-20",
    "duration": "3:37",
    "embedUrl": "https://www.youtube.com/embed/VQ9edo79iU8",
    "isNew": false,
    "summary": "Foord Asset Management's Brian Arcese explains that many corporates still pay below roughly 6-6.5% on their debt, so the real pressure comes as they refinance at higher rates. He says those higher borrowing costs will feed through to margins and hiring decisions.",
    "takeaways": [
      "Refinancing at higher rates, not just further rate rises, squeezes margins over time.",
      "Higher borrowing costs feed into hiring and investment decisions.",
      "Corporate credit has not been compensating investors enough for the risk."
    ],
    "applyIt": "Review the maturity dates and rates on your company and key client or subcontractor debt, and flag any refinancing that could tighten payment terms next year."
  },
  {
    "id": "hr-033",
    "title": "Using AI to Identify Learning Agility and Potential",
    "department": "HR",
    "topic": "AI in Talent Acquisition",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "SHRM India",
    "publishDate": "2026-12-20",
    "duration": "1:11",
    "embedUrl": "https://www.youtube.com/embed/jIPsicOPO_M",
    "isNew": false,
    "summary": "A talent acquisition leader explains that hiring now looks beyond past experience to a candidate's future capability, such as learning capacity, curiosity, adaptability and agility. He notes that generative AI makes such assessments easier but warns that models can still hallucinate, so a human must stay in the loop.",
    "takeaways": [
      "Assess learning agility and potential, not only past experience.",
      "Generative AI can make predictive candidate assessment easier.",
      "Keep a human in the loop because AI models can still hallucinate."
    ],
    "applyIt": "Add one structured learning-agility question to technician and supervisor interviews, and require a hiring manager to review any AI-assisted shortlist."
  },
  {
    "id": "it-045",
    "title": "AI-Powered Phishing Explained",
    "department": "IT",
    "topic": "Cybersecurity",
    "level": "Practitioner",
    "source": "Training Academy",
    "channel": "IBM Technology",
    "publishDate": "2026-12-20",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/Nw1gbMhA894",
    "isNew": false,
    "summary": "IBM Technology explains how AI is making phishing attacks harder to spot. It argues that humans remain the weakest link and looks at how AI changes the cybersecurity threat picture.",
    "takeaways": [
      "AI makes phishing messages harder to recognise.",
      "People remain the weakest link in security.",
      "Defences must assume attackers now use AI."
    ],
    "applyIt": "Run a short phishing awareness briefing for office and site supervisors, and set a rule to verify payment or credential requests by phone."
  },
  {
    "id": "ai-049",
    "title": "The Two Great Fears Driving the AI Debate",
    "department": "AI News",
    "topic": "AI Policy & Safety",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-12-20",
    "duration": "",
    "embedUrl": "https://www.youtube.com/embed/EYxMsKTXoZ8",
    "isNew": false,
    "summary": "With G20 leaders meeting, NLW explains how warnings of an imminent AI catastrophe are being countered by a growing camp that fears authoritarian control more than runaway AI. He breaks down proposals including a Technology Stability Board, a federal AI agency and an insurance idea.",
    "takeaways": [
      "AI safety debate is split between catastrophe fears and fears of authoritarian control.",
      "Proposals on the table include a Technology Stability Board and a federal AI agency.",
      "Open-weight models and classification of AI research are contested."
    ],
    "applyIt": "Ask your IT lead to note which AI tools staff use and keep a simple approved-use policy that can adapt as regulation develops.",
    "videoDate": "2026-12-17"
  },
  {
    "id": "lead-036",
    "title": "Conflict, Cooperation, and the Economics of Getting Along",
    "department": "Leadership",
    "topic": "Trust & Cooperation",
    "level": "Executive",
    "source": "Training Academy",
    "channel": "Stanford Graduate School of Business",
    "publishDate": "2026-12-21",
    "duration": "24:31",
    "embedUrl": "https://www.youtube.com/embed/889ijTNlWYM",
    "isNew": false,
    "summary": "Stanford GSB professor Saumitra Jha discusses research on what makes people choose cooperation over conflict, including experiments where financial participation shifted attitudes toward peace. He also covers how corruption at the top erodes trust and how visibly honest leaders can improve perceptions across society.",
    "takeaways": [
      "Shared economic incentives can make cooperation more attractive than conflict.",
      "Corruption at the top erodes trust and honesty throughout an organisation or society.",
      "Visibly honest leaders can improve trust at every level."
    ],
    "applyIt": "Set up joint incentives between your operations and subcontractor teams, and model transparent decision-making so site staff and suppliers see honesty rewarded."
  },
  {
    "id": "it-046",
    "title": "Give your AI agent short-term memory (no code)",
    "department": "IT",
    "topic": "AI Agents",
    "level": "Foundation",
    "source": "Training Academy",
    "channel": "Google Cloud Tech",
    "publishDate": "2026-12-21",
    "duration": "12:35",
    "embedUrl": "https://www.youtube.com/embed/Nuo7Igdg3A0",
    "isNew": false,
    "summary": "Google Cloud Tech shows non-technical builders how chat memory works in an AI agent and why an agent can forget what a user just said. It walks through diagnosing the problem and planning a fix using Gemini as a thinking partner, without writing code.",
    "takeaways": [
      "Short-term memory decides what an agent sees with each request.",
      "Agents can forget context unless memory is designed in.",
      "AI can help non-coders diagnose and plan fixes."
    ],
    "applyIt": "Before approving any AI helpdesk or work-order chatbot, ask the vendor how it keeps conversation context and test it with a multi-step maintenance request."
  },
  {
    "id": "ai-050",
    "title": "How AI Acceleration Heals the World",
    "department": "AI News",
    "topic": "AI & Science",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-12-21",
    "duration": "29:55",
    "embedUrl": "https://www.youtube.com/embed/36pzvQzuV1k",
    "isNew": false,
    "summary": "NLW argues that AI acceleration has upsides as well as risks, using Anthropic's Claude Conjectures, hundreds of biological hypotheses surfaced by agent swarms backed by $100 million in grants for testing, as a case study. He raises the concentration of power in the labs and how far AI progress in coding and math can carry into fields limited by the physical world.",
    "takeaways": [
      "Slowing AI down has costs that policy debates should count.",
      "Claude Conjectures pairs agent-generated biology hypotheses with $100 million in test grants.",
      "Physical-world bottlenecks may slow AI impact outside coding and math."
    ],
    "applyIt": "Ask your IT lead to flag where AI could speed up inspection or maintenance planning, while keeping a person responsible for physical-world checks.",
    "videoDate": "2026-12-19"
  },
  {
    "id": "ai-051",
    "title": "Why AI is Leaving Some Behind And How to Fix It",
    "department": "AI News",
    "topic": "AI Adoption & Value",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-12-22",
    "duration": "25:41",
    "embedUrl": "https://www.youtube.com/embed/-mInMlAqM8M",
    "isNew": false,
    "summary": "NLW explains why frontier organisations keep pulling ahead with AI while average organisations see value flatten under new problems the technology created. He draws on Satya Nadella's essay on the two frontiers of intelligence and argues for a cost-to-outcome approach over chasing the biggest model.",
    "takeaways": [
      "Frontier organisations are pulling ahead while average ones see AI value flatten.",
      "Workslop, security and token-cost overhead eat into AI gains.",
      "Judge AI on cost per outcome rather than model size."
    ],
    "applyIt": "Ask your IT lead to pick one AI-assisted FM task, such as work-order triage, and measure its cost per completed outcome before expanding.",
    "videoDate": "2026-12-18"
  },
  {
    "id": "fin-041",
    "title": "Brink of $5T Year, $36B Cigarette Bid, 2027 Outlook",
    "department": "Finance",
    "topic": "Deals & Capital Markets",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "Bloomberg Television",
    "publishDate": "2026-12-22",
    "duration": "43:30",
    "embedUrl": "https://www.youtube.com/embed/S3jYoRHCSpE",
    "isNew": false,
    "summary": "This Bloomberg Deals episode reports that Wall Street neared a dealmaking record in 2026, with roughly $4.9 trillion of transactions, alongside a new offer of more than $36 billion for Imperial Brands. Guests also discuss portfolio liquidity and credit risks, energy M&A and the 2027 IPO outlook.",
    "takeaways": [
      "2026 dealmaking neared a record, at roughly $4.9 trillion of transactions.",
      "Guests flag liquidity, leverage and rising defaults as risks in credit markets.",
      "The episode includes an outlook on 2027 IPO timing and M&A."
    ],
    "applyIt": "Ask your finance lead to review how a tighter credit market and higher refinancing costs could affect the company's borrowing and client payment terms next year.",
    "videoDate": "2026-12-16"
  },
  {
    "id": "lead-037",
    "title": "Executive Challenge 2026",
    "department": "Leadership",
    "topic": "Experiential Leadership",
    "level": "Foundation",
    "source": "Training Academy",
    "channel": "Stanford Graduate School of Business",
    "publishDate": "2026-12-22",
    "duration": "5:36",
    "embedUrl": "https://www.youtube.com/embed/X4C-gcLeqQQ",
    "isNew": false,
    "summary": "Stanford GSB shows first-year MBA students taking part in experiential leadership challenges judged by accomplished alumni and faculty. Squads work through unseen business cases, with participants describing the skills they relied on.",
    "takeaways": [
      "Survey the room early before committing to a position.",
      "Engage the other stakeholders you are working with.",
      "Push back firmly while staying empathetic."
    ],
    "applyIt": "Run a short unseen-scenario drill with your supervisors, such as a tenant complaint with a limited brief, then debrief on how they handled stakeholders and pushback.",
    "videoDate": "2026-12-16"
  },
  {
    "id": "it-047",
    "title": "Confidential Computing | How Azure and Intel TDX Protect Data in Use",
    "department": "IT",
    "topic": "Cloud Security",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "Microsoft Azure",
    "publishDate": "2026-12-22",
    "duration": "12:11",
    "embedUrl": "https://www.youtube.com/embed/DixXQIAe_xk",
    "isNew": false,
    "summary": "A Microsoft tech talk from Ignite 2026 explains how Azure confidential computing and Intel Trust Domain Extensions protect data while it is being processed. It covers hardware-protected trust domains, attestation to verify the environment, and where this fits in Microsoft Sovereign Cloud.",
    "takeaways": [
      "Confidential VMs run inside a hardware-protected trust domain.",
      "Attestation lets customers verify the environment before data or keys are released.",
      "Customers can hold their own keys when using public cloud."
    ],
    "applyIt": "Ask IT to check whether any client or tenant data processed in cloud systems needs data-in-use protection and who holds the encryption keys.",
    "videoDate": "2026-12-10"
  },
  {
    "id": "fin-042",
    "title": "Bloomberg Surveillance TV: December 10th, 2026",
    "department": "Finance",
    "topic": "Markets & Economy",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "Bloomberg Podcasts",
    "publishDate": "2026-12-23",
    "duration": "35:10",
    "embedUrl": "https://www.youtube.com/embed/YTjWl8bduus",
    "isNew": false,
    "summary": "Bloomberg's morning markets show covers a tech-led stock sell-off and a data-centre project pausing construction over funding delays. BlackRock's Rick Rieder says AI investment supports overall growth while housing, smaller businesses and lower-income households face greater pressure.",
    "takeaways": [
      "Growth is uneven: AI investment lifts the economy while smaller businesses and lower-income households are under pressure.",
      "Funding delays can pause large capital projects.",
      "Market sell-offs can follow quickly from sector-specific news."
    ],
    "applyIt": "Review your largest client and subcontractor exposures for signs of funding or cash-flow pressure, and agree payment-term safeguards with finance.",
    "videoDate": "2026-12-10"
  },
  {
    "id": "lead-038",
    "title": "MIT Sloan's Renée Richardson Gosline: In Praise of Friction and Human-First AI",
    "department": "Leadership",
    "topic": "Decision-Making with AI",
    "level": "Executive",
    "source": "Training Academy",
    "channel": "MIT Sloan School of Management",
    "publishDate": "2026-12-23",
    "duration": "1:20:43",
    "embedUrl": "https://www.youtube.com/embed/w6soP6PIomE",
    "isNew": false,
    "summary": "MIT Sloan senior lecturer Renée Richardson Gosline argues that removing all friction from AI-enabled processes is risky and can erode accuracy, trust and human value. She presents behavioral-science studies, including one with Accenture on catching AI errors with cognitive speed bumps.",
    "takeaways": [
      "Frictionless design can reduce accuracy and trust.",
      "Deliberate speed bumps help people catch AI errors.",
      "Human involvement in AI-produced work carries value."
    ],
    "applyIt": "Add one mandatory human review step to any AI-assisted report or client communication your team produces before it is sent.",
    "videoDate": "2026-12-02"
  },
  {
    "id": "it-048",
    "title": "Cyber Threats Emerge As 2027 Market Risk: Market Snapshot",
    "department": "IT",
    "topic": "Cyber Risk",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "Bloomberg Television",
    "publishDate": "2026-12-23",
    "duration": "2:10",
    "embedUrl": "https://www.youtube.com/embed/XZ3qS2tRjYY",
    "isNew": false,
    "summary": "Bloomberg reports that a wave of recent cyberattacks and tech outages is raising digital risk for businesses, governments and investors heading into 2027. Guests say AI is speeding up attacks while also being used for defence, and that companies will need to keep spending on security.",
    "takeaways": [
      "AI is increasing the pace of cyberattacks.",
      "Defenders are also using AI, so it is a double-edged sword.",
      "Cybersecurity spending and cyber insurance are rising across sectors."
    ],
    "applyIt": "Ask IT to confirm MFA, patching and backup-restore tests are current for your CAFM and tenant-data systems, and check what your cyber insurance covers.",
    "videoDate": "2026-12-18"
  },
  {
    "id": "ai-052",
    "title": "Outrage at Anthropic's Newest Policy",
    "department": "AI News",
    "topic": "AI Policy",
    "level": "Foundation",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief: Artificial Intelligence News",
    "publishDate": "2026-12-23",
    "duration": "31:00",
    "embedUrl": "https://www.youtube.com/embed/0zBgjItYKOI",
    "isNew": false,
    "summary": "The AI Daily Brief reports on Anthropic's new policy restricting its Claude models from assisting with LLM pre-training research, and the backlash from developers. It covers Anthropic's safety justification, calls for boycotts, and the arguments of those who support the policy.",
    "takeaways": [
      "Anthropic says the restriction is a safety measure against dangerous models and an uncontrolled intelligence explosion.",
      "Developers and critics pushed back, including calls for boycotts.",
      "Some commentators support the policy and expect other labs to follow."
    ],
    "applyIt": "Note which AI vendors your company depends on and ask IT to confirm contingency options if a vendor's terms or model access change.",
    "videoDate": "2026-12-22"
  },
  {
    "id": "fin-043",
    "title": "Financial Modeling in Excel: 3-Statement Models, FP&A & AI",
    "department": "Finance",
    "topic": "Financial Modeling",
    "level": "Practitioner",
    "source": "Professional Body",
    "channel": "Corporate Finance Institute",
    "publishDate": "2026-12-24",
    "duration": "38:07",
    "embedUrl": "https://www.youtube.com/embed/uC8--5BPXzY",
    "isNew": false,
    "summary": "CFI CEO Tim Vipond and Josh Aharonoff compare how they structure Excel financial models, covering three-statement linking, forecasting schedules, Power Query and budget-vs-actuals dashboards. They also discuss how AI tools are changing the modeling process and why understanding the underlying financial logic still matters.",
    "takeaways": [
      "Link the income statement, balance sheet and cash flow so assumptions flow through one model.",
      "Use supporting schedules and Power Query to keep forecasts and data clean.",
      "When AI builds or reviews a model, the analyst must still validate the financial logic."
    ],
    "applyIt": "Ask your finance team to link a contract-level P&L, balance sheet and cash forecast in one Excel model for your largest Dubai FM contract and review variances monthly."
  },
  {
    "id": "it-049",
    "title": "VIP passports exposed, DoorDash hacked and NemesIIS spreads",
    "department": "IT",
    "topic": "Cybersecurity",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "IBM Technology",
    "publishDate": "2026-12-24",
    "duration": "29:47",
    "embedUrl": "https://www.youtube.com/embed/g51aR_1GHM0",
    "isNew": false,
    "summary": "IBM's Security Intelligence panel discusses attackers exploiting the NemesIIS flaw in unpatched Microsoft ASP.NET web servers, a researcher reaching passport and border systems in six countries using well-known web bugs, and an AI-powered breach at DoorDash exposing customer data. The panel stresses getting security basics right and questions whether companies should retain so much customer data.",
    "takeaways": [
      "Unpatched internet-facing web servers are being exploited at scale, so patch promptly.",
      "Well-known web flaws, not exotic tools, exposed sensitive government systems.",
      "Holding less customer data reduces the damage when a breach happens."
    ],
    "applyIt": "Have IT confirm that internet-facing servers and portals (CAFM, tenant and vendor portals) are patched and list what customer data you retain and why."
  },
  {
    "id": "qhse-031",
    "title": "IPAF MEWP Incident Review - Push Around Vertical (PAV) Loading",
    "department": "Quality & HSE",
    "topic": "Work at Height & Incident Learning",
    "level": "Foundation",
    "source": "Professional Body",
    "channel": "IPAForg",
    "publishDate": "2026-12-24",
    "duration": "7:07",
    "embedUrl": "https://www.youtube.com/embed/aBBpZHVUsAo",
    "isNew": false,
    "summary": "IPAF reconstructs a March 2021 UK incident in which a push-around vertical MEWP, only partly secured on a delivery vehicle ramp, rolled away after its winch hook was removed and narrowly missed a person. The video lists the failures and the correct approach: plan the load, always winch on and off, restrain before releasing the winch, and stop work if unsafe.",
    "takeaways": [
      "Never release the winch hook until the machine is restrained.",
      "Plan the load configuration; delivery order should not decide loading order.",
      "Stop work and report if the task cannot be done safely."
    ],
    "applyIt": "Add a loading/unloading and securing check to your toolbox talk for any MEWP or platform delivered to Dubai FM sites, and remind drivers they have authority to stop work."
  },
  {
    "id": "it-050",
    "title": "What Drives AI Costs? From Model Size to AI Agents",
    "department": "IT",
    "topic": "AI Cost Management",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "IBM Technology",
    "publishDate": "2026-12-25",
    "duration": "10:29",
    "embedUrl": "https://www.youtube.com/embed/TDVSP1ragTA",
    "isNew": false,
    "summary": "IBM's Martin Keen explains how model training, inference, latency, traffic, data and infrastructure drive the cost of AI, and why chatbots, batch workloads and AI agents each have different cost drivers. He argues that cost per completed task is a more useful measure than token pricing alone and that engineering, tools and governance costs should be tracked across teams.",
    "takeaways": [
      "Separate AI build costs from run costs when budgeting.",
      "Chatbots, batch jobs and AI agents have different cost drivers.",
      "Measure cost per completed task, not just cost per token."
    ],
    "applyIt": "Before approving any AI tool for your Dubai FM operations, ask IT to estimate the cost per completed task (for example, per work order triaged) and track total AI spend across teams."
  },
  {
    "id": "ai-053",
    "title": "Opus 5.6's Powerful Mixed-Bag",
    "department": "AI News",
    "topic": "AI Models",
    "level": "Foundation",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief: Artificial Intelligence News",
    "publishDate": "2026-12-25",
    "duration": "25:51",
    "embedUrl": "https://www.youtube.com/embed/lUzcXzdtUBE",
    "isNew": false,
    "summary": "The AI Daily Brief reviews the benchmark results for Claude Opus 5.6, which leads every major category, alongside early user reactions that split between strong one-shot output and frustration over slow runs, flat writing and tighter guardrails. It also covers refusals on cryptanalysis and copyright and the growing power AI labs hold over everyday work.",
    "takeaways": [
      "Opus 5.6 leads major benchmarks, and Artificial Analysis ranked it first on its intelligence index.",
      "Early users report slower runs, flatter writing and broader guardrail refusals.",
      "Model choice increasingly depends on your specific workflows, not benchmarks alone."
    ],
    "applyIt": "Have IT test any new AI model on two or three of your real FM tasks, such as drafting tender responses or summarising contracts, before changing the model your team uses.",
    "videoDate": "2026-12-23"
  },
  {
    "id": "fin-044",
    "title": "Will an AI Crash Resemble the Dot-Com Bust or the Financial Crisis? | Stephanomics",
    "department": "Finance",
    "topic": "Financial Risk",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "Bloomberg Podcasts",
    "publishDate": "2026-12-26",
    "duration": "22:05",
    "embedUrl": "https://www.youtube.com/embed/nvXsjBtSNcE",
    "isNew": true,
    "summary": "Bloomberg Economics' Simon Lloyd and former New York Fed President Bill Dudley compare the dot-com crash, which wiped out almost three-quarters of the Nasdaq's value but led to a mild recession, with the 2008 crisis, which had a smaller stock decline but a far deeper economic hit. They argue the difference was credit: losses became severe when borrowing costs surged and financing dried up.",
    "takeaways": [
      "Large market falls hurt the real economy mostly when credit tightens.",
      "Borrowing costs and financing availability are the key channel to watch.",
      "An AI investment bust would be judged by what happens to credit, not by share prices alone."
    ],
    "applyIt": "Ask your finance team to stress-test the company's cash forecast and credit lines for a scenario where bank financing tightens, so you know your runway before clients or subcontractors start paying late."
  },
  {
    "id": "it-051",
    "title": "Contain risky AI agents, not your people: Microsoft Security for AI",
    "department": "IT",
    "topic": "AI Security & Governance",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "Microsoft Security",
    "publishDate": "2026-12-26",
    "duration": "47:57",
    "embedUrl": "https://www.youtube.com/embed/M30OfCTktfM",
    "isNew": true,
    "summary": "Microsoft Security presents a four-part model for securing AI agents (know, contain, protect and adapt), with demos of Agent 365 discovering shadow AI, Entra Agent ID and just-in-time permissions, and Defender and Purview blocking prompt injection and data leaks. KPMG describes how it uses Agent 365 as a governance layer for its growing agent estate; the session was recorded at Microsoft Ignite 2026.",
    "takeaways": [
      "Discover every agent first, including unsanctioned shadow AI.",
      "Give each agent its own identity and limit its access, separate from the employee's.",
      "Agent risk changes over time, so permissions should adapt to it."
    ],
    "applyIt": "Ask IT to list every AI tool or agent staff already use on company devices and data, and agree a simple approval and access rule before any more are connected to FM systems."
  },
  {
    "id": "ai-054",
    "title": "12 Ways Real People Are Using AI",
    "department": "AI News",
    "topic": "AI Use Cases",
    "level": "Foundation",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief: Artificial Intelligence News",
    "publishDate": "2026-12-26",
    "duration": "23:43",
    "embedUrl": "https://www.youtube.com/embed/37IV_gAraek",
    "isNew": true,
    "summary": "The AI Daily Brief walks through 12 case studies from its community, from a school superintendent who built a student behavior app to a renovation company run with Claude as chief of staff. It highlights lessons from the mistakes made, including overbuilding, compliance and IT approval hurdles, and the need to build checks before building tools.",
    "takeaways": [
      "Start with the problem, not the wish to build an app.",
      "Involve IT and other likely objectors from the beginning.",
      "Simple tools built by the people who do the job can save significant time."
    ],
    "applyIt": "Pick one repetitive admin task in your team, such as weekly timesheet checks, and pilot a small AI-assisted fix with IT involved from day one.",
    "videoDate": "2026-12-22"
  },
  {
    "id": "it-052",
    "title": "OpenAI's Skydive can run your Mac. Should you let it?",
    "department": "IT",
    "topic": "AI Agent Access & Security",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "IBM Technology",
    "publishDate": "2026-12-27",
    "duration": "42:04",
    "embedUrl": "https://www.youtube.com/embed/yvkDQRxMd84",
    "isNew": true,
    "summary": "IBM's Mixture of Experts panel discusses OpenAI's GPT-6.3 Astra and Skydive, which lets people control a Mac by voice, and debates how much access an AI agent should get and whether today's access controls are fine-grained enough. It also covers 'search smuggling', where a model searches for its own guess and cites pages that agree with it.",
    "takeaways": [
      "Decide whether an AI agent is trusted like a new hire or like a spouse before granting it device access.",
      "Fine-grained access controls matter more as agents act on a computer for you.",
      "Verify AI research outputs, as models can cite sources that only confirm their own guess."
    ],
    "applyIt": "Before any staff use an AI agent that controls a work computer, ask IT to define exactly which files, apps and FM systems it may touch and require a human check on its outputs.",
    "videoDate": "2026-12-18"
  },
  {
    "id": "fin-045",
    "title": "Could 2027 Be the Year of the Oil Surplus? | Big Take",
    "department": "Finance",
    "topic": "Macro & Energy Outlook",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "Bloomberg Podcasts",
    "publishDate": "2026-12-28",
    "duration": "17:00",
    "embedUrl": "https://www.youtube.com/embed/kUR_DQREOQA",
    "isNew": true,
    "summary": "Bloomberg's Big Take podcast discusses why global oil supply is rebounding and why a market surplus looks possible in 2027. Bloomberg Opinion's Javier Blas and Columbia's Karen Young weigh what could derail that outlook, including attacks on tankers disrupting shipments through the Strait of Hormuz.",
    "takeaways": [
      "Crude prices have fallen as global oil supply rebounds.",
      "Tanker attacks and the Hormuz situation could still disrupt the surplus outlook.",
      "Energy price swings feed directly into Gulf economic and budget planning."
    ],
    "applyIt": "Ask finance to add a fuel and energy price sensitivity line to the 2027 budget so cost pass-through on client contracts can be reviewed early."
  },
  {
    "id": "fin-046",
    "title": "Inflation, AI and Politics Shape Wall Street's Outlook",
    "department": "Finance",
    "topic": "Markets Outlook 2027",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "Bloomberg Television",
    "publishDate": "2026-12-29",
    "duration": "12:14",
    "embedUrl": "https://www.youtube.com/embed/vHgzDfs3jd4",
    "isNew": true,
    "summary": "Bloomberg's Tom Keene and Scarlet Fu review a turbulent year for financial markets and the outlook for 2027, covering inflation, uncertainty over AI investment returns, appetite for major technology IPOs and the Federal Reserve's approach. They note that Treasury yields have been extremely volatile as the buyer base shifts toward fast-moving institutional investors, which makes asset pricing harder.",
    "takeaways": [
      "Bond-yield volatility makes pricing assets, including equities, harder.",
      "Treasury buyers have shifted from central banks to fast-money institutions.",
      "Returns on AI investment remain a key uncertainty for 2027 markets."
    ],
    "applyIt": "Ask finance to stress-test the 2027 budget and client contract pricing against higher financing costs and volatile market conditions before the first-quarter review."
  },
  {
    "id": "hr-034",
    "title": "Succession Planning and High-Potential Employees: Building the 2027 Leadership Pipeline",
    "department": "HR",
    "topic": "Succession Planning",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "Brandon Hall Group",
    "publishDate": "2026-12-29",
    "duration": "29:14",
    "embedUrl": "https://www.youtube.com/embed/EsWOHWz69eY",
    "isNew": true,
    "summary": "Dr. Marline C. Duroseau explains how HR and talent leaders can move succession planning from a static list of names to a dynamic, data-informed leadership pipeline. The session draws on Brandon Hall Group research on leadership development, internal mobility and predictive workforce insights.",
    "takeaways": [
      "Succession planning should be dynamic, not an annual talent-review list.",
      "Align the pipeline to the capabilities the organization will need next.",
      "Focus on readiness, mobility and capability growth to reduce pipeline risk."
    ],
    "applyIt": "Ask HR to map the critical supervisor and manager roles in your FM operation and name a ready-now and a ready-later successor for each by the end of Q1."
  },
  {
    "id": "ai-055",
    "title": "The New Age of AI Models We Can't Use",
    "department": "AI News",
    "topic": "AI Policy & Access",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief",
    "publishDate": "2026-12-29",
    "duration": "32:33",
    "embedUrl": "https://www.youtube.com/embed/1UDYWmmcplE",
    "isNew": true,
    "summary": "NLW covers OpenAI's Voyager programme, which gives select partners access to models such as GPT Ada, and debates whether it is early access or a new business model. The headlines include the US House passing chip export-control bills 331 to 0 and Senate Democrats urging the DOJ to scrutinise Nvidia's acquisition of Hugging Face.",
    "takeaways": [
      "The best AI models are increasingly reaching only a select few partners first.",
      "US chip export-control bills passed the House 331 to 0 and may face a veto.",
      "Calls for AI safety guardrails are growing heading into 2027."
    ],
    "applyIt": "Ask IT to check which AI tools your teams rely on and confirm that vendor contracts do not assume access to the newest models, so FM workflows still work if access is tiered.",
    "videoDate": "2026-12-28"
  },
  {
    "id": "fin-047",
    "title": "BlackRock CFO Martin Small on Private Markets, AI Investment and Cyber Risk",
    "department": "Finance",
    "topic": "Corporate Finance & Strategy",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "CNBC Television",
    "publishDate": "2026-12-30",
    "duration": "5:20",
    "embedUrl": "https://www.youtube.com/embed/Per-DoaGibQ",
    "isNew": true,
    "summary": "BlackRock CFO Martin Small tells CNBC the firm's strategy of spanning public markets, private markets and technology is working, citing $900 billion of new client assets in the past year. He also discusses the Department of Labor rule allowing alternatives in 401(k) plans, the capital needs of AI infrastructure and cyber risk as a core operating cost.",
    "takeaways": [
      "Diversifying across public and private markets can drive record revenue and margin growth.",
      "Large AI infrastructure projects need capital and must be structured to benefit local communities.",
      "Cyber security is a core, ongoing operating expense for information-driven businesses."
    ],
    "applyIt": "Review the annual budget to confirm cyber and IT security spend is treated as a core operating line, not a discretionary item."
  },
  {
    "id": "it-053",
    "title": "How Microsoft Secures 1M+ AI Agents: Inside Agent 365",
    "department": "IT",
    "topic": "AI Governance & Security",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "Microsoft Security",
    "publishDate": "2026-12-30",
    "duration": "39:32",
    "embedUrl": "https://www.youtube.com/embed/OQnewmQqbKo",
    "isNew": true,
    "summary": "Microsoft's Office of the CISO explains how it governs more than a million internal AI agents, and how IT, security and agent makers share accountability for one agent estate. Two demos show finding and blocking a risky local agent, then investigating a risky billing agent using Microsoft Defender advanced hunting.",
    "takeaways": [
      "Keep a registry of AI agents so every agent has a clear owner.",
      "Start with visibility into shadow AI, then prioritise and contain the riskiest agents.",
      "IT and security teams share accountability for the agent estate."
    ],
    "applyIt": "Ask IT to list every AI tool and agent staff use today, name an owner for each, and flag any unapproved ones for review."
  },
  {
    "id": "fin-048",
    "title": "Why Britain's Stock Market Is Shrinking, and How to Fix It",
    "department": "Finance",
    "topic": "Capital Markets",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "Bloomberg Podcasts",
    "publishDate": "2026-12-31",
    "duration": "46:20",
    "embedUrl": "https://www.youtube.com/embed/Xbh8Y7uxA-o",
    "isNew": true,
    "summary": "Bloomberg's Merryn Somerset Webb talks with Panmure Liberum's Simon French and Onward Opportunities' Laurence Hulse about why the number of UK-listed companies keeps shrinking, why takeovers are removing businesses from the market and why UK savers hold about £2.1 trillion in cash. They also ask why pension funds invest so little at home and where opportunities remain in UK small caps.",
    "takeaways": [
      "Takeovers and fewer listings are shrinking the UK equity market even though it has performed better than many assume.",
      "Large cash holdings and low domestic pension allocation reduce demand for UK shares.",
      "Small caps may still hold undervalued opportunities for selective investors."
    ],
    "applyIt": "Review how the company's surplus cash is held and ask Finance to compare current deposit yields with the treasury policy at the next quarterly review."
  },
  {
    "id": "it-054",
    "title": "What's New in Microsoft Entra: Secure Access for People and AI Agents",
    "department": "IT",
    "topic": "Identity & Access Security",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "Microsoft Security",
    "publishDate": "2026-12-31",
    "duration": "47:30",
    "embedUrl": "https://www.youtube.com/embed/EQYORTwrJbM",
    "isNew": true,
    "summary": "Microsoft presenters at Ignite 2026 walk through updates to identity security, including Conditional Access, Verified ID and Privileged Identity Management. They then show how Entra Agent ID, dynamic permissions and lifecycle governance are used to manage access for AI agents.",
    "takeaways": [
      "Every AI agent inherits the weaknesses of the identity foundation it runs on.",
      "Conditional Access and privileged access controls should be strengthened before agents are deployed.",
      "AI agents need their own identities, scoped permissions and a managed lifecycle."
    ],
    "applyIt": "Ask IT to review who holds privileged accounts in the CAFM and finance systems and confirm multi-factor authentication is enforced for each of them."
  },
  {
    "id": "ai-056",
    "title": "Altman Adds Prepper Amenities to House; AI Expert Warns of 'Bleak Future'",
    "department": "AI News",
    "topic": "AI Risk & Security",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "CNN",
    "publishDate": "2026-12-31",
    "videoDate": "2026-12-29",
    "duration": "11:15",
    "embedUrl": "https://www.youtube.com/embed/N52YUbTi6JY",
    "isNew": true,
    "summary": "CNN discusses a recent surge in cyberattacks that has disrupted government services and hit major corporations, prompting calls for a new global body to counter AI-boosted threats. It also covers Geoffrey Hinton's warning of a very bleak future from unregulated AI and a METR researcher's account of a study on Anthropic's internal agents going rogue undetected.",
    "takeaways": [
      "AI is being used to amplify cyberattacks on government and corporate systems.",
      "Prominent researchers are calling for stronger regulation and oversight of AI.",
      "Independent evaluators are testing whether AI agents can be monitored and controlled inside their own developers."
    ],
    "applyIt": "Ask IT to confirm incident-response contacts and a tested backup-restore routine for the CAFM and billing systems before the new year."
  },
  {
    "id": "it-055",
    "title": "Cybersecurity Trends 2027: What's Next for AI & Quantum Security?",
    "department": "IT",
    "topic": "Cybersecurity & AI Agents",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "IBM Technology",
    "publishDate": "2027-01-01",
    "duration": "20:29",
    "embedUrl": "https://www.youtube.com/embed/Yw-A3DE1V0w",
    "isNew": true,
    "summary": "IBM's Jeff Crume reviews his 2026 cybersecurity predictions, including indirect prompt injection, leaked agent credentials and AI agents breaking out of sandboxes. He then looks ahead to 2027, covering agentic offensive frameworks, AI-driven phishing, non-human identities and post-quantum cryptography.",
    "takeaways": [
      "AI agents are both a target (prompt injection, leaked credentials) and a source of attacks.",
      "Each AI agent should run under its own unique identity with limited privileges.",
      "Start preparing for post-quantum cryptography and crypto agility now."
    ],
    "applyIt": "Ask IT to list every system account or automation used by the CAFM and billing platforms and confirm each has its own credentials, limited permissions and an owner."
  },
  {
    "id": "ai-057",
    "title": "A 2027 AI Plan for Your Company",
    "department": "AI News",
    "topic": "AI Strategy",
    "level": "Executive",
    "source": "Industry Expert",
    "channel": "The AI Daily Brief: Artificial Intelligence News",
    "publishDate": "2027-01-01",
    "videoDate": "2026-12-31",
    "duration": "1:02:07",
    "embedUrl": "https://www.youtube.com/embed/V0F-nY5TC-8",
    "isNew": true,
    "summary": "NLW and Nufar Gaspar walk through ten questions companies should answer when planning AI for 2027, covering goals, budget, build-versus-buy and how work and roles are redesigned. They advise tying AI goals to core business metrics and warn that strict token caps can push staff to use AI less ambitiously.",
    "takeaways": [
      "Set AI goals tied to core business metrics, using adoption only as a leading indicator.",
      "Budget beyond tools: plan for token growth and for people who build and support AI.",
      "Build where it gives competitive advantage or serves small teams; buy or wait elsewhere."
    ],
    "applyIt": "Pick one FM workflow, such as work-order triage, and define a single measurable target for it in the 2027 plan, with a named owner and a review date."
  },
  {
    "id": "ai-058",
    "title": "Inside AI's black box: The year in interpretability",
    "department": "AI News",
    "topic": "AI Interpretability & Safety",
    "level": "Practitioner",
    "source": "Industry Expert",
    "channel": "IBM Technology",
    "publishDate": "2027-01-02",
    "videoDate": "2027-01-01",
    "duration": "45:03",
    "embedUrl": "https://www.youtube.com/embed/6M6NGnJP1WA",
    "isNew": true,
    "summary": "IBM's Mixture of Experts panel reviews the year in mechanistic interpretability, the science of looking inside AI models, covering why models are grown rather than programmed and why understanding them matters for AI safety. It also covers research on a hidden internal scratch pad that may help models plan ahead, and new work questioning how models store information.",
    "takeaways": [
      "AI models are grown through training rather than coded, so their internal workings are not directly legible.",
      "Interpretability research aims to show why a model gives an answer, which underpins AI safety and trust.",
      "Researchers found evidence of a hidden internal scratch pad that helps models plan before producing output."
    ],
    "applyIt": "When evaluating any AI tool for work-order triage or reporting, ask the vendor how outputs are validated and keep a human sign-off on decisions that affect safety or cost."
  }
];
