// Corporate Middle Manager Simulator - Data Content Library

const NAMES = {
  first: ["Alex", "Jordan", "Taylor", "Morgan", "Sam", "Chris", "Pat", "Robin", "Jamie", "Casey", "Skyler", "Drew", "Devon", "Dana", "Kim", "Kelly", "Terry", "Shannon", "Tracy", "Jules"],
  last: ["Smith", "Johnson", "Williams", "Brown", "Jones", "Miller", "Davis", "Garcia", "Rodriguez", "Wilson", "Martinez", "Anderson", "Taylor", "Thomas", "Hernandez", "Moore", "Martin", "Jackson", "Thompson", "White"],
  quirks: [
    "Steals lunch from the office fridge.",
    "Sends Slack messages at 3:00 AM.",
    "Uses buzzwords like 'synergy' and 'paradigm shift' constantly.",
    "Falls asleep in meetings with eyes open.",
    "Obsessed with mechanical keyboards (very loud typing).",
    "Reply-alls to company-wide emails.",
    "Always complains about the temperature in the office.",
    "Spends 2 hours a day making artisanal coffee.",
    "Has a standing desk but only sits on an exercise ball.",
    "Claims they can code faster with their eyes closed."
  ]
};

const ROLES = [
  { title: "Lead Developer", baseCompetence: 75, baseSalary: 7500, baseDiscipline: 60 },
  { title: "Junior Coder", baseCompetence: 40, baseSalary: 4000, baseDiscipline: 70 },
  { title: "QA Specialist", baseCompetence: 65, baseSalary: 4500, baseDiscipline: 85 },
  { title: "UI/UX Designer", baseCompetence: 70, baseSalary: 6000, baseDiscipline: 65 },
  { title: "Marketing Lead", baseCompetence: 60, baseSalary: 5500, baseDiscipline: 55 },
  { title: "Product Owner", baseCompetence: 50, baseSalary: 7000, baseDiscipline: 50 },
  { title: "Data Analyst", baseCompetence: 80, baseSalary: 6500, baseDiscipline: 80 }
];

const INITIAL_EMPLOYEES = [
  {
    id: "emp_1",
    name: "Alex Miller",
    role: "Lead Developer",
    competence: 78,
    morale: 65,
    discipline: 80, // High means good behavior, low means disciplinary issues
    salary: 7800,
    quirk: "Sends Slack messages at 3:00 AM.",
    productivity: 75,
    burnout: 15,
    status: "Working",
    avatar: "👨‍💻"
  },
  {
    id: "emp_2",
    name: "Jordan Davis",
    role: "Junior Coder",
    competence: 45,
    morale: 80,
    discipline: 50, // Frequently late
    salary: 4200,
    quirk: "Falls asleep in meetings with eyes open.",
    productivity: 40,
    burnout: 5,
    status: "Working",
    avatar: "👩‍💻"
  },
  {
    id: "emp_3",
    name: "Taylor Jones",
    role: "UI/UX Designer",
    competence: 72,
    morale: 50,
    discipline: 90,
    salary: 6200,
    quirk: "Always complains about the temperature in the office.",
    productivity: 68,
    burnout: 30,
    status: "Working",
    avatar: "🎨"
  },
  {
    id: "emp_4",
    name: "Sam Garcia",
    role: "QA Specialist",
    competence: 60,
    morale: 70,
    discipline: 40, // Steals lunch
    salary: 4600,
    quirk: "Steals lunch from the office fridge.",
    productivity: 55,
    burnout: 10,
    status: "Working",
    avatar: "🕵️‍♂️"
  }
];

const OFFICE_EVENTS = [
  {
    id: "evt_lunch_thief",
    title: "The Fridge Caper",
    message: "A sandwich labeled 'Victoria's Lunch - DO NOT TOUCH' went missing. HR is launching an investigation.",
    affectedStat: "discipline",
    delta: -15,
    requiresAction: true,
    choices: [
      { text: "Accuse Jordan (the suspect)", moraleChange: -10, disciplineChange: 15, vptrustChange: 5 },
      { text: "Buy a fridge camera (-$300)", budgetChange: -300, disciplineChange: 20, vptrustChange: 10 },
      { text: "Ignore the issue", moraleChange: -5, disciplineChange: -10, vptrustChange: -5 }
    ]
  },
  {
    id: "evt_slack_venting",
    title: "Public Slack Rant",
    message: "One of your team members accidentally posted a meme making fun of the VP's new hairstyle in the general company Slack channel.",
    affectedStat: "morale",
    delta: -5,
    requiresAction: true,
    choices: [
      { text: "Publicly reprimand the culprit", moraleChange: -20, disciplineChange: 30, vptrustChange: 15 },
      { text: "Delete the post and pretend it never happened", moraleChange: 15, disciplineChange: -15, vptrustChange: -15 },
      { text: "Laugh and say 'Nice meme!'", moraleChange: 25, disciplineChange: -30, vptrustChange: -25 }
    ]
  },
  {
    id: "evt_coffee_machine",
    title: "Coffee Machine Explosion",
    message: "The commercial espresso machine in the breakroom exploded. The team is devastated. Productivity is plummeting due to lack of caffeine.",
    affectedStat: "productivity",
    delta: -25,
    requiresAction: true,
    choices: [
      { text: "Expedite repairs (-$1000)", budgetChange: -1000, moraleChange: 20, productivityChange: 25 },
      { text: "Tell them to buy their own coffee", moraleChange: -25, productivityChange: -10, vptrustChange: 5 },
      { text: "Organize a team tea-tasting activity instead", moraleChange: -10, productivityChange: -5 }
    ]
  }
];

const PRE_MADE_EMAILS = [
  {
    id: "mail_1",
    sender: "Victoria Vance (VP of Operations)",
    subject: "RE: Q3 Alignment & Execution Paradigms",
    body: "Hi team, I looked at the dashboard. Why is Project Apex still at 40% completion? I need this live by Friday. Let's make sure we are synergizing our outputs. I expect a full briefing in our meeting tomorrow. Do not disappoint me.\n\nBest,\nVictoria Vance\nVP of Operations | Synthetix Corp",
    time: "Monday 9:00 AM",
    read: false
  },
  {
    id: "mail_2",
    sender: "HR department",
    subject: "Urgent: Mandated Synergy Seminars",
    body: "Hello Managers,\n\nWe have noticed a drop in organizational compliance metrics. All managers must complete the 3-hour 'Extreme Cooperation and Synergy Alignment' training by Wednesday. Failure to comply will lead to a mark on your permanent record.\n\nBest,\nHuman Resources",
    time: "Monday 11:30 AM",
    read: false
  },
  {
    id: "mail_3",
    sender: "Taylor Jones",
    subject: "Fwd: Workstation Ergonomics Crisis",
    body: "Hey Boss, Jordan's keyboard is so loud I can't concentrate. It's some custom mechanical beast with 'blue clicky switches'. I literally hear it in my sleep. Can you please ask them to use a quiet keyboard? Or let me work from home. Thanks.",
    time: "Tuesday 10:15 AM",
    read: false
  }
];

window.NAMES = NAMES;
window.ROLES = ROLES;
window.INITIAL_EMPLOYEES = INITIAL_EMPLOYEES;
window.OFFICE_EVENTS = OFFICE_EVENTS;
window.PRE_MADE_EMAILS = PRE_MADE_EMAILS;
