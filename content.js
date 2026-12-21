/* =======================================================================
   PRAXIS SITE CONTENT
   This is the only file to edit when adding or changing content.
   Each entry sits between { and }, and entries are separated by commas.
   See README.md for step-by-step instructions.
   ======================================================================= */
window.PRAXIS = {

  /* Channel links. Leave a link empty and it stays hidden. */
  links: {
    youtube: 'https://www.youtube.com/@PraxisbyOakridge',
  },

  /* ---------------------------------------------------------------------
     TOPICS — how Shorts are grouped in the library, in this order.
     Each video names one with  topic: '...'.
     --------------------------------------------------------------------- */
  topics: [
    ['borrowing', 'Borrowing and credit'],
    ['earning',   'Earning and spending'],
    ['saving',    'Saving and banking'],
    ['investing', 'Investing'],
    ['prices',    'Prices and housing'],
    ['business',  'Running a business'],
  ],

  /* ---------------------------------------------------------------------
     SERIES AND COURSES — videos that belong together, in a set order.
     A video joins one with  series: '<id>'  and a  step  number.
     kind: 'course' (lessons, shown under Course in the menu) or 'series'.
     --------------------------------------------------------------------- */
  series: [
    {
      id: 'money-ladder',
      kind: 'course',
      title: 'Earn, Keep & Grow: The Money Ladder',
      blurb: 'From your first paycheque to your first investments: where your money goes, how to stop losing it, and how to make it grow. Short lessons of about 30 seconds each, on three rungs, each with a free one-page worksheet.',
      audience: 'For young adults in Canada and the US with a first or early job. No products and no picks: how the money works, and one move per lesson.',
      planned: 26,                     // videos in the finished course
      poster: { fig: '3', line: 'rungs: Earn, Keep, Grow', cols: 9, groups: [[['g', 4]], [['b', 8]], [['w', 9]]] },
      // The rungs, in order. A lesson joins one with  rung: 'earn'.
      rungs: [
        { id: 'earn', title: 'Earn', range: 'Lessons 1 to 4',   covers: 'Your pay stub, tax brackets, tax refunds and the employer match.' },
        { id: 'keep', title: 'Keep', range: 'Lessons 5 to 12',  covers: 'Saving automatically, an emergency cushion, where to keep cash, credit cards without interest, credit scores, bank fees, buy now pay later, and debt.' },
        { id: 'grow', title: 'Grow', range: 'Lessons 13 to 21', covers: 'Compounding, inflation, stocks, ETFs, investing every payday, market drops, dividends, reinvesting and fees.' },
      ],
      fine: 'Educational only, not financial advice. Examples are illustrative; rules, rates and products vary by country and change over time.',
    },
    {
      id: 'vending-machines',
      kind: 'series',
      title: 'Vending Machines, Explained',
      blurb: 'The full story of a vending machine business, one step at a time: the math to run first, landing a spot, and making it sell. The Shorts go with the film.',
      film: 'l003',                    // the long-form video the series belongs to
    },
  ],

  /* ---------------------------------------------------------------------
     VIDEOS — the library. Order doesn't matter; videos are sorted by date.
     To release one: status 'published', a date, and its YouTube ID (the
     letters after  watch?v=  or  shorts/  in the video's address).
     format: 'long' is a film, 'short' is a Short.
     --------------------------------------------------------------------- */
  videos: [

    /* ----- Films ----- */
    {
      id: 'l003',
      title: 'How to build and grow a vending machine business',
      format: 'long',
      status: 'published',
      date: '2026-11-27',
      youtube: 'HiAUCtSxsF4',
      length: '18:33',
      topic: 'business',
      summary: 'A vending machine is pitched as money while you sleep. This film follows every coin from the slot to what’s actually left. Follow Sam from a late-night hype video to his first machine, the gym that said yes, the mall that said no, and five machines across the city. Every step down the income statement takes its slice: sales tax, stock, shrink, the location’s cut, card fees, his own time, a machine that wears out, the loan and income tax.',
      takeaway: 'Two years, five machines, one income statement. Here’s where the money goes.',
      fine: 'Sam is a composite character, built from the experiences of 14 vending operators, including people who quit or lost money. Sam is not a real person.',
    },
    {
      id: 'l002',
      title: 'How to grow your money to $1,000,000',
      format: 'long',
      status: 'published',
      date: '2026-11-18',
      youtube: '1De5oRQtirM',
      length: '4:46',
      topic: 'investing',
      summary: 'After the bills, this is what’s left. It doesn’t look like much, but this is where a million starts. Pay yourself first, let compound interest do the heavy lifting, and keep going long enough that one year of growth outgrows everything you put in that year. Along the way: value investing, dividends, ETFs and mutual funds, bonds, buying property with friends, and the three things that decide how it all ends.',
      takeaway: 'You don’t have to put in a million to end with a million.',
    },
    {
      id: 'l001',
      title: 'How banks profit when you’re broke',
      format: 'long',
      status: 'published',
      date: '2026-10-22',
      youtube: 'Y_6ziJl_Hgo',
      length: '8:07',
      topic: 'saving',
      summary: 'You don’t have enough money to pay a bill. Then the bank fees arrive, and being short on money costs you even more. This film follows a failed payment through the financial system: what happens when a payment bounces, why banks sometimes charge NSF fees, the difference between returned payments, declined payments and overdrafts, how credit card interest and grace periods work, and why bank revenue isn’t necessarily bank profit.',
      tool: { page: 'calculator', label: 'Explore borrowing costs' },
    },

    /* ----- Course: Earn, Keep & Grow: The Money Ladder ----- */
    {
      id: 'ladder-01', series: 'money-ladder', rung: 'earn', step: 1, label: 'Lesson 1',
      title: 'Your first paycheque, explained',
      format: 'short', status: 'published', date: '2026-12-11', youtube: 'Arl3lsiC-Ec',
      summary: 'Your salary isn’t your paycheque. Here’s where the difference goes.',
      fine: 'Canada: the programs are mainly CPP (QPP in Quebec) and EI. US: Social Security and Medicare.',
      worksheet: 'https://drive.google.com/file/d/13nkgPiYnCjHFhjW943NpRLYyiqkKXt38/view',
    },
    {
      id: 'ladder-02', series: 'money-ladder', rung: 'earn', step: 2, label: 'Lesson 2',
      title: 'Tax brackets, explained like you’re 5',
      format: 'short', status: 'published', date: '2026-12-11', youtube: 'xpiJZz-yfTo',
      summary: 'Why a raise can’t shrink your take-home pay.',
      worksheet: 'https://drive.google.com/file/d/1v_-FCZaue0PRdA7fC9brpO5ISSwwTg-n/view',
    },
    {
      id: 'ladder-03', series: 'money-ladder', rung: 'earn', step: 3, label: 'Lesson 3',
      title: 'Your tax refund isn’t a bonus',
      format: 'short', status: 'published', date: '2026-12-11', youtube: 'Op8Jm1PZIbo',
      summary: 'A big refund is your own pay, handed back late with no interest.',
      fine: 'To check withholding: the W-4 in the US; the TD1 (and form T1213 for things like RRSP contributions) in Canada.',
      worksheet: 'https://drive.google.com/file/d/1WYP7-i-tX3zqMsGkJ69dhYDpoR8zo0O7/view',
    },
    {
      id: 'ladder-04', series: 'money-ladder', rung: 'earn', step: 4, label: 'Lesson 4',
      title: 'The employer match you might be skipping',
      format: 'short', status: 'published', date: '2026-12-14', youtube: 'J3bT_0lbUuQ',
      summary: 'Some jobs add to your savings, but only if you save too.',
      fine: 'Canada: a group RRSP, DPSP or pension plan. US: a 401(k) or 403(b). Ask HR or check your benefits booklet. Some plans have vesting rules.',
      worksheet: 'https://drive.google.com/file/d/1OCj35u4vbomEUIOH7pzrzpuxxxt0mFWl/view',
    },
    {
      id: 'ladder-r1', series: 'money-ladder', rung: 'earn', step: 5, label: 'Review 1',
      title: 'Four paycheque myths, busted',
      format: 'short', status: 'published', date: '2026-12-11', youtube: 'm5d7-uBfwcs',
      summary: 'Four things people get wrong about their paycheque. A review of lessons 1 to 4.',
      worksheet: 'https://drive.google.com/file/d/1kWanPq3__bxuNQNnXtmpi2QELdNGiQbk/view',
    },
    {
      id: 'ladder-05', series: 'money-ladder', rung: 'keep', step: 6, label: 'Lesson 5',
      title: 'Pay yourself first, automatically',
      format: 'short', status: 'published', date: '2026-12-17', youtube: 'ci9Nxj3IOl4',
      summary: 'You don’t need a budget to save. You need a different order.',
      fine: 'Set the transfer for the day after pay arrives so it can’t overdraw you.',
      worksheet: 'https://drive.google.com/file/d/1904RhAe1_NYo-plNzwZeS7TgPkq8Gbct/view',
    },
    {
      id: 'ladder-06', series: 'money-ladder', rung: 'keep', step: 7, label: 'Lesson 6',
      title: 'Your emergency cushion',
      format: 'short', status: 'published', date: '2026-12-17', youtube: 'e5QoAp1xAYA',
      summary: 'A surprise bill can cost you twice: the bill, and how you pay it.',
      fine: 'A common guideline is three to six months of must-pay costs; less steady income may need more.',
      worksheet: 'https://drive.google.com/file/d/1UggPtIgRglnzD6EEUxKPAWvKjHOld9Mr/view',
    },
    {
      id: 'ladder-07', series: 'money-ladder', rung: 'keep', step: 8, label: 'Lesson 7',
      title: 'Where to keep cash, and the fine print',
      format: 'short', status: 'published', date: '2026-12-17', youtube: 'MqOgXMgKP4Y',
      summary: 'Two savings accounts can pay very different interest, and the big rate might not last.',
      worksheet: 'https://drive.google.com/file/d/1SCqW6i61A5BSEJAd02pvEnyQZ4cr-Zz5/view',
    },
    {
      id: 'ladder-08', series: 'money-ladder', rung: 'keep', step: 9, label: 'Lesson 8',
      title: 'How to use a credit card without paying interest',
      format: 'short', status: 'published', date: '2026-12-17', youtube: '-_Xnt5fNUCs',
      summary: 'Pay the full statement balance by the due date and, on most cards, purchases cost no interest.',
      fine: 'Cash advances and some balance transfers are charged interest right away; terms vary by card and country.',
      worksheet: 'https://drive.google.com/file/d/19G9IHLBF4_c1EBBIzMwKKg8L5I_allKL/view',
    },
    {
      id: 'ladder-r2', series: 'money-ladder', rung: 'keep', step: 10, label: 'Review 2',
      title: 'Four saving myths, busted',
      format: 'short', status: 'published', date: '2026-12-17', youtube: 'go5UpNoVsiA',
      summary: 'Four things people get wrong about saving. A review of lessons 5 to 8.',
      worksheet: 'https://drive.google.com/file/d/1muFM4BW4LBqJjEQdoGE05fwfagIz-REJ/view',
    },

    /* ----- Series: Vending Machines, Explained ----- */
    {
      id: 'vending-1', series: 'vending-machines', step: 1, label: 'Part 1',
      title: 'Before you start a vending machine business, do this math',
      format: 'short', status: 'published', date: '2026-11-27', youtube: 'hXK69qDDJxc', topic: 'business',
      summary: 'Count the people, then the costs. Here’s the math to run before you buy a vending machine.',
    },
    {
      id: 'vending-2', series: 'vending-machines', step: 2, label: 'Part 2',
      title: 'How to get your vending machine into a business',
      format: 'short', status: 'published', date: '2026-11-30', youtube: 'rKz3CJixYBU', topic: 'business',
      summary: 'Start small, never run empty, and build a name.',
    },
    {
      id: 'vending-3', series: 'vending-machines', step: 3, label: 'Part 3',
      title: 'How to make your vending machine sell more',
      format: 'short', status: 'published', date: '2026-11-30', youtube: 'Ac0l9zNgAnI', topic: 'business',
      summary: 'Best sellers up top, keep the chips, and add a card reader so no one walks away for forgetting coins.',
    },

    /* ----- Shorts ----- */
    {
      id: 'etfs',
      title: 'How to own hundreds of companies at once',
      format: 'short', status: 'published', date: '2026-12-02', youtube: '3epnZkCJlpA', topic: 'investing',
      summary: 'One share of an ETF gives you a piece of each. An ETF (exchange-traded fund) holds many investments in one fund and trades like a stock.',
      fine: 'This video covers broad stock ETFs. Holdings and yearly fees vary by fund; a narrow fund with few companies is less diversified; some ETFs reinvest dividends instead of paying them out. ETFs can lose value.',
    },
    {
      id: 'dividends',
      title: 'How dividends make you money on autopilot',
      format: 'short', status: 'published', date: '2026-11-13', youtube: 'timzBGE397c', topic: 'investing',
      summary: 'A dividend is a cash payout some companies make to their shareholders. Reinvest it, and it buys a little more of the same stock. That new piece pays its own dividends, so the next payout is a little bigger.',
    },
    {
      id: 'bonds',
      title: 'How to make passive income with bonds',
      format: 'short', status: 'published', date: '2026-11-10', youtube: '8TVzmUSZMIA', topic: 'investing',
      summary: 'With a bond, you lend money to a business or a government and get paid interest until they pay you back.',
    },
    {
      id: 'record-profits',
      title: 'Why stocks can fall after record profits',
      format: 'short', status: 'published', date: '2026-11-06', youtube: '_Gu8burx_Lo', topic: 'investing',
      summary: 'Expectations help explain it. Investors already expected a strong year. Then the company reported record profits, but also said customers were delaying orders. Buyers and sellers revised what they were willing to pay.',
      fine: 'Northstar is a fictional company. This is one possible explanation, not a rule for every price move.',
    },
    {
      id: 'buying-stock',
      title: 'What happens when you buy stock?',
      format: 'short', status: 'published', date: '2026-11-06', youtube: '_h63u8jh5-A', topic: 'investing',
      summary: 'When you buy a stock, where does your money go? And why can the price fall even when the company is doing well?',
      fine: 'Northstar is a fictional company.',
    },
    {
      id: 'spend-a-dollar',
      title: 'You need $1.50 to spend $1',
      format: 'short', status: 'published', date: '2026-11-03', youtube: 'mfHF6SImYT0', topic: 'earning',
    },
    {
      id: 'savings-trap',
      title: 'The hidden trap in your savings account',
      format: 'short', status: 'published', date: '2026-11-02', youtube: '9r-cqRQZaTQ', topic: 'saving',
      summary: 'Your bank balance went up, but it buys less than last year. When prices rise faster than your savings interest, you fall behind without spending a cent.',
    },
    {
      id: 'short-selling',
      title: 'Short selling: how to sell stock you don’t own',
      format: 'short', status: 'published', date: '2026-10-30', youtube: 'liafgui7lU0', topic: 'investing',
      summary: 'You borrow shares through your broker, sell them right away, and hope to buy them back later at a lower price. If the price falls, you keep the difference. If it rises, you lose money, and because there’s no limit to how high a stock can go, the possible loss is unlimited.',
    },
    {
      id: 'bank-lending',
      title: 'Banks don’t lend you existing money',
      format: 'short', status: 'published', date: '2026-10-24', youtube: 'opPbZTek1sk', topic: 'saving',
      summary: 'When banks approve loans, they can create new deposits rather than simply transferring existing savings. But creating money isn’t the same as making a profit. Follow one $100,000 loan to see how.',
      film: 'l001',
    },
    {
      id: 'debt-avalanche',
      title: 'Debt avalanche: pay off debt faster without earning more',
      format: 'short', status: 'published', date: '2026-10-23', youtube: 'aNwm2ZJ0gZs', topic: 'borrowing',
      tool: { page: 'calculator', label: 'Run your own payoff' },
    },
    {
      id: 'house-prices',
      title: 'Why houses cost more even when you earn more',
      format: 'short', status: 'published', date: '2026-10-19', youtube: 'Jljk5yMsUK4', topic: 'prices',
      summary: 'When there are more buyers than homes, higher incomes can push prices up instead of making homes affordable. Building more depends on land, workers, permits, infrastructure and government decisions.',
    },
    {
      id: 'credit-utilization',
      title: 'Why your credit score drops when you pay on time',
      format: 'short', status: 'published', date: '2026-10-13', youtube: '9qHivQhgQdQ', topic: 'borrowing',
      summary: 'Your payment history isn’t the only factor that matters. How much of your available credit you’re using can also influence your score.',
      fine: 'Credit scoring models vary, and no single utilization percentage guarantees a particular score.',
    },
    {
      id: 's003',
      title: 'Why a lower mortgage payment can cost more in the long run',
      format: 'short', status: 'published', date: '2026-10-07', youtube: 'x0AhRey3MJA', topic: 'borrowing',
      poster: { fig: '30', line: 'years instead of 20', cols: 10, groups: [[['o', 30]]] },
      summary: 'Your broker recommends 30 years instead of 20. Borrowing $300,000 at 5%, that drops the payment from about $1,971 a month to $1,601, which frees up $370 every month. But you pay the debt down more slowly, and the bank collects interest for longer.',
      takeaway: 'Saving $370 a month cost about $103,000 more in interest.',
      numbers: [
        ['Borrowed', '$300,000'],
        ['Interest rate', '5%'],
        ['Payment over 20 years', 'about $1,971 a month'],
        ['Payment over 30 years', 'about $1,601 a month'],
        ['Monthly difference', 'about $370'],
        ['Extra interest over 30 years', 'about $103,000'],
      ],
      fine: 'Canadian dollars. 5% a year compounded twice a year, the same rate at every renewal, regular monthly payments, and no extra payments or fees.',
      source: { label: 'Financial Consumer Agency of Canada: mortgage relief options', url: 'https://www.canada.ca/en/financial-consumer-agency/services/mortgages/relief-options.html' },
      tool: { page: 'calculator', label: 'Run your own mortgage' },
    },
    {
      id: 's002',
      title: 'Why can someone with a high income still be broke?',
      format: 'short', status: 'published', date: '2026-10-03', youtube: 'YshfuNpGaHg', topic: 'earning',
      poster: { fig: '$0', line: 'left at month end', cols: 10, groups: [[['g', 20]], [['w', 20]]] },
      summary: 'You get a big promotion. You make more, so you spend more: the nicer car, the bigger place, the better restaurants. None of it looks like a problem on its own, because you can afford it. But if your spending rises every time your income does, you end up right back where you started.',
      takeaway: 'If you spend everything you make, it doesn’t matter how high your income is. You can still end the month with nothing left.',
    },
    {
      id: 's001',
      title: 'Why is 8% interest high?',
      format: 'short', status: 'published', date: '2026-10-02', youtube: '8nA2nhqRGaE', topic: 'borrowing',
      poster: { fig: '8%', line: 'became 25% more', cols: 10, groups: [[['b', 8]], [['g', 25]]] },
      summary: 'You borrow $100,000 at 8% to open your business. For the first year you only pay the interest, about $667 a month. A year in, you check your balance and you still owe $100,000. Then the real payments start: about $2,441 a month for four years, each one finally chipping away at the debt.',
      takeaway: '8% interest made you pay back 25% more than you borrowed.',
      numbers: [
        ['Borrowed', '$100,000'],
        ['Interest rate', '8% a year'],
        ['Year 1, interest only', 'about $667 a month'],
        ['Years 2 to 5', 'about $2,441 a month'],
        ['Interest paid', 'about $25,182'],
        ['Paid back in total', 'about $125,182'],
      ],
      tool: { page: 'calculator', label: 'Run your own loan' },
    },
  ],

  /* ---------------------------------------------------------------------
     INTERACTIVE PIECES — paced animations, simulators.
     Put the piece's HTML file in pieces/ and add an entry here.
     --------------------------------------------------------------------- */
  interactives: [
    {
      id: 'pa001',
      title: 'Why is everything so expensive?',
      blurb: 'A higher price is an outcome, not an explanation. Move through a model at your own speed: a loaf of bread, the chain that makes it, and what happens to the price when something changes.',
      file: 'pieces/pa001.html',
      status: 'published',
      date: '2026-10-08',
      poster: { fig: '$3.40', line: 'It used to be $3.00', cols: 14, groups: [[['g', 6], ['o', 1]]] },
    },
    {
      // Interactive lesson #2. Permanent ID not yet registered: keep this
      // descriptive id until it is, then rename the file and id together.
      id: 'insurance-types',
      title: 'When the paycheque stops, what does insurance actually pay?',
      blurb: 'Follow one household through a sudden loss, and see which kinds of insurance respond, which don’t, and why the terms decide.',
      file: 'pieces/insurance-types.html',
      status: 'published',
      date: '2026-10-13',
      poster: { fig: '$50,000', line: 'a year of income, gone', cols: 14, groups: [[['g', 4], ['o', 10]]] },
    },
    {
      // Simulation. Permanent ID not yet registered: keep this descriptive
      // id until it is, then rename the file and id together.
      id: 'budget-simulator',
      title: 'Can you survive the ups and downs of the year?',
      blurb: 'Manage your finances, make decisions that could come back months from now, and see if you can survive the year.',
      file: 'pieces/financial-life-simulation.html',
      status: 'published',
      date: '2026-10-26',
      poster: { fig: '$1800/month', line: 'Best of luck', cols: 14, groups: [[['g', 4], ['o', 10]]] },
    },
  ],

  /* ---------------------------------------------------------------------
     TOOLS — each one gets its own link in the top menu.
     --------------------------------------------------------------------- */
  tools: [
    {
      id: 'calculator',
      label: 'Calculator',
      file: 'pieces/calculator.html',
      hideInside: '.brand',            // parts of the tool to hide when it runs inside the site
      heading: 'Then run your own numbers',
      blurb: 'The calculator shows where every payment goes: what pays down the amount you borrowed, and what goes to interest.',
      features: [
        ['Loan', 'What a fixed-rate loan costs you, payment by payment.'],
        ['Mortgage', 'Your payment, what you still owe when the term ends, and the interest along the way.'],
        ['Savings', 'How regular deposits grow, and how much of the total is interest.'],
        ['Debt payoff', 'How long a fixed payment takes to clear a balance, and what paying extra saves.'],
        ['Compare rates', 'The same loan at two interest rates, side by side.'],
      ],
    },
  ],

  /* ---------------------------------------------------------------------
     EXTRA PAGES — any other page. Put its HTML file in pieces/ and add
     e.g.  { id: 'about', label: 'About', file: 'pieces/about.html' },
     --------------------------------------------------------------------- */
  pages: [
  ],
};
