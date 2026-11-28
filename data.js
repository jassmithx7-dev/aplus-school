// Curriculum content. Edit this file to change the site.
// Each video: { id: YouTube video ID, title }. Thumbnails load automatically.
window.CURRICULUM = [
  {
    id: "w1",
    weeks: "Weeks 1–2",
    dates: "Dec 1 – Dec 14",
    title: "Electricity basics",
    goal: "Read a home's electrical panel and explain amps, volts and kW to a homeowner in plain words.",
    sections: [
      {
        heading: "Volts, amps, watts, kW",
        learn: [
          "Watts = volts × amps. 1 kW = 1,000 watts. US homes run 120V and 240V.",
          "Single-phase (homes) vs. three-phase (commercial). You'll sell almost all single-phase."
        ],
        videos: [
          { id: "lsef_Vlx83M", title: "Volts, Watts and Amps — Explained Like You're Five" },
          { id: "bb_BiksCiMw", title: "What are Volts? Amps? Ohms? Watts? (Electrician U)" }
        ],
        search: "volts amps watts explained residential"
      },
      {
        heading: "The main panel",
        learn: [
          "Service size (100A, 150A, 200A, 400A), main breaker, single vs. double-pole breakers, the utility meter.",
          "Backfeeding: why it endangers line workers, and why a transfer switch exists."
        ],
        videos: [
          { id: "YaDpoT8PJA4", title: "How Do Electrical Panels Work — All the Parts (Electrician U)" },
          { id: "CRdGFyP3izM", title: "Home Electrical Panel Basics (Breaker Box 101)" },
          { id: "kCRzEOqeRdw", title: "How an Electrical Breaker Box Works (120V vs 240V)" }
        ],
        search: "residential electrical panel explained 200 amp service"
      },
      {
        heading: "Running vs. starting (surge) watts",
        learn: [
          "Motors (AC, well pump, sump pump) pull 2–3× their running load for a moment at startup. This is why sizing gets hard."
        ],
        videos: [
          { id: "A-2FyFNCZjo", title: "What Size Generator Do You REALLY Need? (running vs surge watts)" }
        ],
        search: "starting watts vs running watts air conditioner generator"
      }
    ],
    tasks: [
      "Open your panel door and list each breaker and its amperage.",
      "Read the nameplates on your furnace/heat pump, water heater, dryer and range. Write down volts, amps and any LRA figure.",
      "Total your home's big loads in a simple table. You'll reuse it in Weeks 5–6."
    ],
    selftest: "Why can't a 22kW generator always start a 5-ton AC even though the AC only runs at about 5kW?"
  },
  {
    id: "w3",
    weeks: "Weeks 3–4",
    dates: "Dec 15 – Dec 28",
    title: "How a standby system works + the Generac lineup",
    goal: "Walk a homeowner through the 10–30 seconds after the power goes out, and name the right product family for their home.",
    sections: [
      {
        heading: "The automatic transfer switch (ATS)",
        learn: [
          "Outage → ATS senses loss → generator starts and warms → ATS moves the house to generator → utility returns → ATS switches back → cool-down.",
          "Whole-house (service-rated, next to the meter) vs. essential-circuits switch (a small subpanel of chosen circuits).",
          "Weekly/monthly self-test (exercise) cycle and Mobile Link remote monitoring."
        ],
        videos: [
          { id: "rokx4Z-CRV4", title: "Generac Transfer Switch — Scott Shepherd, Generac" },
          { id: "cnRk9aSq9_A", title: "How a Generac Transfer Switch Works (Generatech)" },
          { id: "mnS21rUKrTM", title: "Generac Automatic Transfer Switch Overview" }
        ],
        search: "Generac automatic transfer switch how it works"
      },
      {
        heading: "The lineup: Guardian (air-cooled), Protector (liquid-cooled), PWRcell",
        learn: [
          "Guardian Series air-cooled covers most homes (roughly 10–28kW). The 22kW and 26kW kits with a 200A switch are your bread and butter.",
          "Protector Series liquid-cooled is for large homes and light commercial.",
          "PWRcell (solar + battery) is a separate, more technical sale. Know it exists."
        ],
        videos: [
          { id: "F48JjFGx98M", title: "Air-Cooled vs Liquid-Cooled Whole Home Generators" },
          { id: "VkDca7v4FXA", title: "Air-Cooled vs Liquid-Cooled Generators: Which Is Right for You" },
          { id: "iQ_O0YnCDPw", title: "New-Generation Generac 18kW Air-Cooled Install Walkthrough" }
        ],
        search: "Generac Guardian series home standby overview"
      },
      {
        heading: "Watch full installs, start to finish",
        learn: [
          "Watch for: pad, unit placement, gas connection, ATS wiring at the meter, startup."
        ],
        videos: [
          { id: "Q8CEGIZQTok", title: "How to Install a Generac 26kW 200A Generator" },
          { id: "dNouI-OIUro", title: "Generac 200A ATS Install w/ Grounding, Bonding & Site Prep (26kW)" },
          { id: "tqDDkqc4vcI", title: "Whole House Generac + 200A Transfer Switch Install (Fix It John)" }
        ],
        search: "Generac 22kW installation full"
      }
    ],
    tasks: [
      "Download the spec sheet and owner's manual for the 22kW and 26kW Guardian from generac.com. Read both once, fully.",
      "Find 3 installed units in your area. Note where each sits relative to the meter, windows and gas line."
    ],
    selftest: "Explain the difference between a whole-house and an essential-circuits install, and when you'd recommend each."
  },
  {
    id: "w5",
    weeks: "Weeks 5–6",
    dates: "Dec 29 – Jan 11",
    title: "Sizing and load management",
    goal: "Size a typical Central Kentucky home on paper in 15 minutes.",
    sections: [
      {
        heading: "Sizing a home",
        learn: [
          "Ask: square footage, service amps, heat source (gas furnace / heat pump / electric strip heat), AC tonnage, well pump, sump pump, electric range/dryer/water heater, EV charger, medical equipment.",
          "Electric strip heat is the trap. Heat-pump homes with backup strip heat are common in Kentucky, and strip heat alone can pull 10–20kW.",
          "Fuel derate: the 26kW is 26kW on propane but 22.5kW on natural gas. Size on the fuel the home actually uses."
        ],
        videos: [
          { id: "D7P-yLSAx_k", title: "How to Size a Standby Electric Generator" },
          { id: "GzIqWsu3Ohw", title: "What Size Generator Do You Need? (NEC load calc)" },
          { id: "CQrHmKhcAXY", title: "Generator Sizing (clamp-meter method)" }
        ],
        search: "how to size home standby generator heat pump"
      },
      {
        heading: "Load management (SMMs)",
        learn: [
          "Generac Smart Management Modules shed large loads (AC, water heater, dryer) so a smaller unit can cover a big house.",
          "Know when an SMM saves the customer a size step — and when it doesn't."
        ],
        videos: [
          { id: "TT-1hwe7gMI", title: "Generac Load Management Modules — Scott Shepherd, Generac" },
          { id: "_pWKo7OF2_M", title: "The Key to Generac Load Management (50A SMM deep dive)" }
        ],
        search: "Generac smart management module explained"
      },
      {
        heading: "Soft starters for AC and heat pumps",
        learn: [
          "A soft starter cuts compressor startup surge, which can let a smaller generator start the AC."
        ],
        videos: [
          { id: "y0qsAqo2b9E", title: "Soft Start to Run Your A/C on a Generator (ICM870)" },
          { id: "W7XdEg0xtns", title: "AC EasyStart Soft Start Install on Old and New Systems" }
        ],
        search: "soft start air conditioner standby generator"
      }
    ],
    tasks: [
      "Run Generac's online sizing tool on your home, then size it by hand from your Week 1–2 load table. Compare.",
      "Size 3 practice homes: 1,800 sq ft gas-heat ranch on NG; 2,800 sq ft heat-pump two-story; rural farmhouse on a well and propane.",
      "For each, write the recommendation in one sentence a homeowner would understand."
    ],
    selftest: "A heat-pump home with 15kW strip heat wants whole-house coverage on natural gas. What are your two options, and what does each cost the homeowner in comfort or money?"
  },
  {
    id: "w7",
    weeks: "Weeks 7–8",
    dates: "Jan 12 – Jan 25",
    title: "Fuel — natural gas and propane",
    goal: "Tell a homeowner whether their gas service will work, what size propane tank they need, and roughly how long it will run.",
    sections: [
      {
        heading: "Natural gas: meter and pipe sizing",
        learn: [
          "The meter must supply the generator plus the furnace, water heater and stove at once. An undersized meter is the most common NG problem; the fix is a call to the gas utility.",
          "Longer runs need bigger pipe. Learn to read a pipe-sizing table (NFPA 54 / IFGC).",
          "Find out who serves your territory (Columbia Gas of Kentucky serves much of Lexington) and how long a meter upgrade takes."
        ],
        videos: [
          { id: "bmewYtPzCig", title: "Gas Meter Sizing for Generator and Pool Heater" },
          { id: "yesEQiaiAsU", title: "Upgrade Your Gas Meter If You Add a Standby Generator" },
          { id: "zjJXVGjs0hQ", title: "How to Size Your Gas Lines (longest length method)" }
        ],
        search: "natural gas meter upgrade standby generator"
      },
      {
        heading: "Propane: tank size and runtime",
        learn: [
          "Generac requires a minimum 250-gallon tank. 500 gallons is common for 22–26kW units.",
          "80% fill rule: a 500-gal tank holds about 400 usable gallons.",
          "Runtime = usable gallons ÷ gallons per hour at expected load (from the spec sheet).",
          "Cold weather cuts how fast a tank can vaporize propane — a too-small tank can starve the unit in a January ice storm.",
          "Owned vs. leased tanks; the propane company sets tanks under NFPA 58 setback rules."
        ],
        videos: [
          { id: "eGSeOwMM-MA", title: "500 Gallon Propane Tank Installation for a Generac Generator" },
          { id: "Bs9ZkF-Nq9k", title: "How Much Propane Will Your Generac Use?" },
          { id: "-nwZtRqmKXg", title: "What's Involved in a Complete Whole House Generator Installation (propane)" }
        ],
        search: "propane tank size whole house generator runtime"
      }
    ],
    tasks: [
      "Work out runtime on a 500-gal tank for the 22kW and 26kW at 50% load. Add it to your Field Answers notes.",
      "Call two local propane suppliers. Ask about tank sizes, lease vs. buy, setting fees and lead time.",
      "Find your own gas meter and read its rating plate."
    ],
    selftest: "A propane customer asks, \"How long will it run in a 3-day ice storm?\" Walk through your answer."
  },
  {
    id: "w9",
    weeks: "Weeks 9–10",
    dates: "Jan 26 – Feb 8",
    title: "Installation, codes and Kentucky permits",
    goal: "Explain the install from signed contract to inspection sticker, and spot a bad location on a site visit.",
    sections: [
      {
        heading: "The install sequence",
        learn: [
          "1) Site visit → 2) permits → 3) pad → 4) set generator and ATS → 5) gas line (plumber/propane co.) → 6) electrical tie-in (licensed electrician) → 7) startup, test, inspection → 8) homeowner walk-through and Mobile Link setup."
        ],
        videos: [
          { id: "A6JKdUJpkzo", title: "Standby Generator Mounting Pad Options" },
          { id: "aI0xZTeSFHA", title: "How We Place a Generac Generator with a GenPad" }
        ],
        search: "Generac generator installation process permit to inspection"
      },
      {
        heading: "Placement and clearances",
        learn: [
          "Air-cooled: at least 18 in from the back of the unit to the wall, 36 in on other sides.",
          "At least 5 ft from windows, doors, vents and fresh-air intakes (NFPA 37) — carbon monoxide.",
          "Not under decks or overhangs; not where snow drifts or water pools. Close to the meter and gas keeps costs down."
        ],
        videos: [
          { id: "UeM-eUVjZ1E", title: "How to Prep a Generator Pad (the 5-3-18 Rule)" },
          { id: "sZkOq1Ljj34", title: "How Close Can a Generator Be to Your House?" }
        ],
        search: "Generac clearance requirements window 5 feet"
      },
      {
        heading: "Codes and permits",
        learn: [
          "Recognize by name: NFPA 70 / NEC (Article 702 = optional standby), NFPA 37 (placement), NFPA 54 (fuel gas), NFPA 58 (propane).",
          "Fayette County requires an electrical permit for all electrical work. Kentucky licenses electricians through the Dept. of Housing, Buildings and Construction.",
          "A typical install needs an electrical permit, often a gas/plumbing permit, sometimes zoning or HOA approval. HOA approval can take weeks — ask in the first meeting.",
          "Surrounding counties (Madison, Scott, Jessamine, Clark) may be inspected by the state, not the county."
        ],
        videos: [
          { id: "gchq6G5Wc8M", title: "Generator Connection Code Requirements (neutral, ground rod)" }
        ],
        search: "NEC article 702 optional standby generator explained"
      }
    ],
    tasks: [
      "Ask your new employer for a sample permit packet and a completed job file before you start.",
      "Call LFUCG Building Inspection: what does a residential standby generator need, and how long does it take? Repeat for one surrounding county.",
      "Mock site visit on your own home: pick the spot, measure clearances, note gas and electric run lengths."
    ],
    selftest: "The homeowner wants it under the back deck beside the bedroom window so they can't see it. What do you say, and where do you suggest instead?"
  },
  {
    id: "w11",
    weeks: "Weeks 11–12",
    dates: "Feb 9 – Feb 22",
    title: "Sales process, objections, competitors, financing",
    goal: "Have a written in-home presentation and answers to the 10 objections you'll hear most.",
    sections: [
      {
        heading: "The in-home appointment",
        learn: [
          "Discovery: why now? (last outage, medical needs, working from home, sump pump, elderly parent, full freezer)",
          "Walk the home → size and recommend one option plus one up or down → price, financing, timeline → close or set a firm next step.",
          "Your edge: you already run discovery, recommendations and closes as a store manager. Keep the process; swap the product knowledge."
        ],
        videos: [
          { id: "yHxL-rAa9s8", title: "Contractor's Guide to Selling — In-Home Sales Flow" }
        ],
        search: "in-home sales process home improvement contractor"
      },
      {
        heading: "Objections",
        learn: [
          "Script answers for: too expensive / I'll get a portable · we rarely lose power · need to think / talk to spouse · Kohler or Briggs quoted lower · how loud is it · propane cost · resale value · install timeline · maintenance · what if it fails during an outage."
        ],
        videos: [
          { id: "vGaQKkiObJU", title: "Residential Contractor Scripts for Handling Price Objections" },
          { id: "HWX8wnr29aE", title: "How to Handle Price Objections (HVAC School)" },
          { id: "f7iWSFEEiWM", title: "Handling \"I've Got Five Bids\" and Price Pushback" }
        ],
        search: "home standby generator sales objections"
      },
      {
        heading: "Competitors and financing",
        learn: [
          "Kohler, Briggs & Stratton, Champion, Cummins: one strength and one weakness each vs. Generac. Warranty terms side by side.",
          "Learn your dealer's lenders, promo terms and approval process. Most residential deals are financed."
        ],
        videos: [
          { id: "BjX92yy06hA", title: "Generac vs Kohler vs Cummins: Honest Comparison (2026)" },
          { id: "2xMCDrSUmwQ", title: "Four Standby Generators Tested to the Limit" }
        ],
        search: "Generac vs Kohler standby generator dealer comparison"
      }
    ],
    tasks: [
      "Write your discovery questions and a 5-minute presentation. Rehearse it out loud.",
      "Role-play the objections with someone. Record yourself once.",
      "Read 30 one- and two-star reviews of local generator dealers. Every complaint is a promise you can make.",
      "Once hired, ask to enroll in Generac's dealer sales courses (Kitchen Table Selling, D.I.S.C.)."
    ],
    selftest: "Deliver your 5-minute presentation to someone and handle three objections they throw at you."
  }
];

