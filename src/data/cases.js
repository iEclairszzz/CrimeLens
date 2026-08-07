export const cases = [
  {
    id: 1,
    title: "Cyber Fraud Syndicate",
    caseId: "CR-2026-8891",

    registrationDate: "12 Jul 2026",
    registrationTime: "14:21",

    status: "Active",
    priority: "Critical",
    category: "Cybercrime",

    assignedPersonnel: {
      leadDetective: "Alex Morgan",
      department: "Mumbai Cyber Cell",
      collaboratingUnits: [
        "Pune Cyber Division",
        "Maharashtra CERT",
        "CERT-In",
      ],
    },

    summary:
      "Investigation into a coordinated phishing syndicate targeting online banking customers across western India. The group is suspected of operating fake banking portals, collecting customer credentials, and laundering stolen funds through cryptocurrency exchanges.",

    statistics: {
      suspects: 8,
      evidence: 37,
      witnesses: 12,
      locations: 9,
      documents: 64,
    },

    recentActivity: [
      {
        time: "Today • 10:42",
        action: "Digital evidence uploaded",
        description:
          "Bank server logs and phishing domain records were added.",
      },
      {
        time: "Yesterday • 16:15",
        action: "Witness Interview",
        description:
          "Interview completed with the primary complainant.",
      },
      {
        time: "2 Days Ago",
        action: "Search Warrant Approved",
        description:
          "Judicial approval received for device seizure.",
      },
      {
        time: "12 Jul 2026",
        action: "Case Registered",
        description:
          "Investigation officially initiated.",
      },
    ],

    notes:
      "Primary suspects appear to coordinate through encrypted messaging platforms. Financial analysis suggests links with two previously investigated phishing groups.",
      timeline: [
  {
    id: 1,
    type: "Case",
    title: "Case Registered",
    description: "Investigation officially initiated after receiving multiple complaints.",
    officer: "Alex Morgan",
    date: "12 Jul 2026",
    time: "14:21",
  },
  {
    id: 2,
    type: "Evidence",
    title: "Server Logs Collected",
    description: "Hosting provider submitted authentication logs.",
    officer: "James Wilson",
    date: "13 Jul 2026",
    time: "11:05",
  },
  {
    id: 3,
    type: "Interview",
    title: "Victim Interview",
    description: "Primary complainant interviewed regarding fraudulent transactions.",
    officer: "Sarah Patel",
    date: "14 Jul 2026",
    time: "16:40",
  },
  {
    id: 4,
    type: "Forensics",
    title: "Phone Analysis",
    description: "Digital forensic extraction completed.",
    officer: "Digital Lab",
    date: "17 Jul 2026",
    time: "10:10",
  },
  {
    id: 5,
    type: "Arrest",
    title: "Primary Suspect Apprehended",
    description: "Suspect detained during coordinated raid.",
    officer: "Mumbai Cyber Cell",
    date: "18 Jul 2026",
    time: "06:35",
  },
], //timeline ends
  suspects: [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Primary Suspect",
    risk: "High",
    status: "Wanted",
    aliases: ["R. Sharma", "GhostFox"],
    evidenceLinked: 12,
    lastUpdated: "18 Jul 2026 • 09:35",
  },
  {
    id: 2,
    name: "Ankit Mehra",
    role: "Associate",
    risk: "Medium",
    status: "Under Surveillance",
    aliases: ["AK"],
    evidenceLinked: 5,
    lastUpdated: "17 Jul 2026 • 18:10",
  },
],
  evidence: [
  {
  id: 1,
  evidenceId: "EV-001",

  title: "Bank Transaction Logs",

  type: "Document",

  category: "Financial Records",

  uploadedBy: "Alex Morgan",

  dateAdded: "18 Jul 2026 • 11:25",

  status: "Collected",

  chainOfCustody: [
    {
      holder: "Alex Morgan",
      action: "Collected",
      date: "18 Jul 2026 • 11:25",
    },
    {
      holder: "Digital Forensics Lab",
      action: "Transferred",
      date: "18 Jul 2026 • 15:50",
    },
  ],
}
],
  },

  {
    id: 2,
    title: "Operation Black Ledger",
    caseId: "CR-2026-8910",

    registrationDate: "18 Jul 2026",
    registrationTime: "09:10",

    status: "Pending",
    priority: "High",
    category: "Financial Fraud",

    assignedPersonnel: {
      leadDetective: "Alex Morgan",
      department: "Economic Offences Wing",
      collaboratingUnits: [
        "Enforcement Directorate",
        "Income Tax Department",
      ],
    },

    summary:
      "Money laundering investigation involving shell companies and suspicious international fund transfers.",
      statistics: {
      suspects: 8,
      evidence: 37,
      witnesses: 12,
      locations: 9,
      documents: 64,
    },

    recentActivity: [
      {
        time: "Today • 10:42",
        action: "Digital evidence uploaded",
        description:
          "Bank server logs and phishing domain records were added.",
      },
      {
        time: "Yesterday • 16:15",
        action: "Witness Interview",
        description:
          "Interview completed with the primary complainant.",
      },
      {
        time: "2 Days Ago",
        action: "Search Warrant Approved",
        description:
          "Judicial approval received for device seizure.",
      },
      {
        time: "12 Jul 2026",
        action: "Case Registered",
        description:
          "Investigation officially initiated.",
      },
    ],

    notes:
      "Primary suspects appear to coordinate through encrypted messaging platforms. Financial analysis suggests links with two previously investigated phishing groups.",
  },

  {
    id: 3,
    title: "Dark Web Marketplace",
    caseId: "CR-2026-8937",

    registrationDate: "22 Jul 2026",
    registrationTime: "18:35",

    status: "Active",
    priority: "Critical",
    category: "Cybercrime",

    assignedPersonnel: {
      leadDetective: "Alex Morgan",
      department: "National Cyber Crime Unit",
      collaboratingUnits: [
        "CERT-In",
        "Interpol",
        "Delhi Cyber Cell",
      ],
    },

    summary:
      "Tracking an underground marketplace used for selling stolen credentials and illegal digital goods.",
      statistics: {
      suspects: 8,
      evidence: 37,
      witnesses: 12,
      locations: 9,
      documents: 64,
    },

    recentActivity: [
      {
        time: "Today • 10:42",
        action: "Digital evidence uploaded",
        description:
          "Bank server logs and phishing domain records were added.",
      },
      {
        time: "Yesterday • 16:15",
        action: "Witness Interview",
        description:
          "Interview completed with the primary complainant.",
      },
      {
        time: "2 Days Ago",
        action: "Search Warrant Approved",
        description:
          "Judicial approval received for device seizure.",
      },
      {
        time: "12 Jul 2026",
        action: "Case Registered",
        description:
          "Investigation officially initiated.",
      },
    ],

    notes:
      "Primary suspects appear to coordinate through encrypted messaging platforms. Financial analysis suggests links with two previously investigated phishing groups.",
  },

  {
    id: 4,
    title: "Operation Safe Haven",
    caseId: "CR-2026-8965",

    registrationDate: "30 Jul 2026",
    registrationTime: "11:50",

    status: "New",
    priority: "High",
    category: "Human Trafficking",

    assignedPersonnel: {
      leadDetective: "Alex Morgan",
      department: "Anti Human Trafficking Unit",
      collaboratingUnits: [
        "NIA",
        "Mumbai Crime Branch",
        "Railway Protection Force",
      ],
    },

    summary:
      "Cross-state investigation into a suspected human trafficking network operating through transportation hubs.",
      statistics: {
      suspects: 8,
      evidence: 37,
      witnesses: 12,
      locations: 9,
      documents: 64,
    },

    recentActivity: [
      {
        time: "Today • 10:42",
        action: "Digital evidence uploaded",
        description:
          "Bank server logs and phishing domain records were added.",
      },
      {
        time: "Yesterday • 16:15",
        action: "Witness Interview",
        description:
          "Interview completed with the primary complainant.",
      },
      {
        time: "2 Days Ago",
        action: "Search Warrant Approved",
        description:
          "Judicial approval received for device seizure.",
      },
      {
        time: "12 Jul 2026",
        action: "Case Registered",
        description:
          "Investigation officially initiated.",
      },
    ],

    notes:
      "Primary suspects appear to coordinate through encrypted messaging platforms. Financial analysis suggests links with two previously investigated phishing groups.",
  
  },

  {
    id: 5,
    title: "Red Horizon Homicide",
    caseId: "CR-2026-8994",

    registrationDate: "03 Aug 2026",
    registrationTime: "08:15",

    status: "Active",
    priority: "High",
    category: "Homicide",

    assignedPersonnel: {
      leadDetective: "Alex Morgan",
      department: "Homicide Division",
      collaboratingUnits: [
        "Forensic Science Laboratory",
        "Mumbai Police",
      ],
    },

    summary:
      "Investigation into the murder of a corporate executive with multiple suspects and conflicting witness statements.",
      statistics: {
      suspects: 8,
      evidence: 37,
      witnesses: 12,
      locations: 9,
      documents: 64,
    },

    recentActivity: [
      {
        time: "Today • 10:42",
        action: "Digital evidence uploaded",
        description:
          "Bank server logs and phishing domain records were added.",
      },
      {
        time: "Yesterday • 16:15",
        action: "Witness Interview",
        description:
          "Interview completed with the primary complainant.",
      },
      {
        time: "2 Days Ago",
        action: "Search Warrant Approved",
        description:
          "Judicial approval received for device seizure.",
      },
      {
        time: "12 Jul 2026",
        action: "Case Registered",
        description:
          "Investigation officially initiated.",
      },
    ],

    notes:
      "Primary suspects appear to coordinate through encrypted messaging platforms. Financial analysis suggests links with two previously investigated phishing groups.",
  
  },

  {
    id: 6,
    title: "Project Iron Route",
    caseId: "CR-2026-9022",

    registrationDate: "05 Aug 2026",
    registrationTime: "20:45",

    status: "Closed",
    priority: "Medium",
    category: "Illegal Arms Trafficking",

    assignedPersonnel: {
      leadDetective: "Alex Morgan",
      department: "Crime Branch",
      collaboratingUnits: [
        "Border Security Force",
        "NIA",
        "Customs Intelligence",
      ],
    },

    summary:
      "Illegal firearms trafficking case successfully concluded after coordinated interstate raids.",
      statistics: {
      suspects: 8,
      evidence: 37,
      witnesses: 12,
      locations: 9,
      documents: 64,
    },

    recentActivity: [
      {
        time: "Today • 10:42",
        action: "Digital evidence uploaded",
        description:
          "Bank server logs and phishing domain records were added.",
      },
      {
        time: "Yesterday • 16:15",
        action: "Witness Interview",
        description:
          "Interview completed with the primary complainant.",
      },
      {
        time: "2 Days Ago",
        action: "Search Warrant Approved",
        description:
          "Judicial approval received for device seizure.",
      },
      {
        time: "12 Jul 2026",
        action: "Case Registered",
        description:
          "Investigation officially initiated.",
      },
    ],

    notes:
      "Primary suspects appear to coordinate through encrypted messaging platforms. Financial analysis suggests links with two previously investigated phishing groups.",
  
  },

  {
    id: 7,
    title: "Silent Signal",
    caseId: "CR-2026-9041",

    registrationDate: "08 Aug 2026",
    registrationTime: "13:05",

    status: "Pending",
    priority: "Medium",
    category: "Missing Person",

    assignedPersonnel: {
      leadDetective: "Alex Morgan",
      department: "Missing Persons Bureau",
      collaboratingUnits: [
        "Pune Police",
        "Mumbai Police",
        "NGO Coordination Cell",
      ],
    },

    summary:
      "Investigation into the disappearance of a software engineer whose digital activity abruptly ceased.",
      statistics: {
      suspects: 8,
      evidence: 37,
      witnesses: 12,
      locations: 9,
      documents: 64,
    },

    recentActivity: [
      {
        time: "Today • 10:42",
        action: "Digital evidence uploaded",
        description:
          "Bank server logs and phishing domain records were added.",
      },
      {
        time: "Yesterday • 16:15",
        action: "Witness Interview",
        description:
          "Interview completed with the primary complainant.",
      },
      {
        time: "2 Days Ago",
        action: "Search Warrant Approved",
        description:
          "Judicial approval received for device seizure.",
      },
      {
        time: "12 Jul 2026",
        action: "Case Registered",
        description:
          "Investigation officially initiated.",
      },
    ],

    notes:
      "Primary suspects appear to coordinate through encrypted messaging platforms. Financial analysis suggests links with two previously investigated phishing groups.",
  
  },
];