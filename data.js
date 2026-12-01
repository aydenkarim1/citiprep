// Content for the prep page. Edit the text freely, but keep the ids:
// your marks, notes and answers in the browser are keyed by them.
// [Square brackets] mark facts only you know. The page highlights them.
window.PREP = {
  updated: "1 Dec 2026",
  cvSource: "Compared against the CV Citi has (AydenKarimCVSales).",

  // The whole CV, shown thin beside the cards. Spans with k light up when you're on that card.
  cvDoc: [
    { type: "name", spans: [{ t: "Ayden Karim" }] },
    { type: "h", spans: [{ t: "Education" }] },
    { type: "role", spans: [{ t: "Imperial College London", b: true }, { t: " | AI soc lead, IC PE society member, IC Consulting Associate (Qualitas Funds Case)", k: ["ic1"] }] },
    { type: "p", spans: [{ t: "MEng in Design Engineering (2024-2028) | Predicted First Class Honours", k: ["ed1"] }] },
    { type: "p", spans: [{ t: "Highgate School", b: true }, { t: " | A levels: Maths, Physics and Design Engineering (A,A,A) | GCSE: (10 grade 9s, top 5% in cohort)" }] },
    { type: "h", spans: [{ t: "Relevant experience" }] },
    { type: "role", spans: [{ t: "Kyma Capital", b: true }, { t: " | Incoming Analyst, Distressed Debt Hedgefund · Starting October 2026", k: ["td1"] }] },
    { type: "li", spans: [{ t: "Converted a one week trial at a distressed debt hedge fund into a full time offer, building a tool that ingests live deal data and maps issuer capital structures to identify where value breaks across the debt stack.", k: ["ky1"] }] },
    { type: "role", spans: [{ t: "Rianta Capital", b: true }, { t: " | Data Analyst, Family Office Venture Capital · July 2026 - October 2026", k: ["td1"] }] },
    { type: "li", spans: [{ t: "Evaluated a £10m Series A investment in Lucky Saint, building a six-channel operating model through FY28E and assessing the company's growth, margin and funding assumptions.", k: ["ls1"] }] },
    { type: "li", spans: [{ t: "Presented analysis showing that downside assumptions delayed breakeven by a year and increased peak funding requirements by £3m, supporting discussions around valuation, investment structure and further diligence.", k: ["ls2"] }] },
    { type: "li", spans: [{ t: "Worked directly with the investment team to understand how information was consumed and built internal tools that reduced portfolio modelling time by 3x.", k: ["ra3"] }] },
    { type: "li", spans: [{ t: "Developed a portfolio-news product through weekly feedback with investors, improving measured digest accuracy from 50% to 92% against five weeks of partner digests.", k: ["ra4"] }] },
    { type: "role", spans: [{ t: "Vega Investments", b: true }, { t: " (Apollo Backed) | Product & Growth Intern, Private Equity fintech · April 2026 - July 2026", k: ["td1"] }] },
    { type: "li", spans: [{ t: "Worked across product and growth at a 30-person private-markets fintech serving GPs and their investors, gaining exposure to the fundraising and LP experience around large institutional funds.", k: ["vg0"] }] },
    { type: "li", spans: [{ t: "Designed the UI and system architecture for the investor portal's login/onboarding task manager, enabling GPs to configure terms & conditions, NPS surveys, and announcements per investor segment. Live on Apollo & Motive Cptl.", k: ["vg2"] }] },
    { type: "li", spans: [{ t: "Secured Vega as title sponsor for Imperial's AI Agent hackathon, overseeing all logistics and people operations.", k: ["hk1"] }] },
    { type: "li", spans: [{ t: "Received return offer for a 6 month placement in Vega's upcoming New York office.", k: ["ny1"] }] },
    { type: "role", spans: [{ t: "Imperial Consulting Group", b: true }, { t: " | Associate Consultant, Case: Qualitas Funds · April 2026", k: ["icg", "td1"] }] },
    { type: "li", spans: [{ t: "Led a five-person team delivering competitive benchmarking for Qualitas Funds, a real estate private equity firm with $1bn+ AUM, analysing capital raised and deployed across competitor funds.", k: ["icg"] }] },
    { type: "li", spans: [{ t: "Managed a distributed team and consolidated separate workstreams into a presentation delivered within one month.", k: ["icg"] }] },
    { type: "role", spans: [{ t: "PIMCO", b: true }, { t: " | Pimco Prep Programme · April 2026" }] },
    { type: "li", spans: [{ t: "Completed PIMCO's prep programme covering the fixed income investment process, including the quantamental approach combining systematic models with fundamental credit analysis", k: ["pm1"] }] },
    { type: "h", spans: [{ t: "Additional experience and leadership" }] },
    { type: "li", spans: [{ t: "Tata Consultancy Services: Spring Intern, March 2026 | Prepared presentation about the role of GenAI at TCS", k: ["ev1"] }] },
    { type: "li", spans: [{ t: "Events: AI in private equity summit 2026, McKinsey Unpacked, JP Morgan x Market Minds Competition (invite only)", k: ["ev1"] }] },
    { type: "li", spans: [{ t: "Leadership: Headboy at Highgate School (2024), Arkwright Engineering Scholar (2024), Founder of Workbench Tutor", k: ["ld1"] }] }
  ],

  // r: "high" = risky as written, "check" = know the facts, "ok" = fine.
  cv: [
    { id: "ls1", sec: "Rianta: Lucky Saint, the model", r: "high",
      t: "Evaluated a £10m Series A investment in Lucky Saint, building a six-channel operating model through FY28E and assessing the company's growth, margin and funding assumptions.",
      why: "Mark's standout line, so expect the most follow ups here. 'Evaluated a £10m Series A investment' reads as if Rianta was deciding whether to invest. You told Mark the investment was already made and you mostly ran the Excel your manager set up. The Series A (over £10m) closed in January 2023, led by Beringea and JamJar.",
      say: "Rianta had already invested in Lucky Saint. I built out the operating model to 2028 across six channels and stress tested the growth, margin and funding assumptions.",
      probes: [
        { q: "Walk me through the model.", a: "It follows how the business makes money. Revenue built channel by channel, six of them, each as volume times price. Then cost of goods to get gross margin. Then overheads, marketing the biggest, down to EBITDA. Then cash: working capital, because supermarkets pay weeks after delivery and you hold stock, plus spending on things like draught equipment. That shows cash year by year, and the lowest point is how much money the business needs. We took management's plan and extended it to FY28." },
        { q: "What were the six channels?", a: "[The six.] If you can't remember all of them, name the main ones and say so: draught in pubs, supermarkets, online." },
        { q: "What's an operating model?", a: "A forecast of how the business runs: revenue by channel, costs, profit and cash, year by year. You change the assumptions and see what happens to profit, cash and how much funding it needs." },
        { q: "What were the growth, margin and funding assumptions?", a: "Growth: how fast each channel grows. Margin: gross margin rising as the business scales [management's figures, only if you know them]. Funding: how much cash it burns before breaking even, and whether the money raised covers that." },
        { q: "What does FY28E mean?", a: "Financial year 2028, estimated. Lucky Saint's year ends in June, so FY28 runs July 2027 to June 2028." },
        { q: "Did Rianta invest in the Series A?", a: "The Series A, over £10m in January 2023, was led by Beringea and JamJar. [Rianta's part, only if you know it.] My work came after the investment was made." },
        { q: "Which part was yours, and which was your manager's?", a: "[I built ... My manager set ...] The calls, like the downside case and what to do about it, were the team's, so I say 'we' for those." }
      ],
      fill: ["The six channels", "Your part vs your manager's", "Rianta's part in the round, if you know"] },

    { id: "ls2", sec: "Rianta: Lucky Saint, the finding", r: "high",
      t: "Presented analysis showing that downside assumptions delayed breakeven by a year and increased peak funding requirements by £3m, supporting discussions around valuation, investment structure and further diligence.",
      why: "Every part of this is a follow up: who you presented to, what the downside assumed, how the £3m falls out, and what the discussions led to.",
      say: "In our downside case, breakeven came a year later and the business needed about £3m more at its low point. That fed the team's discussion on price, structure and what to check next.",
      probes: [
        { q: "Who did you present it to?", a: "[Who: your manager, the venture team, the partners?]" },
        { q: "What did the downside assume?", a: "[Your assumptions. If true: growth about 25% below management's plan, and the margin gains arriving two years later.]" },
        { q: "How did you get to the extra £3m?", a: "From the cash forecast. Slower growth and later margin gains mean bigger losses for longer before breakeven, so the cash line dips deeper. The gap between the lowest points in the two cases was about £3m." },
        { q: "What's peak funding requirement?", a: "The most money the business needs before it turns cash positive: the lowest point of its cash line. A round has to cover it plus a buffer, or the company runs out of money before it breaks even." },
        { q: "What does breakeven mean in your model?", a: "[EBITDA breakeven, the first year EBITDA turns positive: confirm.] Cash breakeven usually comes later, because a growing business keeps putting money into stock, unpaid invoices and equipment." },
        { q: "What came out of the discussions on valuation and structure?", a: "[What the team concluded.] The usual options are paying less per share, or a structure that protects the downside, like preference shares that get paid back first." },
        { q: "What further diligence?", a: "[What you'd check.] The obvious two: how fast pubs put it on tap, and whether the margin plan holds." },
        { q: "How is Lucky Saint doing now against your model?", a: "The latest public accounts run to June 2025: £21.7m of revenue over 18 months, still loss making, cumulative losses past £20m. So it hadn't broken even by FY25. The next accounts, to June 2026, are due by the end of March. If I had the monthly numbers, I'd check draught taps and gross margin against plan first." },
        { q: "How would a bank help a business like Lucky Saint?", a: "It's a small version of your clients' problem. It brews in Bavaria and sells in the UK, so it likely pays its brewer in euros, sells in pounds on payment terms, and has cash tied up in stock and unpaid invoices. A bank could fix the exchange rate with forwards, pay the brewer early through supplier finance, or advance cash against supermarket invoices. Too small for Citi Services, but the same problem at a multinational's scale." }
      ],
      fill: ["Who you presented to", "The downside assumptions", "What the team decided"] },

    { id: "ra3", sec: "Rianta: internal tools, 3x", r: "high",
      t: "Worked directly with the investment team to understand how information was consumed and built internal tools that reduced portfolio modelling time by 3x.",
      why: "Know exactly what the tools did and how you measured 3x. Your Day One brief says you joined a small AI team under Kiara, so say 'I built' only for what you built.",
      say: "I sat with the investment team to see how they used information, and built [the tools] that cut the time to model a portfolio company by about three times.",
      probes: [
        { q: "What tools did you build?", a: "[What they did, and who used them.]" },
        { q: "How did you measure 3x?", a: "[Before and after: a model took X before, Y after.]" },
        { q: "What did you learn about how the team consumed information?", a: "[One real example.]" }
      ],
      fill: ["The tools", "How you measured 3x"] },

    { id: "ra4", sec: "Rianta: portfolio news product", r: "high",
      t: "Developed a portfolio-news product through weekly feedback with investors, improving measured digest accuracy from 50% to 92% against five weeks of partner digests.",
      why: "Your Day One brief lists a portfolio news tool as live before you joined, so 'developed' should mean you improved it. Know what 'digest accuracy' means and how the five weeks of partner digests were used.",
      say: "I improved the firm's portfolio news digest using weekly feedback from the investors, taking measured accuracy from 50% to 92% over five weeks.",
      probes: [
        { q: "What does digest accuracy mean?", a: "[Your definition, for example the share of articles in the digest that were really about our companies and worth reading.]" },
        { q: "How did you measure it against the partner digests?", a: "[How the five weeks of partner digests were used as the benchmark.]" },
        { q: "What changed to get from 50% to 92%?", a: "[What you changed. If true: checks on company names, because company names clash with everyday words.]" },
        { q: "Was it your product?", a: "[True answer.] Safe version: the tool existed when I joined; I rebuilt how it picked articles, working from the investors' weekly feedback." }
      ],
      fill: ["What accuracy means", "How you measured it", "What you changed"] },

    { id: "td1", sec: "Titles and dates", r: "high",
      t: "Kyma: Incoming Analyst, starting October 2026. Rianta: Data Analyst, July 2026 to October 2026. Vega: Product & Growth Intern, April 2026 to July 2026. Imperial Consulting Group: April 2026.",
      why: "Banks check dates and titles with past employers before an offer. Your Vega offer email says Product Operations Intern, starting 13 May 2026. Kiara's email has your Rianta start as Monday 17 August 2026. Vega and the Qualitas case both say April 2026.",
      say: "If he asks, give the true dates and title calmly. Don't volunteer the differences.",
      probes: [
        { q: "What was your title at Vega?", a: "Product operations intern." },
        { q: "When were you at Vega and Rianta?", a: "Vega from May to [end], Rianta from mid August to [end], and Kyma since [start]." },
        { q: "How did you fit all this around your degree?", a: "[True answer: summers, which days in term, rough hours.]" }
      ],
      fill: ["Vega end date", "Rianta end date", "Kyma start date"] },

    { id: "ny1", sec: "Vega: New York offer", r: "high",
      t: "Received return offer for a 6 month placement in Vega's upcoming New York office.",
      why: "Mark picked it out as impressive, so Karim might too. No written offer found. Only keep it if it's real.",
      say: "Leave it unless he asks. If he does, answer straight.",
      probes: [
        { q: "Why didn't you take it?", a: "[True answer.]" },
        { q: "Why a bank instead?", a: "Same as why a bank after small firms: I want scale, cross border work and global clients." }
      ],
      fill: ["Is there a written offer?"] },

    { id: "icg", sec: "Imperial Consulting Group: Qualitas", r: "check",
      t: "Led a five-person team delivering competitive benchmarking for Qualitas Funds, a real estate private equity firm with $1bn+ AUM, analysing capital raised and deployed across competitor funds. Managed a distributed team and consolidated separate workstreams into a presentation delivered within one month.",
      why: "Your best team and leadership story, and it's on the CV. Know what you found, how you split the work, and one moment that was hard.",
      say: "I led five students benchmarking Qualitas Funds against its competitors: how much each had raised and how much it had actually invested. We delivered it as one presentation within a month.",
      probes: [
        { q: "What did you find?", a: "[The main finding, in one line.]" },
        { q: "What's capital raised versus deployed?", a: "Raised is the money investors have committed to a fund. Deployed is how much of it has actually been invested. A big gap can mean the manager is struggling to find deals, or being disciplined." },
        { q: "How did you lead the team?", a: "[How you split the work, kept it together, and handled one problem.]" },
        { q: "What was hard about a distributed team?", a: "[One real moment, and what you did.]" },
        { q: "Who did you present to?", a: "[Who at Qualitas.]" }
      ],
      fill: ["The main finding", "How you split the work", "One hard moment"] },

    { id: "vg0", sec: "Vega: what you did", r: "check",
      t: "Worked across product and growth at a 30-person private-markets fintech serving GPs and their investors, gaining exposure to the fundraising and LP experience around large institutional funds.",
      why: "Safe as written. Your AI agent work isn't on this CV, so if you bring it up, keep it modest and exact.",
      say: "Vega is a 30 person startup backed by Apollo that builds tools for private equity firms and their investors. I worked across product and growth.",
      probes: [
        { q: "What does Vega do?", a: "Software for private equity firms and their investors: onboarding investors into funds, reporting, data rooms and an investor portal." },
        { q: "What's a GP and an LP?", a: "The GP is the firm that runs the fund and invests the money. LPs are the investors: pension funds, insurers, wealthy families. They commit money and the GP calls it as deals happen." },
        { q: "Your CV doesn't mention AI at Vega. Did you work on any?", a: "Yes, on an agent that turns a fund's 56 page subscription document into a digital questionnaire, with a person checking it. [Your part, and the before and after times.]" },
        { q: "What did you do day to day?", a: "[Two or three things.]" }
      ],
      fill: ["Your part in the agent", "Day to day"] },

    { id: "vg2", sec: "Vega: the investor portal", r: "check",
      t: "Designed the UI and system architecture for the investor portal's login/onboarding task manager, enabling GPs to configure terms & conditions, NPS surveys, and announcements per investor segment. Live on Apollo & Motive Cptl.",
      why: "You told Mark this one is yours, and he said lead with it: cross border rules and client experience. Your 25 June notes also mention testing it.",
      say: "I designed the portal's login task manager: every investor sees the right terms for their jurisdiction, and sees them again depending on when they last logged in.",
      probes: [
        { q: "What did you design yourself?", a: "[Two or three decisions you made, and why.]" },
        { q: "How did you decide which terms each investor sees?", a: "[Rules by jurisdiction and investor type, plus showing them again when terms change or after time away: confirm.]" },
        { q: "How did you get feedback, and how did you test it?", a: "[User testing on the configurator, per your 25 June notes, and how feedback came back from Apollo's team.]" },
        { q: "Why does that matter for Services?", a: "Citi does the same at scale: serving clients in 90+ countries means every client has to see the right terms, documents and checks for where they are." }
      ],
      fill: ["Your design decisions", "How feedback reached you"] },

    { id: "ky1", sec: "Kyma", r: "check",
      t: "Converted a one week trial at a distressed debt hedge fund into a full time offer, building a tool that ingests live deal data and maps issuer capital structures to identify where value breaks across the debt stack.",
      why: "Mark: keep Kyma to one line so Karim doesn't think you're really a hedge fund person. Know your real arrangement alongside the degree.",
      say: "I'm their AI hire. I build a tool that shows who gets paid back first if a company goes bust, and where the money runs out.",
      probes: [
        { q: "What's a capital structure?", a: "All the ways a company is funded, in the order they get paid back: secured loans at the top, then bonds, then shareholders at the bottom." },
        { q: "What does 'where value breaks' mean?", a: "If a company is worth less than its debts, the money runs out partway down the stack. The layer where it runs out is the fulcrum: those lenders usually end up owning the company in a restructuring. The tool shows where that line falls." },
        { q: "Why leave a hedge fund for Services?", a: "At Kyma I build tools for a handful of investors. In Services the same skills touch the daily operations of thousands of companies, and that's the scale I want to learn." }
      ],
      fill: ["What the tool saves the team", "Your arrangement and hours"] },

    { id: "pm1", sec: "PIMCO", r: "check",
      t: "Completed PIMCO's prep programme covering the fixed income investment process, including the quantamental approach combining systematic models with fundamental credit analysis.",
      why: "A short spring programme. Know one thing you learned.",
      say: "A spring programme on how PIMCO invests in bonds.",
      probes: [
        { q: "What did you learn at PIMCO?", a: "How they combine models with traditional credit analysis: the models screen, people make the call. It's the same idea as AI in a bank: the machine does the first pass, a person decides." }
      ],
      fill: [] },

    { id: "ev1", sec: "TCS and events", r: "check",
      t: "Tata Consultancy Services: Spring Intern, March 2026; prepared presentation about the role of GenAI at TCS. Events: AI in private equity summit 2026, McKinsey Unpacked, JP Morgan x Market Minds Competition (invite only).",
      why: "Know one line on each, or leave them alone.",
      say: "Short programmes. One line each if asked.",
      probes: [
        { q: "What did you say about GenAI at TCS?", a: "[Your main point.]" },
        { q: "What was the JP Morgan Market Minds competition?", a: "[One line.]" }
      ],
      fill: ["Your TCS point", "Market Minds in one line"] },

    { id: "ic1", sec: "Imperial extras", r: "check",
      t: "AI soc lead, IC PE society member, IC Consulting Associate (Qualitas Funds Case).",
      why: "Know one thing you did in each, or don't bring them up.",
      say: "AI society lead, PE society member, and the Qualitas case with the consulting group.",
      probes: [
        { q: "What did you lead at AI Soc?", a: "[One thing.]" }
      ],
      fill: ["One thing at AI Soc"] },

    { id: "ed1", sec: "Education", r: "ok",
      t: "MEng in Design Engineering (2024-2028) | Predicted First Class Honours",
      why: "Correct as written.",
      say: "MEng Design Engineering at Imperial's Dyson School, graduating in 2028, predicted a first.",
      probes: [
        { q: "When do you graduate?", a: "Summer 2028. It's a four year MEng." },
        { q: "Why design engineering?", a: "It's engineering built around people: you work out what someone actually needs before you build anything. That's turned out to be the useful part in finance too." },
        { q: "How's the degree going alongside work?", a: "On track for a first. [How you manage it.]" }
      ],
      fill: [] },

    { id: "hk1", sec: "Vega: hackathon", r: "ok",
      t: "Secured Vega as title sponsor for Imperial's AI Agent hackathon, overseeing all logistics and people operations.",
      why: "Good initiative and persuasion story.",
      say: "I got Vega to sponsor Imperial's AI agent hackathon and ran the logistics.",
      probes: [
        { q: "How did you get Vega to sponsor it?", a: "[Who you pitched, and what Vega got out of it.]" },
        { q: "How many people came?", a: "[Number.]" }
      ],
      fill: ["The pitch and the numbers"] },

    { id: "ld1", sec: "Leadership", r: "ok",
      t: "Headboy at Highgate School (2024), Arkwright Engineering Scholar (2024), Founder of Workbench Tutor.",
      why: "Good leadership material. Have one story ready.",
      say: "Head boy at Highgate, Arkwright scholar, and I run a small tutoring business.",
      probes: [
        { q: "What did you do as head boy?", a: "[One thing you led, and what changed.]" },
        { q: "What's an Arkwright scholarship?", a: "A national engineering scholarship for sixth formers, sponsored by industry." },
        { q: "Tell me about Workbench.", a: "A tutoring business: I tutor maths and further maths. [Size, and revenue or profit.]" }
      ],
      fill: ["Head boy story"] }
  ],

  groups: [
    { id: "core", name: "Most important" },
    { id: "why", name: "Why Citi, why Services" },
    { id: "more", name: "The rest" },
    { id: "extra", name: "Claude's three extras" }
  ],

  // Each question: what he's testing, research to tailor it with, your evidence, what to avoid.
  qs: [
    { id: "q1", g: "core", lab: "Walk me through your CV", t: 120,
      q: "Walk me through your CV.",
      tests: "A clear, true story in two minutes, and why it leads here. Karim picks what interests him from the CV and goes from there (last year's intern).",
      tailor: [
        "Mark: lead with the Vega portal (every investor sees the right terms for their jurisdiction: cross border rules and client experience) and Lucky Saint as the finance story. Kyma gets one line.",
        "Ryan: make the link to Services personal, through work that touched it. Vega's investor onboarding is the closest thing to Services you've done.",
        "End on why scale: apart from the PIMCO programme, everywhere you've worked has been small (Vega was 30 people). Now you want cross border work, global clients and a bank's controls.",
        "Say less than the CV. The Vega agent isn't on your CV: if you mention it, say 'worked on' and only numbers you can back up."
      ],
      ev: ["Imperial, MEng Design Engineering, 2028", "Vega: 30 person fintech backed by Apollo; the portal terms logic", "Rianta: Lucky Saint (downside: breakeven a year later, £3m more); news digest 50% to 92%; tools that cut modelling time 3x", "Imperial Consulting Group: led five people benchmarking Qualitas", "Kyma: AI hire, capital structure tool"],
      avoid: ["Leading with Kyma: it reads as hedge fund", "Numbers you can't explain yet (3x, 50% to 92%)", "Going over two minutes"] },

    { id: "q2", g: "core", lab: "What do you know about our team?", t: 45,
      q: "What do you know about what our team does?",
      tests: "Company specific research, shown as understanding rather than a list. Skill: commercial curiosity. End with a question back.",
      tailor: [
        "Karim: Head of UK inbound trade sales, in Trade and Working Capital Sales within TTS. At Citi since 2021, about 17 years in trade at JPMorgan before that.",
        "Inbound, as you understand it: foreign companies' UK and European subsidiaries. The parent's relationship often sits elsewhere in Citi's network, which is OneCiti in practice. Say 'as I understand it'.",
        "Products: letters of credit, supply chain finance, receivables finance, working capital solutions. Nirvana for supplier onboarding; Citi Digital Bill under the Electronic Trade Documents Act.",
        "His team's themes: UK client sessions on AI and digitisation in trade, tariffs, UK trade corridors."
      ],
      ev: ["Your study notes on working capital, letters of credit and supply chain finance"],
      avoid: ["Quoting his LinkedIn posts back to him", "Stating 'inbound' as fact instead of asking"] },

    { id: "q3", g: "core", lab: "Using data to find an opportunity", t: 90,
      q: "Tell me about a time you used data or analysis to make a decision or find an opportunity.",
      tests: "The JD's 'analyse client data to identify opportunities'. Mark: show the decision points, what you chose, why, and what you'd change.",
      tailor: [
        "Lucky Saint fits best, and it's on your CV: the downside case moved breakeven a year and added £3m to peak funding, which fed the discussion on price, structure and diligence.",
        "Or the news digest: weekly feedback from investors, accuracy measured against five weeks of partner digests, 50% to 92%.",
        "Link it to the job: the same skill as spotting which clients would benefit from supply chain finance.",
        "Keep 'we' for the team's calls."
      ],
      ev: ["Lucky Saint model", "Rianta news digest, 50% to 92%"],
      avoid: ["Claiming the team's conclusion as yours alone"] },

    { id: "q4", g: "core", lab: "Presenting to someone senior", t: 75,
      q: "Tell me about a time you presented something complex to someone senior.",
      tests: "The JD's 'reports and presentations for senior leadership'. Mark: audience first, executive summary, then the detail they need.",
      tailor: [
        "Your CV says you presented the Lucky Saint analysis. In 20 seconds: good brand in a growing category, but on the downside case breakeven comes a year later and it needs £3m more, so think about price, structure and what to check first.",
        "Or the Qualitas case: you pulled separate workstreams into one presentation within a month.",
        "PowerPoint: say you're comfortable with it, and you change the format only when the audience wants something different."
      ],
      ev: ["Lucky Saint presentation", "Qualitas presentation", "TCS presentation on GenAI"],
      avoid: ["Saying you dislike PowerPoint"] },

    { id: "q5", g: "core", lab: "Your Excel", t: 45,
      q: "How good is your Excel?",
      tests: "The JD asks for Excel: lookups and basic modelling. Honesty plus one real example.",
      tailor: [
        "The Lucky Saint operating model was Excel: six channels through FY28, down to profit and cash, with a downside case.",
        "Name only functions you've actually used, and say where you'd want to get faster."
      ],
      ev: ["Lucky Saint model"],
      avoid: ["Listing functions you can't explain"] },

    { id: "q6", g: "why", lab: "Why Citi", t: 60,
      q: "Why Citi, and not another bank?",
      tests: "That you know what makes Citi different, without knocking anyone. A guaranteed question (last year's intern and Ryan).",
      tailor: [
        "Services is the core of the bank: the biggest business last quarter ($6.6bn, ahead of Markets), and three quarters of Services revenue comes from clients who also use Markets and Banking (OneCiti).",
        "The network: on the ground in 90+ countries; over 90% of Services revenue from Fortune 500 clients comes from companies using Citi in 10+ countries. Karim's inbound team lives off this.",
        "Timing: rebuilt foundations, now AI in how Services sells, onboards and serves (Arc and the five Services AI areas). It's what the JD describes.",
        "Culture: the people you spoke to made time for you (no names). Last year's intern used 'most global bank' and culture."
      ],
      ev: ["Vega portal: jurisdiction rules, a small taste of operating across borders", "Your conversations with Citi people (no names)"],
      avoid: ["'Biggest bank' or 'branches everywhere': Mark's points, not true", "Knocking JPMorgan: Karim spent about 17 years there", "More than one or two numbers"] },

    { id: "q7", g: "why", lab: "Why Services, and not elsewhere", t: 60,
      q: "Why Services, and not investment banking, trading or somewhere else?",
      tests: "A personal reason, and that you know what Services is. Structure from last year's intern: anecdote, hook, Citi, one line on why not banking or trading.",
      tailor: [
        "Your anecdote: the Apollo room. You expected finance talk, and most of it was about one person filling in a form. The plumbing is where the value is, and where AI was most useful.",
        "Services is that plumbing for the biggest companies: moving cash, financing trade, keeping assets safe.",
        "Why not banking or trading: deal by deal, versus infrastructure clients use every day. You like building and improving systems.",
        "If he asks why not Securities Services: your Vega work sits next to it, but you're drawn to the client side of trade and open on placement (Ryan: enjoy the client side, stay open)."
      ],
      ev: ["Apollo room anecdote", "Vega onboarding", "Lucky Saint brews in Bavaria and sells in the UK: trade and FX in miniature"],
      avoid: ["Any mention of IB plans", "Calling any part of Services boring or back office"] },

    { id: "q8", g: "more", lab: "Outside work: music and HERD", t: 45,
      q: "What do you do outside work?",
      tests: "Whether you're interesting and grounded. One niche, real thing lands well (last year's intern used matched betting).",
      tailor: [
        "Music: guitar, in bands most of your life; started Funky Fridays, band nights at Imperial run as a small business, about £4k a year.",
        "HERD: co founder running business development; Ohm Stone, a haptic device built with the RCA to help deaf and hard of hearing patients communicate; Imperial Business School partnership; LEOYNS neurotech partnership.",
        "One link to the job only if it's natural and true, for example paying the venue before ticket money came in.",
        "Ryan: if Karim mentions something personal, ask about it."
      ],
      ev: ["Funky Fridays", "HERD", "Workbench tutoring"],
      avoid: ["'Classically trained' unless you did lessons or grades", "Calling £4k revenue if it's profit, or the reverse"] },

    { id: "q9", g: "more", lab: "Your AI project", t: 75,
      q: "Tell me about an AI project you've worked on. What did you do, why AI, and what did it save?",
      tests: "AI that does real work. Karim sees no point in AI unless it improves productivity, and wants agentic AI in the back end, not a glorified Google (last year's intern).",
      tailor: [
        "Format: what, why AI, what it saved, the limit.",
        "On your CV: the Rianta news digest, built up from weekly investor feedback, accuracy 50% to 92% against five weeks of partner digests. Or the internal tools that cut portfolio modelling time 3x.",
        "Not on your CV, but your strongest AI story: the Vega agent that turns a 56 page subscription document into a digital questionnaire, with a person signing off. Keep it exact.",
        "Mark: lead with control. Everyone at Citi wants to be the AI guru; show the owner, the review and the data.",
        "Citi link: Ops Assist cut US onboarding document review from about an hour to 15 minutes. Khaliq: 99.9% accurate on 20 to 25 million payments a day still leaves 20,000 wrong."
      ],
      ev: ["Rianta news digest", "Rianta modelling tools", "Vega agent (not on your CV)"],
      avoid: ["'I built' anything you didn't build yourself", "Implying Citi does what Vega does"] },

    { id: "q10", g: "more", lab: "Markets, linked to his team", t: 60,
      q: "What's going on in markets or the economy right now, and what does it mean for our clients?",
      tests: "A clear view in a minute, linked to his department. Ryan was asked about the UK economy.",
      tailor: [
        "Middle East: since the strikes on Iran on 28 February, traffic through Hormuz is down sharply and Brent is around $95 (check on the morning). Freight and insurance costs are up, and some companies are going back to letters of credit.",
        "Tariffs: the US Supreme Court struck down the emergency tariffs in February; the replacement tariff went to 15%, the UK stays at 10%; UK exports to the US are about 15% below April 2025.",
        "His team: inbound subsidiaries in the UK face higher landed costs and longer cash cycles, so more need for receivables finance, supply chain finance, and letters of credit with new suppliers.",
        "Cestari: receivables finance is becoming critical as clients need cash to pay tariffs without taking on more debt."
      ],
      ev: ["Lucky Saint: brews in Bavaria, sells in the UK, so FX and supply chain exposure in miniature"],
      avoid: ["Lecturing. One view, one link to his team, one question back"] },

    { id: "q11", g: "more", lab: "Supply chain finance", t: 60,
      q: "What is supply chain finance, and why does it matter right now?",
      tests: "Conversation level product knowledge in his world.",
      tailor: [
        "How it works: a big buyer approves its suppliers' invoices; the bank pays the suppliers early at a discount priced off the buyer's credit rating; the buyer can stretch its payment terms; the bank earns the discount.",
        "Why now: tariffs and the Middle East tie up cash, suppliers need liquidity, buyers want longer terms.",
        "Citi: Nirvana added 27,000 supplier relationships last year, 440,000 in total, by automating supplier onboarding. Don't call it AI.",
        "Your link: onboarding is where programmes stall, the same problem as investor onboarding at Vega.",
        "A number to have: £1.2bn of purchases a year, 30 more days of payment terms frees about £100m."
      ],
      ev: ["Vega onboarding"],
      avoid: ["Saying Nirvana uses AI"] },

    { id: "q12", g: "more", lab: "A time you failed", t: 90,
      q: "Tell me about a time you failed.",
      tests: "Honesty, ownership and what you changed. Mark: show the decision you made, why it made sense at the time, and what you'd do differently. Don't spin it into a strength.",
      tailor: [
        "Candidates, pick a true one: the news digest starting at 50% accuracy; something on the Qualitas case; Funky Fridays.",
        "Structure: the decision, why it made sense, what went wrong, what you did, what you'd do now."
      ],
      ev: ["Rianta news digest", "Qualitas case", "Funky Fridays"],
      avoid: ["A fake failure that's really a strength", "Blaming other people"] },

    { id: "q13", g: "more", lab: "A time you worked in a team", t: 90,
      q: "Tell me about a time you worked in a team.",
      tests: "Your role, how you handle different people, and the result. Karim's team sells, so relationships matter.",
      tailor: [
        "Strongest, and on your CV: the Qualitas case. You led five people, a distributed team, and pulled separate workstreams into one presentation within a month.",
        "One moment of disagreement or difficulty, and what you did about it.",
        "Mark: collaboration, the feedback loop, how you checked the work.",
        "Backup: Vega, between the engineers and Apollo's investor relations team."
      ],
      ev: ["Qualitas case", "Vega", "HERD co founders"],
      avoid: ["Claiming you managed people you didn't"] },

    { id: "q14", g: "extra", lab: "Why a bank after small firms", t: 60,
      q: "You've worked at a startup, a family office and a hedge fund. Why a bank, and why now?",
      tests: "That this is a real choice. Mark's warning: don't let Karim leave thinking you're really a hedge fund person. He may ask whether you've applied to banks before.",
      tailor: [
        "Everywhere has been small (Vega was 30 people; PIMCO was a programme). Hands on, which you liked. Now you want scale: global clients, cross border flows, a bank's controls.",
        "Kyma: tools for a handful of investors. Services: the same skills touch thousands of companies every day.",
        "Why now: this is the first year a summer analyst role is open to you. Before that, spring programmes."
      ],
      ev: ["Kyma", "Vega", "Rianta"],
      avoid: ["Hedge fund enthusiasm", "IB plans"] },

    { id: "q15", g: "extra", lab: "Something you'd do differently", t: 75,
      q: "Tell me about something you'd do differently if you did it again.",
      tests: "Mark's classic question: decision points and learning, not spin.",
      tailor: [
        "Candidate: the 98% lesson you told Mark. Getting something to 98% is quick; the last 2% is about ten times the work. Which project was it?",
        "Candidate: Lucky Saint. Test the model against the actual accounts first, so you know how far off the plan was before trusting it for FY28.",
        "Structure: what you decided, why it made sense then, what you'd do now."
      ],
      ev: ["The 98% project", "Lucky Saint"],
      avoid: ["A humblebrag"] },

    { id: "q16", g: "extra", lab: "The Lucky Saint work", t: 60,
      q: "Tell me about the Lucky Saint work.",
      tests: "Mark's standout line. How you think: inputs, method, the finding, and honesty about your part. Your weak spot, so this gets the most practice.",
      tailor: [
        "From your CV: a six channel operating model through FY28; growth, margin and funding assumptions; you presented that the downside delayed breakeven by a year and added £3m to peak funding; it fed discussions on valuation, structure and further diligence.",
        "The truth: the investment was already made. You built out and stress tested the case. 'We' for the team's calls.",
        "If he asks what the downside assumed: [your assumptions; if true, growth about 25% below plan and margin gains two years later].",
        "Now: the latest accounts (18 months to June 2025) show £21.7m of revenue, still loss making. The FY26 accounts are due by the end of March.",
        "Bridge to Karim: it brews in Bavaria and sells in the UK, so euros out, pounds in, stock in transit and supermarket payment terms."
      ],
      ev: ["The two Lucky Saint cards in the CV pass have 16 follow ups with answers"],
      avoid: ["Its share of Rianta's returns", "Internal numbers beyond what's on your CV"] }
  ],

  askGroups: [
    { id: "ai", name: "AI and data (sets up the build)" },
    { id: "trade", name: "Trade and working capital" },
    { id: "more", name: "More options" }
  ],

  asks: [
    { id: "a1", g: "ai", topic: "Sales Assist and a client meeting brief",
      q: "Khaliq said at Investor Day that Sales Assist now supports close to 10,000 client engagements a year. Has it reached your team, and if an agent prepared your client meetings, what would you want it to tell you?",
      why: "Shows you know Citi's actual AI systems (the Sales Assist pillar, and Arc's own example of agents preparing a banker before a meeting), it's about his job, and it invites his view.",
      follow: "Whatever he says he'd want in the brief is the spec for the build: a small version for one UK importer, public data only, every step logged." },
    { id: "a2", g: "ai", topic: "Arc: one agent for his team",
      q: "Citi launched Arc in April, starting with developers on well defined jobs. If your team could have one agent, what would it do, and where would you never let it decide on its own?",
      why: "Shows you know Arc and how Citi is rolling it out, and the second half shows you think about control first (Mark's point).",
      follow: "If he's keen: has Arc reached trade yet?" },
    { id: "a3", g: "trade", topic: "Tariffs: receivables finance or letters of credit",
      q: "Adoniro Cestari has said receivables finance is becoming critical as clients need cash to pay tariffs without taking on more debt. Are your inbound clients asking for that, or more for letters of credit as they switch to new suppliers?",
      why: "Quotes his own global head, ties to the two live themes (tariffs and the Middle East), and asks about his clients specifically.",
      follow: "Is the demand coming from the UK subsidiary or the parent?" },
    { id: "a4", g: "trade", topic: "OneCiti and inbound clients",
      q: "For your inbound clients, does trade usually come through the parent's relationship elsewhere in the network, or do you win the UK subsidiary first and build out?",
      why: "Shows you understand how inbound works and why the network matters, without telling him his own job.",
      follow: "How long does it usually take to win a new subsidiary?" },
    { id: "a5", g: "trade", topic: "UK trade corridors",
      q: "With the UK India trade deal in force since July and the Gulf deal signed in May, are you seeing more Indian or Gulf companies setting up UK subsidiaries?",
      why: "Current, UK specific, and squarely about inbound clients.",
      follow: "Do those clients need different products from US or European parents?" },
    { id: "a6", g: "more", topic: "Digital trade documents",
      q: "Now that the Electronic Trade Documents Act lets UK firms use digital bills, are your clients actually using Citi Digital Bill, or is paper still the norm?",
      why: "His team's own topic, and it's the Vega problem in his world: paper documents into digital ones.",
      follow: "What stops clients switching?" },
    { id: "a7", g: "more", topic: "His career in trade",
      q: "What's changed most in trade over your career?",
      why: "He likes talking about his 20 years in trade (last year's intern). A safe fallback if the others have been covered.",
      follow: "Pick up on whatever he says changed and ask where it goes next." },
    { id: "a8", g: "more", topic: "The best summer analysts",
      q: "What do your best summer analysts do in their ten weeks that others don't?",
      why: "Mark's 'two way street' point, asked in a way that shows ambition rather than entitlement.",
      follow: "Is there a project that summer analysts usually own?" }
  ]
};