window.FINAL_CHECK = [
  "Explain what a transfer switch does and why backfeeding is dangerous, in under 60 seconds.",
  "Size a heat-pump home and a gas-heat home, and justify each kW choice.",
  "State the NG vs. LP output difference for the 22kW and 26kW.",
  "Give propane runtime on a 500-gal tank at 50% load.",
  "List the placement clearances and three bad locations.",
  "Walk through the 8-step install sequence and who does each step.",
  "Name the permits a Fayette County install needs.",
  "Answer the 10 objections out loud.",
  "Give one strength and one weakness for Kohler, Briggs, Champion and Cummins vs. Generac.",
  "Deliver your 5-minute in-home presentation."
];

window.RESOURCES = [
  { name: "Generac.com — product pages and sizing tool", url: "https://www.generac.com" },
  { name: "Generac support knowledge base", url: "https://support.generac.com" },
  { name: "Generac — minimum propane tank size", url: "https://support.generac.com/articles/Knowledge/What-Is-the-Minimum-Size-of-Propane-Tank-that-Can-Be-Used-with-a-Home-Standby-Generator" },
  { name: "Generac — clearance requirements", url: "https://support.generac.com/articles/Knowledge/What-Should-I-Know-About-Clearance-Requirements-When-Installing-My-Generator" },
  { name: "LFUCG — electrical permits", url: "https://lexingtonky.gov/node/861" },
  { name: "Generac education and training (after hire)", url: "https://generac.com/resources-and-tools/education-and-training" }
];
