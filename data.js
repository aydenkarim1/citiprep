// Content for the prep page. Edit the text freely, but keep the ids:
// your marks, notes and answers in the browser are keyed by them.
// [Square brackets] mark facts only you know. The page highlights them.
window.PREP = {
  updated: "1 Dec 2026",
  cvSource: "Built from your September CV (the closest match to what Mark read out), your Workday form and your own files. Check it against the exact CV you sent Mark.",

  // r: "high" = risky as written, "check" = know the facts, "ok" = fine.
  cv: [
    { id: "ls1", sec: "Rianta: Lucky Saint (1 of 3)", r: "high",
      t: "Built the investment model for a £10m Series A in Lucky Saint (UK alcohol-free beer): six-channel revenue build extended from management's three-year plan to FY28E, P&L to EBITDA, and a funding bridge that identified the FY25 cash trough as the constraint sizing the round.",
      why: "Mark's standout line, so expect most follow ups here. It reads as if you built the model that sized the round. You told Mark the investment was already made and you mostly ran the Excel your manager set up. The Series A (over £10m) closed in January 2023, led by Beringea and JamJar.",
      say: "Rianta had already invested. I rebuilt the investment case and stress tested it: on our base case, breakeven came a year later and the business needed about £3m more.",
      probes: [
        { q: "Walk me through the model.", a: "It follows how the business makes money. Revenue built channel by channel, six of them, each as volume times price. Then cost of goods to get gross margin. Then overheads, marketing the biggest, down to EBITDA. Then cash: working capital, because supermarkets pay weeks after delivery and you hold stock, plus spending on things like draught equipment. The funding bridge shows cash year by year, and the lowest point, the trough, is how much money the business needs. We started from management's three year plan and extended it to FY28." },
        { q: "What were the six channels?", a: "[The six.] If you can't remember all of them, name the main ones and say so: draught in pubs, supermarkets, online." },
        { q: "What's a funding bridge?", a: "A year by year walk of the cash: start with cash, add EBITDA, take off working capital and capex, add money raised. It shows when cash runs lowest and how much funding covers it." },
        { q: "What's a cash trough, and why did FY25 matter?", a: "The lowest point of cash before the business turns cash positive. A round has to cover it plus a buffer. In the plan the low point came in FY25, so that's what set the size of the round." },
        { q: "What does FY28E mean?", a: "Financial year 2028, estimated. Lucky Saint's year ends in June, so FY28 runs July 2027 to June 2028." },
        { q: "Did Rianta lead the Series A?", a: "No. The Series A, over £10m in January 2023, was led by Beringea and JamJar. [Rianta's part, only if you know it.]" },
        { q: "Which part was yours, and which was your manager's?", a: "[I built ... My manager set ...] The calls, like the base case haircut and the recommendation, were the team's, so I say 'we' for those." }
      ],
      fill: ["The six channels", "Your part vs your manager's", "Rianta's part in the round, if you know"] },

    { id: "ls2", sec: "Rianta: Lucky Saint (2 of 3)", r: "high",
      t: "Ran four parallel cases instead of one toggle. Base case cut growth 25% and delayed the 34% to 56% gross margin expansion by two years, moving breakeven from FY26 to FY27 and adding £3m to peak funding need.",
      why: "Every number here is a follow up. Know why 25%, what drives the margin, and how the £3m falls out of the funding bridge.",
      say: "We ran four cases side by side. In our base case growth was 25% lower and the margin gains came two years later, so breakeven moved from FY26 to FY27 and the peak funding need went up about £3m.",
      probes: [
        { q: "Why four cases instead of one toggle?", a: "With a toggle you see one scenario at a time and it's easy to leave the model on the wrong one. Side by side, you compare breakeven, peak funding and returns at a glance, which is what the people deciding want. The four were [management, base, downside, upside: confirm]." },
        { q: "Why cut growth by 25%?", a: "[Your reason and the evidence behind it, for example draught rollout running slower than the plan assumed.] Management plans are usually optimistic, so the base case is the one you'd actually bet on." },
        { q: "Why would gross margin go from 34% to 56%?", a: "In management's plan it came from [their drivers]. For a drinks brand, margin usually improves with scale, because each litre gets cheaper to brew, pack and ship; with better pricing and less discounting; and with more sales through higher margin channels. That's why the margin bridge was one of the two things to check." },
        { q: "How did you get to the extra £3m?", a: "From the funding bridge. Slower growth and later margin gains mean bigger losses for longer before breakeven, so the cash line dips deeper. The gap between the lowest points in the two cases was about £3m." },
        { q: "What does breakeven mean in your model?", a: "[EBITDA breakeven, the first year EBITDA turns positive: confirm.] Cash breakeven usually comes later, because a growing business keeps putting money into stock, unpaid invoices and equipment." }
      ],
      fill: ["The four cases", "Why 25%", "EBITDA or cash breakeven"] },

    { id: "ls3", sec: "Rianta: Lucky Saint (3 of 3)", r: "high",
      t: "Recommended a lower entry or a structured instrument rather than passing, with diligence on draught rollout velocity and the gross margin bridge. Also built an AI tool that provides a framework that cut portfolio modelling time 3x and the agent triaging inbound deals from news and social signals.",
      why: "The recommendation was the team's. The AI sentence is the riskiest part: your own Day One brief (17 Aug) lists the inbound deal agent as already live before you joined. Only keep the 3x tool if you can explain exactly what it did.",
      say: "Our view was to back it at a lower price or with protection, not walk away, and to check draught rollout and the margin plan first.",
      probes: [
        { q: "Why a lower entry or a structure, instead of passing?", a: "Because the issue was price and timing, not the business. Strong brand, the leading independent in a growing category, so passing meant walking away from the leader. But on our base case it needed more money and took longer, so you'd pay less per share or protect the downside." },
        { q: "What's a structured instrument?", a: "An investment with protection built in. The common one is preference shares with a liquidation preference: you get your money back before ordinary shareholders if it goes badly. Others are convertible notes, or a ratchet that gives you more shares if targets are missed." },
        { q: "What's draught rollout velocity?", a: "How fast pubs put it on tap, and how much each tap sells. Draught is where people try it like a normal pint and where the brand gets seen, but every new tap costs money and sales time. If rollout is slower, growth is slower and breakeven moves out." },
        { q: "What's a gross margin bridge?", a: "A walk from today's margin to the target, showing how much each driver adds: price, mix, cost per litre, logistics. It shows which assumptions the margin depends on." },
        { q: "How is Lucky Saint doing now against your model?", a: "The latest public accounts run to June 2025: £21.7m of revenue over 18 months, still loss making, cumulative losses past £20m. So it hadn't broken even by FY25, which fits both cases. The real test is FY26, the year management's plan had breakeven; those accounts are due by the end of March. If I had the monthly numbers, I'd check draught taps and gross margin against plan first." },
        { q: "Tell me about the AI tool that cut modelling time 3x.", a: "[Only if you can explain it exactly: what it did, who used it, how you measured 3x.] If not, drop it." },
        { q: "Did you build the deal agent?", a: "[True answer.] Safe version: it was already running when I joined, and I worked on it." },
        { q: "How would a bank help a business like Lucky Saint?", a: "It's a small version of your clients' problem. It brews in Bavaria and sells in the UK, so it likely pays its brewer in euros, sells in pounds on payment terms, and has cash tied up in stock and unpaid invoices. A bank could fix the exchange rate with forwards, pay the brewer early through supplier finance, or advance cash against supermarket invoices. Too small for Citi Services, but the same problem at a multinational's scale." }
      ],
      fill: ["Did anyone act on the recommendation?", "The 3x tool: keep or drop?", "Your part in the deal agent"] },

    { id: "vg1", sec: "Vega: the agent", r: "high",
      t: "Built the agentic intake system converting unstructured LP subscription documents into digital questionnaires, cutting time to subscribe to Apollo's Fund XI, a $2bn vehicle, by 16.8x. (Workday form: 'Led a team of 5 engineers' and '~17x'.)",
      why: "Three problems. 'Built': your 25 June notes say AlphaStream would create the schemas. 'Time to subscribe': the 17x is the time to digitise a fund's documents. '$2bn': Fund XI targets $22bn to $25bn.",
      say: "I worked on an agent that turns a fund's 56 page subscription document into a digital questionnaire. It cut the time to digitise a fund about 17 times, and it's live on three funds including Fund XI.",
      probes: [
        { q: "What's a subscription document?", a: "The form an investor fills in to commit money to a fund: who they are, tax status, where the money comes from, money laundering checks. Apollo's runs to 56 pages, and which questions apply depends on the investor." },
        { q: "What did the AI do, and what did people do?", a: "The agent did the first pass: read the PDF, pulled out the questions and the rules for who sees what, and drafted the questionnaire. A person checked it, especially the tax and money laundering answers, before it went live." },
        { q: "Who built the agent?", a: "[Exact split: you, Vega's engineers, AlphaStream.]" },
        { q: "17x from what to what?", a: "[Before] down to [after] to turn one fund's documents into a working questionnaire." },
        { q: "How big is Fund XI?", a: "Apollo's flagship buyout fund, targeting $22bn to $25bn. [What the $2bn on your CV refers to, or say it's a typo.]" },
        { q: "How does an intern lead five engineers?", a: "I didn't manage them. I worked alongside them and owned the product side: turning what Apollo's team needed into what got built." }
      ],
      fill: ["Who built what", "Before and after times", "What the $2bn refers to"] },

    { id: "td1", sec: "Titles and dates", r: "high",
      t: "Vega: 'Product & Growth Intern, April to July 2026' (Sept CV) or 'Product Manager Intern, March to July 2026' (Workday). Rianta: 'July to October 2026'. Kyma: 'starting October 2026' (Sept CV) or 'Winter Analyst, from 11/2026' (Workday).",
      why: "Banks check dates and titles with past employers before an offer. Your Vega offer email says Product Operations Intern, starting 13 May 2026. Kiara's email has your Rianta start as Monday 17 August 2026. March to April was Verafind.",
      say: "If he asks, give the true dates and title calmly. Don't volunteer the differences.",
      probes: [
        { q: "What was your title at Vega?", a: "Product operations intern." },
        { q: "When were you at Vega and Rianta?", a: "Vega from May to [end], Rianta from mid August to [end], and Kyma since November." },
        { q: "How did you fit all this around your degree?", a: "[True answer: summers, which days in term, rough hours.]" }
      ],
      fill: ["Vega end date", "Rianta end date", "Kyma days and hours in term"] },

    { id: "ra1", sec: "Rianta: the AI work", r: "high",
      t: "Workday form: 'Built the Rianta Newsletter, an automated web scraping tool ... article precision from 55% to 94% ... coverage 2.5x'. Another CV: 'Spearheaded and sole hire for the AI transformation'.",
      why: "Your Day One brief lists a portfolio news tool and the deal agent as live before you joined, with Kiara as the AI lead. 'Built', 'spearheaded' and 'sole hire' won't survive a reference check. 'Improved' and 'worked on' will.",
      say: "I joined their small AI team as the hands on builder under the AI lead, working on the deal agent, the portfolio news tool and a firm wide knowledge base.",
      probes: [
        { q: "What did AI transformation mean in practice?", a: "Tools the investment team uses every week: an agent that reads inbound pitches, a tracker for news on portfolio companies, and a searchable knowledge base of what the firm holds, built with strict rules on what data goes in. [Your part.]" },
        { q: "How did you get precision from 55% to 94%?", a: "Precision is the share of articles really about our companies. Company names clash with everyday words, so rule based checks on names cut the false matches. [Only if this was your work.]" },
        { q: "What was the knowledge base, and what did you do on it?", a: "One searchable place for the firm's documents and emails, so the team can ask questions and get answers with sources. It only took approved sources, personal mailboxes stayed out, and anything could be flagged and removed. [Your part, for example checking converted documents against the originals.]" }
      ],
      fill: ["What you built yourself", "Whether the 55% to 94% work was yours", "Your part in the knowledge base"] },

    { id: "ny1", sec: "Vega: New York offer", r: "high",
      t: "Received return offer for a 6 month placement in Vega's upcoming New York office.",
      why: "Mark picked it out as impressive, so Karim might too. No written offer found. Only keep it if it's real.",
      say: "Leave it unless he asks. If he does, answer straight.",
      probes: [
        { q: "Why didn't you take it?", a: "[True answer.]" },
        { q: "Why a bank instead?", a: "Same as why a bank after small firms: I want scale, cross border work and global clients." }
      ],
      fill: ["Is there a written offer?"] },

    { id: "pf1", sec: "Profile", r: "high",
      t: "Engineering student at Imperial College London pursuing a career in private markets. Conducted four investment roles alongside a full-time MEng, spanning fixed income, private equity, venture capital and distressed credit.",
      why: "If Citi's version says private markets, Karim may ask why Services. 'Four investment roles' counts PIMCO (a short programme) and Vega (a fintech, not an investor).",
      say: "My experience is in private markets, but what I've enjoyed most is the infrastructure under the deals: onboarding, data, money moving. That's Services.",
      probes: [
        { q: "Your CV says private markets. Why Services?", a: "My experience so far is in private markets, so that's how it reads. What I've found is I'm more interested in the infrastructure under the deals than in picking them: onboarding investors, moving data, getting money where it needs to go. Services is that infrastructure at the biggest scale." },
        { q: "Which four investment roles?", a: "PIMCO's programme on fixed income, Vega on the private equity side, Rianta in venture, and Kyma in distressed credit." }
      ],
      fill: [] },

    { id: "ed1", sec: "Education", r: "high",
      t: "Workday form: 'Industrial Engineering'. Another CV: 'BEng in Industrial Design Engineering (2024 to 2027)'.",
      why: "Citi's programme is for 2028 graduates. The truth is MEng Design Engineering, 2024 to 2028.",
      say: "MEng Design Engineering at Imperial's Dyson School, graduating in 2028, predicted a first.",
      probes: [
        { q: "When do you graduate?", a: "Summer 2028. It's a four year MEng." },
        { q: "Why design engineering?", a: "It's engineering built around people: you work out what someone actually needs before you build anything. That's turned out to be the useful part in finance too." },
        { q: "How's the degree going alongside work?", a: "On track for a first. [How you manage it.]" }
      ],
      fill: [] },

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
      why: "Mark: keep Kyma to one line so Karim doesn't think you're really a hedge fund person. Know your real arrangement: winter analyst alongside the degree.",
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
      why: "Your CVs disagree on AI Soc: lead or president.",
      say: "Know one thing you did in each, or don't bring it up.",
      probes: [
        { q: "What did you lead at AI Soc?", a: "[One thing.]" },
        { q: "What was the Qualitas Funds case?", a: "[One line.]" }
      ],
      fill: ["AI Soc: lead or president", "Qualitas case in one line"] },

    { id: "ld1", sec: "Leadership", r: "ok",
      t: "Headboy at Highgate School (2024), Arkwright Engineering Scholar (2024), Founder of Workbench Tutor.",
      why: "Good leadership material. Have one story ready.",
      say: "Head boy at Highgate, Arkwright scholar, and I run a small tutoring business.",
      probes: [
        { q: "What did you do as head boy?", a: "[One thing you led, and what changed.]" },
        { q: "What's an Arkwright scholarship?", a: "A national engineering scholarship for sixth formers, sponsored by industry." },
        { q: "Tell me about Workbench.", a: "A tutoring business: I tutor maths and further maths. [Size, and revenue or profit.]" }
      ],
      fill: ["Head boy story"] },

    { id: "hk1", sec: "Vega: hackathon", r: "ok",
      t: "Organised Vega as title sponsor for Imperial's AI Agent hackathon, overseeing all logistics and people operations.",
      why: "Good initiative and persuasion story.",
      say: "I got Vega to sponsor Imperial's AI agent hackathon and ran the logistics.",
      probes: [
        { q: "How did you get Vega to sponsor it?", a: "[Who you pitched, and what Vega got out of it.]" },
        { q: "How many people came?", a: "[Number.]" }
      ],
      fill: ["The pitch and the numbers"] }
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
        "End on why scale: apart from the PIMCO programme, everywhere you've worked has had under 40 people. Now you want cross border work, global clients and a bank's controls.",
        "Say less than the CV: 'worked on' the agent, 'about 17 times', true titles if he asks."
      ],
      ev: ["Imperial, MEng Design Engineering, 2028", "Vega: the agent (56 page document, about 17x faster to digitise, three funds incl. Fund XI) and the portal terms logic", "Rianta: Lucky Saint case (breakeven FY27 not FY26, about £3m more) and the small AI team", "Kyma: AI hire, capital structure tool", "PIMCO and TCS programmes, head boy, Arkwright"],
      avoid: ["Leading with Kyma: it reads as hedge fund", "'Led 5 engineers', '$2bn', 'time to subscribe'", "Going over two minutes"] },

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
        "Lucky Saint fits best: four cases side by side, base case moved breakeven a year and added about £3m, so the view was a lower entry or protection rather than passing.",
        "Link it to the job: the same skill as spotting which clients would benefit from supply chain finance.",
        "Keep 'we' for the team's calls."
      ],
      ev: ["Lucky Saint model", "Rianta news tool precision, 55% to 94% (only if yours)"],
      avoid: ["Claiming the recommendation as yours alone"] },

    { id: "q4", g: "core", lab: "Presenting to someone senior", t: 75,
      q: "Tell me about a time you presented something complex to someone senior.",
      tests: "The JD's 'reports and presentations for senior leadership'. Mark: audience first, executive summary, then the detail they need.",
      tailor: [
        "Lucky Saint in 20 seconds: good brand in a growing category, but breakeven a year later and about £3m more needed, so back it at a lower price or with protection; check draught and margin first.",
        "Rianta: weekly outputs to the venture partners and the family, who wanted different things (only if true).",
        "PowerPoint: say you're comfortable with it, and you change the format only when the audience wants something different."
      ],
      ev: ["Lucky Saint conclusion", "Rianta weekly presentations", "TCS presentation on GenAI"],
      avoid: ["Saying you dislike PowerPoint"] },

    { id: "q5", g: "core", lab: "Your Excel", t: 45,
      q: "How good is your Excel?",
      tests: "The JD asks for Excel: lookups and basic modelling. It isn't in your CV skills, so he may check. Honesty plus one real example.",
      tailor: [
        "The Lucky Saint model was Excel: six channel revenue build, P&L to EBITDA, a funding bridge and four cases side by side.",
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
        "Vega: a 56 page subscription document becomes a digital questionnaire, about 17x faster to digitise a fund, live on three funds, and a person signs off the tax and money laundering answers.",
        "Mark: lead with control. Everyone at Citi wants to be the AI guru; show the owner, the review and the data.",
        "Citi link: Ops Assist cut US onboarding document review from about an hour to 15 minutes. Khaliq: 99.9% accurate on 20 to 25 million payments a day still leaves 20,000 wrong.",
        "Data controls: at Rianta and Kyma, data couldn't go into outside models, so you built around their rules."
      ],
      ev: ["Vega agent", "Rianta knowledge base (only your part)", "Kyma capital structure tool"],
      avoid: ["'I built the agent' until you've settled who built what", "Implying Citi does what Vega does"] },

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
        "Your link: onboarding is where programmes stall, the same problem as Vega's investor onboarding.",
        "A number to have: £1.2bn of purchases a year, 30 more days of payment terms frees about £100m."
      ],
      ev: ["Vega onboarding"],
      avoid: ["Saying Nirvana uses AI"] },

    { id: "q12", g: "more", lab: "A time you failed", t: 90,
      q: "Tell me about a time you failed.",
      tests: "Honesty, ownership and what you changed. Mark: show the decision you made, why it made sense at the time, and what you'd do differently. Don't spin it into a strength.",
      tailor: [
        "Candidates, pick a true one: the Rianta news tool's early precision (55%) losing the partners' trust; something at Vega; Funky Fridays.",
        "Structure: the decision, why it made sense, what went wrong, what you did, what you'd do now."
      ],
      ev: ["Rianta news tool", "Vega", "Funky Fridays"],
      avoid: ["A fake failure that's really a strength", "Blaming other people"] },

    { id: "q13", g: "more", lab: "A time you worked in a team", t: 90,
      q: "Tell me about a time you worked in a team.",
      tests: "Your role, how you handle different people, and the result. Karim's team sells, so relationships matter.",
      tailor: [
        "Vega: you sat between five engineers and Apollo's investor relations team, the main users. Your role was turning what Apollo needed into what got built.",
        "One moment of disagreement, and what you did about it.",
        "Mark: collaboration, the feedback loop with users, how you tested.",
        "Result: live on three funds, including Fund XI."
      ],
      ev: ["Vega", "Rianta AI team", "HERD co founders"],
      avoid: ["'Led a team of 5 engineers'"] },

    { id: "q14", g: "extra", lab: "Why a bank after small firms", t: 60,
      q: "You've worked at a startup, a family office and a hedge fund. Why a bank, and why now?",
      tests: "That this is a real choice. Mark's warning: don't let Karim leave thinking you're really a hedge fund person. He may ask whether you've applied to banks before.",
      tailor: [
        "Everywhere has been under 40 people (PIMCO aside). Hands on, which you liked. Now you want scale: global clients, cross border flows, a bank's controls.",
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
      tests: "Mark's standout line. How you think: inputs, method, the decision, and honesty about your part. Your weak spot, so this gets the most practice.",
      tailor: [
        "From your CV: six channels, management's three year plan extended to FY28, P&L to EBITDA, funding bridge; four cases; base case growth 25% lower and the margin going from 34% to 56% two years late; breakeven FY26 to FY27; about £3m more peak funding; a lower entry or protection rather than passing; check draught rollout and the margin bridge.",
        "The truth: the investment was already made. You rebuilt and stress tested the case. 'We' for the team's calls.",
        "Now: the latest accounts (18 months to June 2025) show £21.7m of revenue, still loss making. FY26 accounts are due by the end of March.",
        "Bridge to Karim: it brews in Bavaria and sells in the UK, so euros out, pounds in, stock in transit and supermarket payment terms."
      ],
      ev: ["The three Lucky Saint cards in the CV pass have 20 follow ups with answers"],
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
      why: "His team's own topic, and it's your Vega problem: paper documents into digital ones.",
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
