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
    id: 'agent-feedback', title: 'AI Agent Feedback Triage', short: 'Agent Feedback', group: 'AI', date: 'Started November 2026',
    summary: 'I compared automated issue labels with a manual reading of developer feedback on GitHub.',
    result: '342', label: 'LangGraph issues and 1,757 comments in the starting dataset',
    print: 'I started with <b>342 LangGraph issues</b> and 1,757 comments. A review of five issues revealed gaps in how the script handled resolutions.',
    tools: ['Python', 'GitHub API', 'Issue classification'],
    sections: [
      ['Reading past the issue title', 'A bug report can look like a missing feature until a maintainer explains the fix. I collected feedback from public repositories for LangGraph, OpenAI, Anthropic and Google agent frameworks to see how well a script could sort those reports.'],
      ['A manual check', 'After working through API authentication and rate limits, I reviewed five issues by hand and compared my categories with the Python labels. I found inconsistent groupings and cases where the script missed how a thread was resolved.'],
      ['Refining the rules', 'I outlined candidate categories for a larger review. The first five cases showed where the labeling rules needed work. A broader sample is still needed to measure classification accuracy.']
    ]
  },
  {
    id: 'product-discovery', title: 'Product Opportunity Discovery', short: 'Product Discovery', group: 'Strategy', date: '2026',
    summary: 'I ranked product and integration ideas against what each company could already build.',
    result: '50', label: 'recommendations across more than 10 companies',
    print: 'I defined pilot goals for <b>50 recommendations</b> across more than 10 companies.',
    tools: ['Product discovery', 'Gradient descent', 'Multi-armed bandits'],
    sections: [
      ['Starting with existing capabilities', 'I used an AI workflow to identify product additions and integrations that fit each company’s existing capabilities. This gave me a way to compare very different ideas against the same question. What could this company realistically offer its customers next?'],
      ['From a ranking to a pilot', 'I used gradient descent and multi-armed bandit testing to refine the recommendations. For each opportunity I defined a customer segment, a behavior to watch, and a measurable pilot goal. The deliverable was a set of proposals ready to test.']
    ]
  },
  {
    id: 'business-strategy', title: 'Business Strategy Simulation', short: 'Strategy Simulation', group: 'Strategy', date: 'Aug – Dec 2025',
    summary: 'I led a team through weekly pricing, production, and inventory decisions in a global competition.',
    result: 'Top 100', label: 'worldwide in the business simulation',
    print: 'Our team finished in the <b>global top 100</b>.',
    tools: ['Demand forecasting', 'Scenario modeling', 'Team leadership'],
    sections: [
      ['How much should we produce?', 'A lower price could raise demand beyond our available inventory. I built scenarios to test how pricing changes would affect production, outsourcing, and working capital before the team committed to a weekly plan.'],
      ['Making the weekly call', 'I divided the analysis across the team and brought the forecasts together with our financial statements. We tracked margins, revenue, market share, and inventory efficiency to decide when to expand capacity, change prices, or shift supply. Our team finished in the global top 100.']
    ]
  },
  {
    id: 'jcpenney', title: 'JCPenney Customer Experience', short: 'JCPenney Research', group: 'Analytics', date: 'Aug – Dec 2025',
    summary: 'I used survey responses to identify opportunities in pricing, store service, and digital outreach.',
    result: '5', label: 'areas of the customer experience examined',
    print: 'I used <b>regression and cross-tabulation</b> to compare customer segments.',
    tools: ['Survey research', 'Cross-tabulation', 'Regression', 'Segmentation'],
    sections: [
      ['Looking beyond averages', 'I examined how customers rated pricing, service quality, digital engagement, brand perception, and the in-store experience. I used cross-tabulations to compare responses by age, gender, employment status, shopping preferences, and communication channels.'],
      ['Where to focus', 'I paired regression and significance testing with written customer feedback. I used the patterns across segments to recommend changes to pricing, digital outreach, and how JCPenney could modernize the shopping experience for returning customers.']
    ]
  },
  {
    id: 'nvidia-amd', title: 'NVIDIA vs. AMD', short: 'NVIDIA vs. AMD', group: 'Strategy', date: 'Sep – Nov 2025',
    summary: 'What makes a chipmaker an industry leader in the eyes of everyday consumers?',
    result: 'Reliability', label: 'and stability ranked highest for leadership in the survey',
    print: 'My survey found that <b>reliability and stability</b> mattered most for leadership, while new capabilities signaled innovation.',
    tools: ['Qualtrics', 'Quota sampling', 'Brand research', 'ESG analysis'],
    sections: [
      ['Leadership and innovation', 'For a state competition, I designed a Qualtrics survey with non-probability quota sampling. I asked consumers about value, reliability, new capabilities, customer experience, and the strength of each brand’s ecosystem. I also compared recognition with the companies’ social media presence.'],
      ['Two different signals', 'Respondents recognized NVIDIA more often. They associated leadership most strongly with reliability and stability, while new capabilities mattered most for innovation. I recommended that AMD show buyers how its technical strengths translate into dependable, efficient products.'],
      ['Energy use and trust', 'I also compared sustainability reporting and energy use trends. Rising AI energy demand gave both companies a reason to make their efficiency and energy reporting easier to evaluate.']
    ]
  },
  {
    id: 'linkedin-growth', title: 'LinkedIn Growth & Engagement', short: 'LinkedIn Growth', group: 'Analytics', date: 'Aug 2024 – May 2025',
    summary: 'I rebuilt a dormant channel by testing post formats, timing, and audience targeting.',
    result: '+352%', label: 'reposts over the project period',
    print: '<b>Reposts rose 352%</b>, comments 240%, likes 112%, and impressions 53%.',
    tools: ['Content analytics', 'A/B-style testing', 'Peer interviews'],
    sections: [
      ['Rebuilding the channel', 'I studied how engagement changed over time and which formats drew a response. I paired comparisons of similar posts with peer interviews to understand how timing, topic, and format affected the audience.'],
      ['What changed', 'I adjusted the posting schedule, content mix, and audience targeting. Impressions rose 53%, likes rose 112%, and comments rose 240%. Reposts saw the largest change at 352%.']
    ]
  }
];
