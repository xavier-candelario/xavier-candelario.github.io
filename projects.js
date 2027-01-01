const projects = [
  {
    id: 'noca-voice', title: 'NOCA Voice', short: 'NOCA Voice', group: 'AI', date: 'Personal project',
    summary: 'A Windows voice assistant that controls Chrome and finds job listings by title or company.',
    result: '2.45 s', label: 'to switch tabs and scroll after transcription, with the controller ready',
    print: 'With the controller ready, NOCA switched tabs and scrolled in <b>2.45 seconds</b> after transcription.',
    tools: ['Python', 'Whisper', 'Tkinter', 'Windows UI Automation', 'NOCA'],
    sections: [
      ['One shortcut, then speak', 'I wanted to give my computer a task and keep using it. I built a speech prototype in Google Antigravity, then used OpenAI Codex to connect it to NOCA on Windows. Whisper runs locally. I can edit the transcript or let the command run after two seconds of silence.'],
      ['Why one command took nearly two minutes', 'I stopped a LinkedIn request after almost two minutes. The logs showed repeated provider errors and planning attempts. I gave common actions like switching tabs and scrolling a direct path through Windows. With the controller ready, the same command took 2.45 seconds after transcription. Repeated job selection also fell from 3.8 seconds to 1.7–2.2 seconds.'],
      ['Finding the right posting', 'NOCA reads Chrome’s accessibility information to match a spoken title or company against visible results. It asks for clarification when several match. I verified that it could select a listing and extract a 7,446-character description. A click or scroll can interrupt automation, and Ctrl+Alt+Esc stops it.'],
      ['Testing 79 ways to ask', 'I compared Whisper models and decoding settings, including a 24-trial UCB1 experiment. I kept small.en and vocabulary hints. Full command hints turned a noisy “Lincoln Park” into “LinkedIn Park.” For title matching, the threshold I fitted with gradient descent was 0.718. It and the existing 0.72 both passed all seven held-out cases.'],
      ['What’s left to verify', 'The draft handoff checks for existing text before passing along a job description. I still need to verify a live paste into an empty Application Agent composer, test more speech with my own microphone, and improve the general planner.']
    ]
  },
  {
    id: 'agent-feedback', title: 'AI Agent Feedback Triage', short: 'Agent Feedback', group: 'AI', date: 'Nov 2026 – Present',
    summary: 'I collected 7,843 unique GitHub issues to find recurring problems across four AI agent ecosystems.',
    result: '7,843', label: 'unique public issues from OpenAI, LangGraph, Anthropic and Google repositories',
    print: 'I built a <b>six-category triage process</b> and checked the labels against the discussion in each sample thread.',
    tools: ['Python', 'GitHub API', 'Codex', 'Issue classification'],
    sections: [
      ['What broke, and why?', 'A developer might report a bug, then discover in the comments that a missing configuration step caused it. Product teams need to know whether to change the software, fix the instructions or investigate further.'],
      ['Building the dataset', 'I used Python and Codex to automate collection through the GitHub API. After resolving authentication and rate-limit problems, I collected 7,843 unique issues across OpenAI, LangGraph, Anthropic and Google agent framework repositories.'],
      ['Six ways to route a report', 'I sorted reports into product defects, setup problems, dependency or platform issues, documentation gaps, feature requests and cases with insufficient evidence. I kept the last category so an ambiguous report could go to a reviewer.'],
      ['Checking the labels', 'I read five issues by hand and compared my findings with the script. The script sometimes missed the resolution buried in a comment. I refined the grouping rules to account for that context. The five cases helped me debug the rules, but they were too few to estimate accuracy.']
    ]
  },
  {
    id: 'product-discovery', title: 'Product Opportunity Discovery', short: 'Product Discovery', group: 'Strategy', date: 'Jun 2026 – Present',
    summary: 'I developed 60 product and integration ideas in mock company analyses and defined how to test each one.',
    result: '60', label: 'recommendations with a target customer, a behavior to observe and a measurable pilot goal',
    print: 'I ranked each idea against the company’s existing capabilities and chose a <b>measurable pilot goal</b>.',
    tools: ['Product discovery', 'AI workflows', 'Gradient descent', 'Multi-armed bandits'],
    sections: [
      ['What could the company build next?', 'For each mock analysis, I started with the products and integrations a company already offered. I used an AI workflow to rank opportunities by how well they fit those capabilities.'],
      ['Choosing what to test', 'I used gradient descent and multi-armed bandit testing to refine the rankings. For each recommendation, I identified a target customer, the behavior I expected to change and a metric to track in a pilot. The work produced proposals for testing.']
    ]
  },
  {
    id: 'business-strategy', title: 'Business Strategy Simulation', short: 'Strategy Simulation', group: 'Strategy', date: 'Aug – Dec 2025',
    summary: 'I led a team to a top-100 finish among 3,000 teams worldwide using weekly Excel forecasts.',
    result: 'Top 100', label: 'out of 3,000 teams in the global Business Strategy Game',
    print: 'We used <b>pricing and demand scenarios</b> to decide when to expand capacity or outsource production.',
    tools: ['Excel', 'Demand forecasting', 'Scenario modeling', 'Team leadership'],
    sections: [
      ['How much should we produce?', 'A price cut could attract more orders than our factories could fill. I built weekly Excel models to compare demand forecasts with capacity, inventory and working capital. We used them to weigh the cost of outsourcing against the risk of losing sales.'],
      ['Making the weekly call', 'As team lead, I divided the analysis across workstreams and brought our forecasts together with the financial statements. We compared margins, market share and inventory efficiency with competitors’ investments before deciding where to allocate supply and which markets to grow.']
    ]
  },
  {
    id: 'jcpenney', title: 'JCPenney Customer Experience', short: 'JCPenney Research', group: 'Analytics', date: 'Aug – Dec 2025',
    summary: 'I used customer surveys to identify where changes to pricing, store service and digital outreach could improve retention.',
    result: '5', label: 'areas studied, from brand perception to the in-store experience',
    print: 'I compared customer segments with <b>cross-tabulations and regression analysis</b>.',
    tools: ['Survey research', 'Cross-tabulation', 'Regression', 'Segmentation'],
    sections: [
      ['Where did customer priorities differ?', 'I examined how customers rated pricing, service quality, digital engagement, brand perception and their time in stores. Cross-tabulations let me compare responses by age, gender, employment status, shopping preferences and preferred communication channels.'],
      ['From survey data to recommendations', 'I combined regression analysis and significance tests with written feedback. The differences between segments informed my recommendations on pricing, how to reach customers online and where to modernize the in-store experience.']
    ]
  },
  {
    id: 'nvidia-amd', title: 'NVIDIA vs. AMD', short: 'NVIDIA vs. AMD', group: 'Strategy', date: 'Sep – Nov 2025',
    summary: 'My survey found that buyers associated leadership with reliability and innovation with new capabilities.',
    result: 'Reliability', label: 'and stability ranked highest when respondents judged industry leadership',
    print: 'I used <b>Qualtrics</b> and social media data to compare brand recognition and recommend a positioning strategy for AMD.',
    tools: ['Qualtrics', 'Quota sampling', 'Consumer Culture Theory', 'ESG analysis'],
    sections: [
      ['What makes a chipmaker a leader?', 'For a state competition, I designed a Qualtrics survey using non-probability quota sampling. I asked about value, reliability, new capabilities, customer experience and ecosystem strength. I also compared consumer recognition with each company’s social media presence.'],
      ['Two different signals', 'Respondents recognized NVIDIA more often. When judging leadership, they put reliability and stability first. When judging innovation, they favored new capabilities. I recommended that AMD show how its technical strengths make products dependable and efficient in everyday use.'],
      ['Energy use and trust', 'I compared sustainability reports and energy-use trends. As AI demand increases power consumption, I recommended clearer reporting so customers can judge efficiency claims.']
    ]
  }
];
