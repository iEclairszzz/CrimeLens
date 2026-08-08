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
      time: "Today • 09:35",
      action: "Financial Records Added",
      description:
        "Transaction records from three suspected shell companies were added to the case file.",
    },
    {
      time: "Yesterday • 15:20",
      action: "Bank Statement Received",
      description:
        "International transaction statements were received from the partner financial institution.",
    },
    {
      time: "2 Days Ago • 11:45",
      action: "Company Records Seized",
      description:
        "Corporate registration and accounting records were collected from a suspected front company.",
    },
    {
      time: "18 Jul 2026 • 09:10",
      action: "Case Registered",
      description:
        "Investigation officially initiated following a financial intelligence report.",
    },
  ],

  notes:
    "Initial financial analysis indicates that multiple shell companies may have been used to layer funds before transferring them through overseas accounts. Investigators are examining common directors, registered addresses, and recurring transaction patterns between the entities.",

  timeline: [
    {
      id: 1,
      type: "Case",
      title: "Case Registered",
      description:
        "Investigation officially initiated following a financial intelligence report concerning suspicious fund transfers.",
      officer: "Alex Morgan",
      date: "18 Jul 2026",
      time: "09:10",
    },
    {
      id: 2,
      type: "Financial",
      title: "Suspicious Transactions Identified",
      description:
        "Financial analysts identified a series of high-value transfers involving newly established companies.",
      officer: "Priya Nair",
      date: "19 Jul 2026",
      time: "14:35",
    },
    {
      id: 3,
      type: "Investigation",
      title: "Shell Company Network Mapped",
      description:
        "Investigators identified common directors and registered addresses connecting several companies under review.",
      officer: "Alex Morgan",
      date: "22 Jul 2026",
      time: "10:20",
    },
    {
      id: 4,
      type: "Evidence",
      title: "Corporate Records Collected",
      description:
        "Company registration documents, invoices, and accounting records were obtained for forensic examination.",
      officer: "Economic Offences Wing",
      date: "25 Jul 2026",
      time: "16:15",
    },
    {
      id: 5,
      type: "Financial",
      title: "International Transfers Flagged",
      description:
        "Multiple international transfers were identified between accounts associated with the suspected network.",
      officer: "Enforcement Directorate",
      date: "29 Jul 2026",
      time: "12:40",
    },
    {
      id: 6,
      type: "Interview",
      title: "Company Director Interviewed",
      description:
        "A director associated with one of the suspected shell companies was interviewed regarding company operations and transactions.",
      officer: "Sarah Patel",
      date: "2 Aug 2026",
      time: "11:30",
    },
    {
      id: 7,
      type: "Forensics",
      title: "Financial Data Analysis Completed",
      description:
        "Investigators completed an initial analysis of transaction records and identified additional accounts requiring investigation.",
      officer: "Financial Analysis Unit",
      date: "6 Aug 2026",
      time: "17:05",
    },
  ],

  suspects: [
    {
      id: 1,
      name: "Vikram Malhotra",
      role: "Primary Suspect",
      risk: "High",
      status: "Under Investigation",
      aliases: ["V. Malhotra"],
      evidenceLinked: 14,
      lastUpdated: "6 Aug 2026 • 17:20",
    },
    {
      id: 2,
      name: "Neha Kapoor",
      role: "Company Director",
      risk: "High",
      status: "Under Investigation",
      aliases: ["N. Kapoor"],
      evidenceLinked: 9,
      lastUpdated: "5 Aug 2026 • 14:45",
    },
    {
      id: 3,
      name: "Rohan Mehta",
      role: "Financial Associate",
      risk: "Medium",
      status: "Under Surveillance",
      aliases: ["RM"],
      evidenceLinked: 7,
      lastUpdated: "4 Aug 2026 • 18:10",
    },
    {
      id: 4,
      name: "Sameer Khanna",
      role: "Shell Company Representative",
      risk: "Medium",
      status: "Questioned",
      aliases: ["S. Khanna"],
      evidenceLinked: 5,
      lastUpdated: "2 Aug 2026 • 16:30",
    },
  ],

  evidence: [
    {
      id: 1,
      evidenceId: "EV-021",

      title: "International Transaction Records",

      type: "Document",

      category: "Financial Records",

      uploadedBy: "Alex Morgan",

      dateAdded: "29 Jul 2026 • 13:15",

      status: "Collected",

      chainOfCustody: [
        {
          holder: "Alex Morgan",
          action: "Collected",
          date: "29 Jul 2026 • 13:15",
        },
        {
          holder: "Financial Analysis Unit",
          action: "Transferred",
          date: "29 Jul 2026 • 15:40",
        },
      ],
    },

    {
      id: 2,
      evidenceId: "EV-022",

      title: "Shell Company Registration Records",

      type: "Document",

      category: "Corporate Records",

      uploadedBy: "Priya Nair",

      dateAdded: "25 Jul 2026 • 16:15",

      status: "Under Analysis",

      chainOfCustody: [
        {
          holder: "Priya Nair",
          action: "Collected",
          date: "25 Jul 2026 • 16:15",
        },
        {
          holder: "Economic Offences Wing",
          action: "Transferred",
          date: "25 Jul 2026 • 17:05",
        },
      ],
    },

    {
      id: 3,
      evidenceId: "EV-023",

      title: "Corporate Accounting Records",

      type: "Document",

      category: "Accounting Records",

      uploadedBy: "Economic Offences Wing",

      dateAdded: "26 Jul 2026 • 10:30",

      status: "Collected",

      chainOfCustody: [
        {
          holder: "Economic Offences Wing",
          action: "Collected",
          date: "26 Jul 2026 • 10:30",
        },
        {
          holder: "Financial Analysis Unit",
          action: "Transferred",
          date: "26 Jul 2026 • 13:20",
        },
      ],
    },

    {
      id: 4,
      evidenceId: "EV-024",

      title: "Suspicious Bank Account Statements",

      type: "Document",

      category: "Banking Records",

      uploadedBy: "Enforcement Directorate",

      dateAdded: "30 Jul 2026 • 11:50",

      status: "Under Analysis",

      chainOfCustody: [
        {
          holder: "Enforcement Directorate",
          action: "Collected",
          date: "30 Jul 2026 • 11:50",
        },
        {
          holder: "Financial Analysis Unit",
          action: "Transferred",
          date: "30 Jul 2026 • 14:10",
        },
      ],
    },

    {
      id: 5,
      evidenceId: "EV-025",

      title: "Company Invoice Records",

      type: "Document",

      category: "Business Records",

      uploadedBy: "Sarah Patel",

      dateAdded: "2 Aug 2026 • 17:10",

      status: "Collected",

      chainOfCustody: [
        {
          holder: "Sarah Patel",
          action: "Collected",
          date: "2 Aug 2026 • 17:10",
        },
        {
          holder: "Economic Offences Wing",
          action: "Transferred",
          date: "3 Aug 2026 • 09:25",
        },
      ],
    },

    {
      id: 6,
      evidenceId: "EV-026",

      title: "Financial Analysis Report",

      type: "Report",

      category: "Investigation",

      uploadedBy: "Financial Analysis Unit",

      dateAdded: "6 Aug 2026 • 17:05",

      status: "Reviewed",

      chainOfCustody: [
        {
          holder: "Financial Analysis Unit",
          action: "Created",
          date: "6 Aug 2026 • 17:05",
        },
        {
          holder: "Alex Morgan",
          action: "Reviewed",
          date: "6 Aug 2026 • 17:20",
        },
      ],
    },
  ],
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
      action: "Digital Evidence Uploaded",
      description:
        "Marketplace server records and cryptocurrency transaction data were added to the case file.",
    },
    {
      time: "Yesterday • 16:15",
      action: "Witness Interview",
      description:
        "Interview completed with a former marketplace user who provided information about the platform's operations.",
    },
    {
      time: "2 Days Ago • 13:20",
      action: "Search Warrant Approved",
      description:
        "Judicial approval received for the seizure and examination of devices linked to a primary suspect.",
    },
    {
      time: "22 Jul 2026 • 18:35",
      action: "Case Registered",
      description:
        "Investigation officially initiated following intelligence regarding an underground online marketplace.",
    },
  ],

  notes:
    "Primary suspects appear to coordinate through encrypted messaging platforms. Investigators have identified recurring cryptocurrency transactions between marketplace operators and several associated accounts. Intelligence also suggests links to two previously investigated credential theft groups.",

  timeline: [
    {
      id: 1,
      type: "Case",
      title: "Case Registered",
      description:
        "Investigation officially initiated after intelligence identified an underground marketplace distributing stolen credentials and other illegal digital goods.",
      officer: "Alex Morgan",
      date: "22 Jul 2026",
      time: "18:35",
    },
    {
      id: 2,
      type: "Intelligence",
      title: "Marketplace Infrastructure Identified",
      description:
        "Cyber investigators identified infrastructure believed to be associated with the marketplace and began monitoring related activity.",
      officer: "National Cyber Crime Unit",
      date: "24 Jul 2026",
      time: "11:20",
    },
    {
      id: 3,
      type: "Forensics",
      title: "Server Data Acquired",
      description:
        "Investigators obtained server records containing account activity, marketplace listings, and transaction information.",
      officer: "CERT-In",
      date: "27 Jul 2026",
      time: "15:45",
    },
    {
      id: 4,
      type: "Financial",
      title: "Cryptocurrency Transactions Traced",
      description:
        "Financial investigators identified recurring cryptocurrency transfers connecting marketplace accounts with external wallets.",
      officer: "Financial Intelligence Unit",
      date: "30 Jul 2026",
      time: "12:10",
    },
    {
      id: 5,
      type: "Interview",
      title: "Former Marketplace User Interviewed",
      description:
        "A former user provided information regarding marketplace administration, vendor accounts, and communication channels.",
      officer: "Sarah Patel",
      date: "2 Aug 2026",
      time: "16:15",
    },
    {
      id: 6,
      type: "Investigation",
      title: "Suspect Network Identified",
      description:
        "Investigators linked multiple marketplace accounts to a small group of suspected administrators and vendors.",
      officer: "Delhi Cyber Cell",
      date: "4 Aug 2026",
      time: "10:40",
    },
    {
      id: 7,
      type: "Evidence",
      title: "Digital Evidence Uploaded",
      description:
        "Additional server records, account information, and cryptocurrency transaction data were added to the case file.",
      officer: "Alex Morgan",
      date: "8 Aug 2026",
      time: "10:42",
    },
  ],

  suspects: [
    {
      id: 1,
      name: "Arjun Rao",
      role: "Marketplace Administrator",
      risk: "High",
      status: "Wanted",
      aliases: ["ShadowAdmin", "AR-77"],
      evidenceLinked: 16,
      lastUpdated: "8 Aug 2026 • 10:30",
    },
    {
      id: 2,
      name: "Karan Desai",
      role: "Senior Vendor",
      risk: "High",
      status: "Under Investigation",
      aliases: ["DarkVendor"],
      evidenceLinked: 11,
      lastUpdated: "7 Aug 2026 • 19:15",
    },
    {
      id: 3,
      name: "Mehul Shah",
      role: "Technical Associate",
      risk: "Medium",
      status: "Under Surveillance",
      aliases: ["MSX"],
      evidenceLinked: 8,
      lastUpdated: "6 Aug 2026 • 14:25",
    },
    {
      id: 4,
      name: "Riya Malhotra",
      role: "Marketplace Vendor",
      risk: "Medium",
      status: "Questioned",
      aliases: ["RM_01"],
      evidenceLinked: 6,
      lastUpdated: "5 Aug 2026 • 17:40",
    },
  ],

  evidence: [
    {
      id: 1,
      evidenceId: "EV-041",
      title: "Marketplace Server Records",
      type: "Digital",
      category: "Server Data",
      uploadedBy: "CERT-In",
      dateAdded: "27 Jul 2026 • 15:45",
      status: "Under Analysis",
      chainOfCustody: [
        {
          holder: "CERT-In",
          action: "Acquired",
          date: "27 Jul 2026 • 15:45",
        },
        {
          holder: "Digital Forensics Lab",
          action: "Transferred",
          date: "27 Jul 2026 • 18:20",
        },
      ],
    },

    {
      id: 2,
      evidenceId: "EV-042",
      title: "Cryptocurrency Transaction Records",
      type: "Digital",
      category: "Financial Records",
      uploadedBy: "Financial Intelligence Unit",
      dateAdded: "30 Jul 2026 • 12:10",
      status: "Collected",
      chainOfCustody: [
        {
          holder: "Financial Intelligence Unit",
          action: "Collected",
          date: "30 Jul 2026 • 12:10",
        },
        {
          holder: "Alex Morgan",
          action: "Transferred",
          date: "30 Jul 2026 • 14:35",
        },
      ],
    },

    {
      id: 3,
      evidenceId: "EV-043",
      title: "Marketplace Account Database",
      type: "Digital",
      category: "User Records",
      uploadedBy: "National Cyber Crime Unit",
      dateAdded: "1 Aug 2026 • 09:50",
      status: "Under Analysis",
      chainOfCustody: [
        {
          holder: "National Cyber Crime Unit",
          action: "Acquired",
          date: "1 Aug 2026 • 09:50",
        },
        {
          holder: "Digital Forensics Lab",
          action: "Transferred",
          date: "1 Aug 2026 • 11:15",
        },
      ],
    },

    {
      id: 4,
      evidenceId: "EV-044",
      title: "Encrypted Communication Records",
      type: "Digital",
      category: "Communications",
      uploadedBy: "Delhi Cyber Cell",
      dateAdded: "3 Aug 2026 • 16:30",
      status: "Collected",
      chainOfCustody: [
        {
          holder: "Delhi Cyber Cell",
          action: "Collected",
          date: "3 Aug 2026 • 16:30",
        },
        {
          holder: "National Cyber Crime Unit",
          action: "Transferred",
          date: "3 Aug 2026 • 18:05",
        },
      ],
    },

    {
      id: 5,
      evidenceId: "EV-045",
      title: "Recovered Device",
      type: "Device",
      category: "Digital Forensics",
      uploadedBy: "Delhi Cyber Cell",
      dateAdded: "6 Aug 2026 • 13:45",
      status: "Forensic Examination",
      chainOfCustody: [
        {
          holder: "Delhi Cyber Cell",
          action: "Seized",
          date: "6 Aug 2026 • 13:45",
        },
        {
          holder: "Digital Forensics Lab",
          action: "Transferred",
          date: "6 Aug 2026 • 15:10",
        },
      ],
    },

    {
      id: 6,
      evidenceId: "EV-046",
      title: "Marketplace Intelligence Report",
      type: "Report",
      category: "Intelligence",
      uploadedBy: "Alex Morgan",
      dateAdded: "8 Aug 2026 • 10:42",
      status: "Reviewed",
      chainOfCustody: [
        {
          holder: "Alex Morgan",
          action: "Created",
          date: "8 Aug 2026 • 10:42",
        },
        {
          holder: "National Cyber Crime Unit",
          action: "Reviewed",
          date: "8 Aug 2026 • 11:05",
        },
      ],
    },
  ],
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
      action: "Transit Records Collected",
      description:
        "Railway and intercity bus records were collected to identify recurring travel patterns connected to the investigation.",
    },
    {
      time: "Yesterday • 16:15",
      action: "Witness Interview",
      description:
        "A key witness provided information regarding recruitment activities and suspected transit locations.",
    },
    {
      time: "2 Days Ago • 14:30",
      action: "Location Identified",
      description:
        "Investigators identified a property believed to have been used as a temporary holding location.",
    },
    {
      time: "30 Jul 2026 • 11:50",
      action: "Case Registered",
      description:
        "Investigation officially initiated following intelligence regarding a suspected cross-state trafficking network.",
    },
  ],

  notes:
    "Investigators believe the network recruits vulnerable individuals through false employment opportunities before moving them between multiple cities. Current efforts are focused on identifying coordinators, tracing transportation routes, locating suspected safe houses, and establishing links between recovered documents and known individuals.",

  timeline: [
    {
      id: 1,
      type: "Case",
      title: "Case Registered",
      description:
        "Investigation officially initiated following intelligence concerning a suspected cross-state trafficking network.",
      officer: "Alex Morgan",
      date: "30 Jul 2026",
      time: "11:50",
    },
    {
      id: 2,
      type: "Intelligence",
      title: "Recruitment Pattern Identified",
      description:
        "Investigators identified a recurring pattern involving false employment offers and movement between multiple cities.",
      officer: "Anti Human Trafficking Unit",
      date: "31 Jul 2026",
      time: "15:25",
    },
    {
      id: 3,
      type: "Witness",
      title: "Key Witness Interviewed",
      description:
        "A witness provided information about suspected recruiters and transportation routes used by the network.",
      officer: "Sarah Patel",
      date: "1 Aug 2026",
      time: "16:15",
    },
    {
      id: 4,
      type: "Location",
      title: "Suspected Safe House Identified",
      description:
        "Investigators identified a property believed to have been used as a temporary accommodation point within the network.",
      officer: "Mumbai Crime Branch",
      date: "3 Aug 2026",
      time: "14:30",
    },
    {
      id: 5,
      type: "Evidence",
      title: "Travel Records Obtained",
      description:
        "Railway and intercity transport records were obtained to establish movement patterns between suspected locations.",
      officer: "Railway Protection Force",
      date: "5 Aug 2026",
      time: "10:40",
    },
    {
      id: 6,
      type: "Search",
      title: "Property Search Conducted",
      description:
        "Investigators conducted a search of a property connected to the suspected network and recovered documents for examination.",
      officer: "Anti Human Trafficking Unit",
      date: "7 Aug 2026",
      time: "08:20",
    },
    {
      id: 7,
      type: "Evidence",
      title: "Identity Documents Recovered",
      description:
        "Multiple identity and employment-related documents were recovered and added to the case evidence.",
      officer: "Alex Morgan",
      date: "8 Aug 2026",
      time: "10:42",
    },
  ],

  suspects: [
    {
      id: 1,
      name: "Rakesh Yadav",
      role: "Suspected Network Coordinator",
      risk: "High",
      status: "Under Investigation",
      aliases: ["R. Yadav", "Rakesh Bhai"],
      evidenceLinked: 13,
      lastUpdated: "8 Aug 2026 • 10:15",
    },
    {
      id: 2,
      name: "Pooja Verma",
      role: "Recruitment Agent",
      risk: "High",
      status: "Wanted",
      aliases: ["P. Verma"],
      evidenceLinked: 9,
      lastUpdated: "7 Aug 2026 • 18:40",
    },
    {
      id: 3,
      name: "Imran Sheikh",
      role: "Transport Coordinator",
      risk: "Medium",
      status: "Under Surveillance",
      aliases: ["Imran S."],
      evidenceLinked: 7,
      lastUpdated: "6 Aug 2026 • 12:25",
    },
    {
      id: 4,
      name: "Deepak Joshi",
      role: "Property Manager",
      risk: "Medium",
      status: "Questioned",
      aliases: ["D. Joshi"],
      evidenceLinked: 5,
      lastUpdated: "7 Aug 2026 • 15:30",
    },
  ],

  evidence: [
    {
      id: 1,
      evidenceId: "EV-061",
      title: "Railway Travel Records",
      type: "Document",
      category: "Transportation Records",
      uploadedBy: "Railway Protection Force",
      dateAdded: "5 Aug 2026 • 10:40",
      status: "Under Analysis",
      chainOfCustody: [
        {
          holder: "Railway Protection Force",
          action: "Collected",
          date: "5 Aug 2026 • 10:40",
        },
        {
          holder: "Anti Human Trafficking Unit",
          action: "Transferred",
          date: "5 Aug 2026 • 13:15",
        },
      ],
    },

    {
      id: 2,
      evidenceId: "EV-062",
      title: "Recovered Identity Documents",
      type: "Physical",
      category: "Identity Records",
      uploadedBy: "Alex Morgan",
      dateAdded: "8 Aug 2026 • 10:42",
      status: "Collected",
      chainOfCustody: [
        {
          holder: "Alex Morgan",
          action: "Collected",
          date: "8 Aug 2026 • 10:42",
        },
        {
          holder: "Evidence Storage Unit",
          action: "Transferred",
          date: "8 Aug 2026 • 11:05",
        },
      ],
    },

    {
      id: 3,
      evidenceId: "EV-063",
      title: "Employment Offer Documents",
      type: "Document",
      category: "Recruitment Records",
      uploadedBy: "Mumbai Crime Branch",
      dateAdded: "7 Aug 2026 • 09:30",
      status: "Under Examination",
      chainOfCustody: [
        {
          holder: "Mumbai Crime Branch",
          action: "Collected",
          date: "7 Aug 2026 • 09:30",
        },
        {
          holder: "Anti Human Trafficking Unit",
          action: "Transferred",
          date: "7 Aug 2026 • 11:10",
        },
      ],
    },

    {
      id: 4,
      evidenceId: "EV-064",
      title: "Witness Statement",
      type: "Statement",
      category: "Witness Evidence",
      uploadedBy: "Sarah Patel",
      dateAdded: "1 Aug 2026 • 17:05",
      status: "Verified",
      chainOfCustody: [
        {
          holder: "Sarah Patel",
          action: "Recorded",
          date: "1 Aug 2026 • 17:05",
        },
        {
          holder: "Anti Human Trafficking Unit",
          action: "Verified",
          date: "2 Aug 2026 • 10:20",
        },
      ],
    },

    {
      id: 5,
      evidenceId: "EV-065",
      title: "Property Search Inventory",
      type: "Document",
      category: "Search Records",
      uploadedBy: "Anti Human Trafficking Unit",
      dateAdded: "7 Aug 2026 • 08:20",
      status: "Collected",
      chainOfCustody: [
        {
          holder: "Anti Human Trafficking Unit",
          action: "Created",
          date: "7 Aug 2026 • 08:20",
        },
        {
          holder: "Evidence Storage Unit",
          action: "Transferred",
          date: "7 Aug 2026 • 10:05",
        },
      ],
    },

    {
      id: 6,
      evidenceId: "EV-066",
      title: "Transportation Route Analysis",
      type: "Report",
      category: "Investigation",
      uploadedBy: "Railway Protection Force",
      dateAdded: "8 Aug 2026 • 09:15",
      status: "Under Review",
      chainOfCustody: [
        {
          holder: "Railway Protection Force",
          action: "Created",
          date: "8 Aug 2026 • 09:15",
        },
        {
          holder: "Alex Morgan",
          action: "Reviewed",
          date: "8 Aug 2026 • 10:00",
        },
      ],
    },
  ],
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
      action: "Forensic Report Uploaded",
      description:
        "Laboratory findings from evidence recovered at the primary crime scene were added to the case file.",
    },
    {
      time: "Yesterday • 16:15",
      action: "Witness Interview",
      description:
        "A key witness was re-interviewed after inconsistencies were identified in the original statement.",
    },
    {
      time: "2 Days Ago • 12:30",
      action: "CCTV Footage Recovered",
      description:
        "Additional security footage from nearby properties was obtained for timeline reconstruction.",
    },
    {
      time: "03 Aug 2026 • 08:15",
      action: "Case Registered",
      description:
        "Homicide investigation officially initiated following the discovery of the victim.",
    },
  ],

  notes:
    "The victim had recently been involved in a confidential corporate dispute involving several business associates. Investigators are examining conflicting witness accounts, movements around the crime scene, recovered forensic evidence, and possible connections between the victim and the primary suspects.",

  timeline: [
    {
      id: 1,
      type: "Case",
      title: "Case Registered",
      description:
        "Homicide investigation officially initiated following the discovery of a deceased corporate executive.",
      officer: "Alex Morgan",
      date: "03 Aug 2026",
      time: "08:15",
    },
    {
      id: 2,
      type: "Crime Scene",
      title: "Primary Crime Scene Secured",
      description:
        "Investigators secured the location and began documenting the scene and collecting relevant evidence.",
      officer: "Mumbai Police",
      date: "03 Aug 2026",
      time: "09:05",
    },
    {
      id: 3,
      type: "Forensics",
      title: "Forensic Examination Initiated",
      description:
        "Forensic specialists began examination of physical evidence recovered from the crime scene.",
      officer: "Forensic Science Laboratory",
      date: "03 Aug 2026",
      time: "13:40",
    },
    {
      id: 4,
      type: "Interview",
      title: "Initial Witness Statements Recorded",
      description:
        "Investigators recorded statements from individuals who were present near the scene around the estimated time of the incident.",
      officer: "Sarah Patel",
      date: "04 Aug 2026",
      time: "11:25",
    },
    {
      id: 5,
      type: "Evidence",
      title: "CCTV Footage Recovered",
      description:
        "Security footage from nearby properties was obtained to reconstruct movements before and after the incident.",
      officer: "Mumbai Police",
      date: "06 Aug 2026",
      time: "12:30",
    },
    {
      id: 6,
      type: "Investigation",
      title: "Suspect Statements Conflict",
      description:
        "Investigators identified significant inconsistencies between statements provided by two individuals connected to the victim.",
      officer: "Alex Morgan",
      date: "07 Aug 2026",
      time: "16:15",
    },
    {
      id: 7,
      type: "Forensics",
      title: "Forensic Report Uploaded",
      description:
        "Preliminary laboratory findings were added to the case file for review by the investigation team.",
      officer: "Forensic Science Laboratory",
      date: "08 Aug 2026",
      time: "10:42",
    },
  ],

  suspects: [
    {
      id: 1,
      name: "Aditya Kapoor",
      role: "Business Associate",
      risk: "High",
      status: "Under Investigation",
      aliases: ["A. Kapoor"],
      evidenceLinked: 12,
      lastUpdated: "8 Aug 2026 • 10:15",
    },
    {
      id: 2,
      name: "Nikhil Bansal",
      role: "Former Employee",
      risk: "High",
      status: "Questioned",
      aliases: ["N. Bansal"],
      evidenceLinked: 9,
      lastUpdated: "7 Aug 2026 • 17:30",
    },
    {
      id: 3,
      name: "Meera Joshi",
      role: "Personal Associate",
      risk: "Medium",
      status: "Under Investigation",
      aliases: ["M. Joshi"],
      evidenceLinked: 7,
      lastUpdated: "7 Aug 2026 • 14:20",
    },
    {
      id: 4,
      name: "Vikrant Rao",
      role: "Security Contractor",
      risk: "Medium",
      status: "Under Surveillance",
      aliases: ["V. Rao"],
      evidenceLinked: 6,
      lastUpdated: "6 Aug 2026 • 19:05",
    },
  ],

  evidence: [
    {
      id: 1,
      evidenceId: "EV-081",
      title: "Crime Scene Examination Report",
      type: "Report",
      category: "Forensic Evidence",
      uploadedBy: "Forensic Science Laboratory",
      dateAdded: "03 Aug 2026 • 15:20",
      status: "Reviewed",
      chainOfCustody: [
        {
          holder: "Mumbai Police",
          action: "Collected",
          date: "03 Aug 2026 • 09:30",
        },
        {
          holder: "Forensic Science Laboratory",
          action: "Transferred",
          date: "03 Aug 2026 • 13:40",
        },
      ],
    },

    {
      id: 2,
      evidenceId: "EV-082",
      title: "CCTV Footage",
      type: "Digital",
      category: "Video Evidence",
      uploadedBy: "Mumbai Police",
      dateAdded: "06 Aug 2026 • 12:30",
      status: "Under Analysis",
      chainOfCustody: [
        {
          holder: "Mumbai Police",
          action: "Collected",
          date: "06 Aug 2026 • 12:30",
        },
        {
          holder: "Digital Forensics Unit",
          action: "Transferred",
          date: "06 Aug 2026 • 14:05",
        },
      ],
    },

    {
      id: 3,
      evidenceId: "EV-083",
      title: "Forensic Laboratory Findings",
      type: "Report",
      category: "Forensic Evidence",
      uploadedBy: "Forensic Science Laboratory",
      dateAdded: "08 Aug 2026 • 10:42",
      status: "Reviewed",
      chainOfCustody: [
        {
          holder: "Forensic Science Laboratory",
          action: "Created",
          date: "08 Aug 2026 • 10:42",
        },
        {
          holder: "Alex Morgan",
          action: "Reviewed",
          date: "08 Aug 2026 • 11:05",
        },
      ],
    },

    {
      id: 4,
      evidenceId: "EV-084",
      title: "Witness Statement Collection",
      type: "Statement",
      category: "Witness Evidence",
      uploadedBy: "Sarah Patel",
      dateAdded: "04 Aug 2026 • 11:25",
      status: "Under Review",
      chainOfCustody: [
        {
          holder: "Sarah Patel",
          action: "Recorded",
          date: "04 Aug 2026 • 11:25",
        },
        {
          holder: "Alex Morgan",
          action: "Reviewed",
          date: "05 Aug 2026 • 09:40",
        },
      ],
    },

    {
      id: 5,
      evidenceId: "EV-085",
      title: "Vehicle Movement Records",
      type: "Document",
      category: "Movement Records",
      uploadedBy: "Mumbai Police",
      dateAdded: "05 Aug 2026 • 16:50",
      status: "Under Analysis",
      chainOfCustody: [
        {
          holder: "Mumbai Police",
          action: "Collected",
          date: "05 Aug 2026 • 16:50",
        },
        {
          holder: "Homicide Division",
          action: "Transferred",
          date: "05 Aug 2026 • 18:10",
        },
      ],
    },

    {
      id: 6,
      evidenceId: "EV-086",
      title: "Corporate Dispute Documents",
      type: "Document",
      category: "Background Evidence",
      uploadedBy: "Alex Morgan",
      dateAdded: "07 Aug 2026 • 13:15",
      status: "Collected",
      chainOfCustody: [
        {
          holder: "Alex Morgan",
          action: "Collected",
          date: "07 Aug 2026 • 13:15",
        },
        {
          holder: "Homicide Division",
          action: "Transferred",
          date: "07 Aug 2026 • 14:00",
        },
      ],
    },
  ],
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
      action: "Case Closure Report Uploaded",
      description:
        "Final investigation report and supporting documentation were added following completion of the coordinated raids.",
    },
    {
      time: "Yesterday • 16:15",
      action: "Final Witness Statements Recorded",
      description:
        "Remaining witness statements were reviewed and incorporated into the final investigation report.",
    },
    {
      time: "2 Days Ago • 09:30",
      action: "Coordinated Raids Completed",
      description:
        "Multiple locations connected to the trafficking network were searched and relevant evidence was secured.",
    },
    {
      time: "05 Aug 2026 • 20:45",
      action: "Case Registered",
      description:
        "Investigation formally registered following intelligence concerning an interstate trafficking network.",
    },
  ],

  notes:
    "The investigation identified a coordinated interstate trafficking network operating through multiple transport and storage locations. Evidence collected during the investigation established links between key suspects, transportation records, intermediary contacts, and several storage locations. Coordinated enforcement action resulted in the network being disrupted and the case subsequently closed.",

  timeline: [
    {
      id: 1,
      type: "Case",
      title: "Case Registered",
      description:
        "Investigation formally registered following intelligence concerning an interstate trafficking network.",
      officer: "Alex Morgan",
      date: "05 Aug 2026",
      time: "20:45",
    },
    {
      id: 2,
      type: "Intelligence",
      title: "Trafficking Network Mapped",
      description:
        "Investigators identified connections between suspected coordinators, transport intermediaries, and storage locations.",
      officer: "Crime Branch",
      date: "06 Aug 2026",
      time: "11:20",
    },
    {
      id: 3,
      type: "Evidence",
      title: "Transport Records Recovered",
      description:
        "Transportation and customs records were collected to establish movement patterns between interstate locations.",
      officer: "Customs Intelligence",
      date: "07 Aug 2026",
      time: "14:10",
    },
    {
      id: 4,
      type: "Investigation",
      title: "Suspect Network Confirmed",
      description:
        "Investigators established links between several individuals involved in coordinating transportation and storage activities.",
      officer: "NIA",
      date: "09 Aug 2026",
      time: "16:35",
    },
    {
      id: 5,
      type: "Search",
      title: "Coordinated Raids Completed",
      description:
        "Multiple locations connected to the investigation were searched and relevant evidence was secured.",
      officer: "Crime Branch",
      date: "11 Aug 2026",
      time: "09:30",
    },
    {
      id: 6,
      type: "Arrest",
      title: "Key Suspects Detained",
      description:
        "Several individuals identified as members of the trafficking network were taken into custody.",
      officer: "NIA",
      date: "11 Aug 2026",
      time: "13:45",
    },
    {
      id: 7,
      type: "Case",
      title: "Investigation Concluded",
      description:
        "Final evidence review was completed and the investigation was formally closed following coordinated enforcement action.",
      officer: "Alex Morgan",
      date: "14 Aug 2026",
      time: "17:20",
    },
  ],

  suspects: [
    {
      id: 1,
      name: "Manoj Verma",
      role: "Network Coordinator",
      risk: "High",
      status: "Arrested",
      aliases: ["M. Verma"],
      evidenceLinked: 15,
      lastUpdated: "14 Aug 2026 • 16:40",
    },
    {
      id: 2,
      name: "Sanjay Rao",
      role: "Transport Coordinator",
      risk: "High",
      status: "Arrested",
      aliases: ["S. Rao"],
      evidenceLinked: 11,
      lastUpdated: "14 Aug 2026 • 15:55",
    },
    {
      id: 3,
      name: "Farhan Ali",
      role: "Logistics Associate",
      risk: "Medium",
      status: "Arrested",
      aliases: ["F. Ali"],
      evidenceLinked: 8,
      lastUpdated: "13 Aug 2026 • 18:20",
    },
    {
      id: 4,
      name: "Rajiv Nair",
      role: "Storage Coordinator",
      risk: "Medium",
      status: "Questioned",
      aliases: ["R. Nair"],
      evidenceLinked: 6,
      lastUpdated: "12 Aug 2026 • 14:30",
    },
  ],

  evidence: [
    {
      id: 1,
      evidenceId: "EV-101",
      title: "Customs Declaration Records",
      type: "Document",
      category: "Customs Records",
      uploadedBy: "Customs Intelligence",
      dateAdded: "07 Aug 2026 • 14:10",
      status: "Reviewed",
      chainOfCustody: [
        {
          holder: "Customs Intelligence",
          action: "Collected",
          date: "07 Aug 2026 • 14:10",
        },
        {
          holder: "Crime Branch",
          action: "Transferred",
          date: "07 Aug 2026 • 16:25",
        },
      ],
    },

    {
      id: 2,
      evidenceId: "EV-102",
      title: "Transportation Records",
      type: "Document",
      category: "Movement Records",
      uploadedBy: "Border Security Force",
      dateAdded: "08 Aug 2026 • 11:45",
      status: "Reviewed",
      chainOfCustody: [
        {
          holder: "Border Security Force",
          action: "Collected",
          date: "08 Aug 2026 • 11:45",
        },
        {
          holder: "Crime Branch",
          action: "Transferred",
          date: "08 Aug 2026 • 14:20",
        },
      ],
    },

    {
      id: 3,
      evidenceId: "EV-103",
      title: "Search and Seizure Inventory",
      type: "Document",
      category: "Search Records",
      uploadedBy: "Crime Branch",
      dateAdded: "11 Aug 2026 • 10:15",
      status: "Verified",
      chainOfCustody: [
        {
          holder: "Crime Branch",
          action: "Created",
          date: "11 Aug 2026 • 10:15",
        },
        {
          holder: "Evidence Storage Unit",
          action: "Transferred",
          date: "11 Aug 2026 • 12:40",
        },
      ],
    },

    {
      id: 4,
      evidenceId: "EV-104",
      title: "Suspect Interview Records",
      type: "Statement",
      category: "Interview Evidence",
      uploadedBy: "Alex Morgan",
      dateAdded: "12 Aug 2026 • 15:30",
      status: "Reviewed",
      chainOfCustody: [
        {
          holder: "Alex Morgan",
          action: "Recorded",
          date: "12 Aug 2026 • 15:30",
        },
        {
          holder: "Crime Branch",
          action: "Verified",
          date: "12 Aug 2026 • 17:10",
        },
      ],
    },

    {
      id: 5,
      evidenceId: "EV-105",
      title: "Interstate Route Analysis",
      type: "Report",
      category: "Investigation",
      uploadedBy: "NIA",
      dateAdded: "13 Aug 2026 • 12:20",
      status: "Reviewed",
      chainOfCustody: [
        {
          holder: "NIA",
          action: "Created",
          date: "13 Aug 2026 • 12:20",
        },
        {
          holder: "Alex Morgan",
          action: "Reviewed",
          date: "13 Aug 2026 • 15:05",
        },
      ],
    },

    {
      id: 6,
      evidenceId: "EV-106",
      title: "Final Investigation Report",
      type: "Report",
      category: "Case Documentation",
      uploadedBy: "Alex Morgan",
      dateAdded: "14 Aug 2026 • 17:20",
      status: "Finalized",
      chainOfCustody: [
        {
          holder: "Alex Morgan",
          action: "Created",
          date: "14 Aug 2026 • 17:20",
        },
        {
          holder: "Crime Branch",
          action: "Archived",
          date: "14 Aug 2026 • 18:00",
        },
      ],
    },
  ],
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
      action: "Digital Activity Report Uploaded",
      description:
        "Investigators added a report documenting the missing person's last known digital activity and account access.",
    },
    {
      time: "Yesterday • 16:15",
      action: "Witness Interview",
      description:
        "A colleague was interviewed regarding the missing person's recent movements and behavior before the disappearance.",
    },
    {
      time: "2 Days Ago • 09:40",
      action: "Transit Records Requested",
      description:
        "Transportation records were requested to establish the missing person's movements after leaving work.",
    },
    {
      time: "08 Aug 2026 • 13:05",
      action: "Case Registered",
      description:
        "Missing person investigation officially initiated after the individual's disappearance was reported.",
    },
  ],

  notes:
    "The missing person was last confirmed at their workplace before leaving during the evening. Their normal digital activity stopped shortly afterward. Investigators are reconstructing their last known movements using witness accounts, transportation records, available CCTV footage, and digital activity. No definitive explanation for the disappearance has yet been established.",

  timeline: [
    {
      id: 1,
      type: "Case",
      title: "Missing Person Reported",
      description:
        "Investigation officially initiated after the disappearance of a software engineer was reported.",
      officer: "Alex Morgan",
      date: "08 Aug 2026",
      time: "13:05",
    },
    {
      id: 2,
      type: "Interview",
      title: "Family Interview Completed",
      description:
        "Family members provided information regarding the missing person's routine, recent plans, and usual travel patterns.",
      officer: "Pune Police",
      date: "08 Aug 2026",
      time: "15:30",
    },
    {
      id: 3,
      type: "Digital",
      title: "Last Digital Activity Established",
      description:
        "Investigators established the approximate time of the missing person's last known digital activity.",
      officer: "Alex Morgan",
      date: "09 Aug 2026",
      time: "11:15",
    },
    {
      id: 4,
      type: "CCTV",
      title: "Workplace Footage Reviewed",
      description:
        "Security footage from the workplace was reviewed to establish the missing person's last confirmed movements.",
      officer: "Mumbai Police",
      date: "09 Aug 2026",
      time: "16:40",
    },
    {
      id: 5,
      type: "Witness",
      title: "Colleague Interviewed",
      description:
        "A colleague provided information about the missing person's activities and interactions before leaving work.",
      officer: "Sarah Patel",
      date: "10 Aug 2026",
      time: "14:20",
    },
    {
      id: 6,
      type: "Search",
      title: "Last Known Route Investigated",
      description:
        "Investigators examined locations along the missing person's expected route following their departure from work.",
      officer: "Pune Police",
      date: "11 Aug 2026",
      time: "09:10",
    },
    {
      id: 7,
      type: "Evidence",
      title: "Digital Activity Report Uploaded",
      description:
        "A consolidated report of the missing person's recent digital activity was added to the investigation file.",
      officer: "Alex Morgan",
      date: "12 Aug 2026",
      time: "10:42",
    },
  ],

  suspects: [
    {
      id: 1,
      name: "Aarav Mehta",
      role: "Former Colleague",
      risk: "Medium",
      status: "Person of Interest",
      aliases: ["A. Mehta"],
      evidenceLinked: 7,
      lastUpdated: "12 Aug 2026 • 09:30",
    },
    {
      id: 2,
      name: "Rohan Kulkarni",
      role: "Business Associate",
      risk: "Medium",
      status: "Questioned",
      aliases: ["R. Kulkarni"],
      evidenceLinked: 5,
      lastUpdated: "11 Aug 2026 • 17:15",
    },
    {
      id: 3,
      name: "Neel Joshi",
      role: "Former Roommate",
      risk: "Low",
      status: "Cleared",
      aliases: ["N. Joshi"],
      evidenceLinked: 3,
      lastUpdated: "10 Aug 2026 • 13:45",
    },
    {
      id: 4,
      name: "Vikram Sethi",
      role: "Professional Contact",
      risk: "Low",
      status: "Under Review",
      aliases: ["V. Sethi"],
      evidenceLinked: 4,
      lastUpdated: "12 Aug 2026 • 10:05",
    },
  ],

  evidence: [
    {
      id: 1,
      evidenceId: "EV-121",
      title: "Workplace CCTV Footage",
      type: "Digital",
      category: "Video Evidence",
      uploadedBy: "Mumbai Police",
      dateAdded: "09 Aug 2026 • 16:40",
      status: "Under Analysis",
      chainOfCustody: [
        {
          holder: "Mumbai Police",
          action: "Collected",
          date: "09 Aug 2026 • 16:40",
        },
        {
          holder: "Digital Forensics Unit",
          action: "Transferred",
          date: "09 Aug 2026 • 18:10",
        },
      ],
    },

    {
      id: 2,
      evidenceId: "EV-122",
      title: "Last Known Digital Activity Report",
      type: "Report",
      category: "Digital Activity",
      uploadedBy: "Alex Morgan",
      dateAdded: "12 Aug 2026 • 10:42",
      status: "Under Review",
      chainOfCustody: [
        {
          holder: "Alex Morgan",
          action: "Created",
          date: "12 Aug 2026 • 10:42",
        },
        {
          holder: "Missing Persons Bureau",
          action: "Reviewed",
          date: "12 Aug 2026 • 11:20",
        },
      ],
    },

    {
      id: 3,
      evidenceId: "EV-123",
      title: "Transportation Records",
      type: "Document",
      category: "Movement Records",
      uploadedBy: "Pune Police",
      dateAdded: "09 Aug 2026 • 09:40",
      status: "Under Analysis",
      chainOfCustody: [
        {
          holder: "Pune Police",
          action: "Requested",
          date: "09 Aug 2026 • 09:40",
        },
        {
          holder: "Missing Persons Bureau",
          action: "Received",
          date: "10 Aug 2026 • 12:15",
        },
      ],
    },

    {
      id: 4,
      evidenceId: "EV-124",
      title: "Colleague Witness Statement",
      type: "Statement",
      category: "Witness Evidence",
      uploadedBy: "Sarah Patel",
      dateAdded: "10 Aug 2026 • 14:20",
      status: "Verified",
      chainOfCustody: [
        {
          holder: "Sarah Patel",
          action: "Recorded",
          date: "10 Aug 2026 • 14:20",
        },
        {
          holder: "Alex Morgan",
          action: "Verified",
          date: "10 Aug 2026 • 16:05",
        },
      ],
    },

    {
      id: 5,
      evidenceId: "EV-125",
      title: "Personal Device Records",
      type: "Digital",
      category: "Device Data",
      uploadedBy: "Digital Forensics Unit",
      dateAdded: "11 Aug 2026 • 15:30",
      status: "Under Examination",
      chainOfCustody: [
        {
          holder: "Missing Persons Bureau",
          action: "Collected",
          date: "11 Aug 2026 • 15:30",
        },
        {
          holder: "Digital Forensics Unit",
          action: "Transferred",
          date: "11 Aug 2026 • 17:00",
        },
      ],
    },

    {
      id: 6,
      evidenceId: "EV-126",
      title: "Missing Person Movement Analysis",
      type: "Report",
      category: "Investigation",
      uploadedBy: "Pune Police",
      dateAdded: "12 Aug 2026 • 09:10",
      status: "Under Review",
      chainOfCustody: [
        {
          holder: "Pune Police",
          action: "Created",
          date: "12 Aug 2026 • 09:10",
        },
        {
          holder: "Alex Morgan",
          action: "Reviewed",
          date: "12 Aug 2026 • 10:00",
        },
      ],
    },
  ],
},
];