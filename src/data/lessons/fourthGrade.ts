import type { Lesson } from "../types";
import { OFFICIAL_TN_STANDARDS_URL } from "../siteContent";

export const FOURTH_GRADE_LESSONS: Lesson[] = [
  {
    slug: "protecting-our-soil",
    gradeSlug: "fourth-grade",
    gradeLabel: "Fourth Grade",
    lessonNumber: 1,
    title: "Protecting Our Soil",
    estimatedTime: "45–50 minutes",
    subjectArea: "Earth Science & Conservation",
    shortDescription:
      "Students investigate why topsoil matters and measure how mulch and growing vegetation reduce water runoff and erosion compared to bare soil.",
    learningObjectives: [
      "Explain how weathering and erosion change landforms and threaten agricultural topsoil.",
      "Compare measured runoff volume and sediment load across three soil treatments: bare soil, mulched soil, and living vegetation.",
      "Recommend conservation practices (no-till farming, cover crops, mulching, contour plowing) backed by experimental evidence.",
    ],
    topics: ["Soil", "Conservation"],
    illustration: "/images/topic-soil.png",
    illustrationAlt:
      "Watercolor soil cross-section showing topsoil layers, roots, earthworm, and trowel",
    standards: [
      {
        code: "4.ESS2.1",
        description:
          "Collect and analyze data from observations to provide evidence that rocks, soils, and sediments are broken into smaller pieces through mechanical weathering and are transported by water, ice, wind, gravity, and vegetation.",
        connection:
          "Students collect quantitative runoff data across three soil-cover conditions to evaluate water transport of soil.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "4.ESS3.2",
        description:
          "Create an argument, using evidence from research, that human activity (farming, mining, building) can affect the land and ocean in positive and/or negative ways.",
        connection:
          "Students evaluate how sustainable agricultural choices—like cover cropping and mulching—positively protect land and waterways.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "3 identical sloped plastic trays or bottle troughs: Tray 1 (Bare Soil), Tray 2 (Soil + Straw/Leaf Mulch), Tray 3 (Soil + Living Grass/Roots)",
        "3 clear 500 mL catch jars and graduated measuring cups",
        "3 equal 300 mL containers of water ('rainstorm')",
        "Coffee filters & funnel (optional, to filter and compare dried sediment weight)",
        "1 copy per student of 'Soil Conservation Investigation and Data Sheet'",
      ],
      prepAhead: [
        "Prepare all three trays at identical slope angles using wooden blocks.",
        "Sprout grass in Tray 3 at least 10 days ahead or fit dense sod cleanly.",
      ],
    },
    instructions: {
      introPrompt:
        "Share this fact: 'It can take hundreds of years for nature to build just one inch of rich topsoil—yet one heavy thunderstorm can wash bare soil away in minutes. Which ground cover protects a farm field best?'",
      steps: [
        "Review weathering vs. erosion and explain why losing topsoil harms both crop yields and nearby rivers.",
        "Introduce the three test fields: Bare Soil (tilled/exposed), Mulched Soil (straw/crop residue left on top), and Living Vegetation (grass/cover crop with living roots).",
        "Have students write testable hypotheses ranking expected runoff clarity and volume.",
        "Pour 300 mL of water evenly across each tray, collect runoff for 2 minutes, and measure total mL and turbidity (clarity).",
        "Analyze results and connect findings to real conservation farming practices on the Soil Conservation Investigation and Data Sheet.",
      ],
      teachingActivities: [
        "Real-World Conservation Match: Connect Tray 2 to 'No-Till / Crop Residue' farming and Tray 3 to 'Cover Crops & Grassed Waterways'.",
        "Sediment Settling Jar: Keep the 3 runoff jars on a windowsill for 24 hours so students can measure the height of settled soil layers!",
      ],
      guidingQuestions: [
        "How did straw mulch protect the soil differently than living grass roots?",
        "Why did Tray 3 produce both less runoff and clearer water?",
        "Based on your evidence, what would you advise a farmer planting on a sloped Tennessee hillside?",
      ],
    },
    handsOnActivity: {
      title: "Three-Tray Soil Conservation Runoff Lab",
      summary:
        "Compare bare soil, mulched soil, and vegetated soil by pouring equal rainstorm volumes over each and measuring runoff clarity and volume.",
      setupInstructions: [
        "Align all three sloped trays side by side with clear catch jars underneath each spout.",
      ],
      studentDirections: [
        "Record your hypothesis ranking Trays 1, 2, and 3 from most to least erosion.",
        "Pour 300 mL of water evenly onto each tray from the same height.",
        "Measure the collected runoff volume (mL), rate water clarity (1 = muddy to 5 = crystal clear), and record sediment height.",
      ],
      discussionQuestions: [
        "Did mulch or living roots slow down water more effectively?",
        "How do conservation practices protect both farmers' soil and local streams?",
      ],
      scienceConnection:
        "Surface residue absorbs raindrop impact while living root networks anchor soil particles and increase water infiltration.",
    },
    worksheet: {
      title: "Soil Conservation Investigation and Data Sheet",
      whenToUse:
        "Use throughout the three-tray experiment to collect data and construct a conservation argument.",
      pdfPath: "/worksheets/fourth-grade/protecting-our-soil-worksheet.pdf",
      layout: "soil-lab-table",
      studentDirections:
        "Record your measurements for all three soil trays and write an evidence-based recommendation for farmers!",
      columns: ["Ground Cover", "Runoff Volume (mL)", "Clarity (1-5)", "Erosion Level"],
      rows: ["Bare Soil", "Mulch / Straw", "Living Grass"],
      prompts: [
        "Claim & Evidence: Which ground cover best protects topsoil, and what data proves it?",
      ],
    },
    assessment: {
      prompt: "Check understanding of erosion evidence and conservation farming.",
      questions: [
        "Compare what happened in the bare soil tray versus the living vegetation tray.",
        "Name two farming practices that reduce soil erosion.",
      ],
      exitTicketPdfPath:
        "/worksheets/fourth-grade/protecting-our-soil-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "The Great Kapok Tree",
          author: "Lynne Cherry",
          url: "https://openlibrary.org/search?q=The+Great+Kapok+Tree+Lynne+Cherry",
        },
        {
          title: "A Log's Life",
          author: "Wendy Pfeffer",
          url: "https://openlibrary.org/search?q=A+Logs+Life+Wendy+Pfeffer",
        },
      ],
      videos: [
        {
          title: "Soil Conservation Videos",
          url: "https://www.nrcs.usda.gov/conservation-basics/natural-resource-concerns/soil",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "USDA Soil Health Classroom Curriculum",
          url: "https://www.nrcs.usda.gov/conservation-basics/natural-resource-concerns/soil",
          kind: "website",
          description: "Official USDA NRCS soil conservation labs, data sheets, and educator guides.",
        },
      ],
    },
  },
  {
    slug: "renewable-energy-on-the-farm",
    gradeSlug: "fourth-grade",
    gradeLabel: "Fourth Grade",
    lessonNumber: 2,
    title: "Renewable Energy on the Farm",
    estimatedTime: "45–50 minutes",
    subjectArea: "Physical Science & Sustainability",
    shortDescription:
      "Students explore how solar, wind, and bioenergy can power modern farms and design a model wind turbine or solar-powered farm.",
    learningObjectives: [
      "Distinguish between renewable energy sources (solar, wind, bioenergy/biogas) and non-renewable fossil fuels.",
      "Explain how farms generate and use renewable energy (solar barn roofs, wind turbines, crop-waste biofuels).",
      "Design and test a paper wind turbine or miniature solar-powered farm layout.",
    ],
    topics: ["Engineering", "Conservation"],
    illustration: "/images/topic-ag-tech.png",
    illustrationAlt:
      "Watercolor farmhouse barn and wind turbine overlooking sunlit green pastures",
    standards: [
      {
        code: "4.ESS3.1",
        description:
          "Obtain and combine information to describe that energy and fuels are derived from natural resources and that some energy and fuel sources are renewable (sunlight, wind, water) and some are not (fossil fuels, minerals).",
        connection:
          "Students classify farm energy sources as renewable vs. non-renewable and analyze real agricultural energy examples.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "4.ETS1.1",
        description:
          "Categorize the effectiveness of design solutions by comparing them to specified criteria for constraints.",
        connection:
          "Students test paper wind-turbine blade shapes or solar panel placement on a model farm to maximize energy capture.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "Cardstock squares, wooden skewers or straws, brass brads/pins, and small paper cups (for model wind turbines)",
        "Cardboard farm base + aluminum foil / dark blue paper ('solar panels') + clay",
        "1 classroom desk fan (or hair dryer on cool setting) to test wind turbine spin",
        "1 copy per student of 'Renewable Energy Comparison Chart'",
      ],
      prepAhead: [
        "Prepare a safe fan testing station so groups can test their paper wind turbines at a consistent distance.",
      ],
    },
    instructions: {
      introPrompt:
        "Ask students: 'Barns, milk coolers, irrigation pumps, and greenhouses need electricity every day. Look out across an open farm field—what natural energy sources are shining and blowing right there for free?'",
      steps: [
        "Contrast renewable resources (sunlight, wind, biomass/bioenergy—naturally replenished) with non-renewable resources (coal, oil, natural gas).",
        "Explain three ways farms harness renewable energy: 1. Solar panels on barn roofs, 2. Wind turbines on windy ridges, 3. Bioenergy (turning corn/soybeans or animal manure methane into fuel & electricity).",
        "Guide students to build either a pinwheel/blade wind turbine tested in front of the fan OR a miniature farm layout placing solar panels and wind turbines in optimal open locations.",
        "Evaluate pros, cons, and weather trade-offs of each energy type on the Renewable Energy Comparison Chart.",
      ],
      teachingActivities: [
        "Blade Angle Test: Compare flat blades vs. slightly tilted blades in front of the fan to see which spins faster!",
        "Sun Shade Check: Discuss why placing solar panels south-facing and away from tall oak trees boosts energy output.",
      ],
      guidingQuestions: [
        "Why might a farm combine solar panels AND wind turbines instead of relying on only one?",
        "How does bioenergy connect crop farming directly to fuel?",
        "What are the trade-offs (cost, weather dependence) of renewable farm energy?",
      ],
    },
    handsOnActivity: {
      title: "Model Renewable-Energy Farm & Wind Turbine",
      summary:
        "Design a paper wind turbine or miniature solar-powered farm model and test how blade angles or placement capture renewable energy.",
      setupInstructions: [
        "Set up craft supplies at tables and place one fan testing station at the front of the room.",
      ],
      studentDirections: [
        "Choose a renewable farm challenge: build a spinning paper wind turbine OR design a solar/wind farm layout.",
        "If building a turbine, test your blades at the fan station and adjust blade tilt for smooth spinning.",
        "Complete the Renewable Energy Comparison Chart comparing solar, wind, and bioenergy.",
      ],
      discussionQuestions: [
        "What design adjustment made your wind turbine spin more smoothly?",
        "Which renewable energy source fits your region's weather best?",
      ],
      scienceConnection:
        "Energy can be converted from renewable natural resources (sunlight, wind, biomass) into usable electricity and fuel for agriculture.",
    },
    worksheet: {
      title: "Renewable Energy Comparison Chart",
      whenToUse:
        "Use after exploring energy types and testing the farm model.",
      pdfPath:
        "/worksheets/fourth-grade/renewable-energy-on-the-farm-worksheet.pdf",
      layout: "comparison-table",
      studentDirections:
        "Compare Solar, Wind, and Bioenergy on the farm by filling in each column and answering the reflection question!",
      columns: ["Energy Source", "Renewable?", "How Farms Use It", "One Challenge"],
      rows: ["Solar Energy", "Wind Energy", "Bioenergy / Biogas"],
      prompts: [
        "Which combination of renewable energy would you recommend for a dairy farm, and why?",
      ],
    },
    assessment: {
      prompt: "Assess ability to distinguish renewable vs. non-renewable farm energy.",
      questions: [
        "What makes wind and solar energy 'renewable' compared to diesel fuel or coal?",
        "Give one example of how bioenergy uses agricultural products or farm waste.",
      ],
      exitTicketPdfPath:
        "/worksheets/fourth-grade/renewable-energy-on-the-farm-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "The Boy Who Harnessed the Wind",
          author: "William Kamkwamba and Bryan Mealer",
          url: "https://openlibrary.org/search?q=The+Boy+Who+Harnessed+the+Wind+William+Kamkwamba",
        },
        {
          title: "The Omnivore's Dilemma: Young Readers Edition",
          author: "Michael Pollan",
          url: "https://openlibrary.org/search?q=The+Omnivores+Dilemma+Young+Readers+Edition+Michael+Pollan",
        },
      ],
      videos: [
        {
          title: "Renewable Energy on Farms",
          url: "https://www.myamericanfarm.org/",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "My American Farm",
          url: "https://www.myamericanfarm.org/",
          kind: "website",
          description: "Interactive farm energy, sustainability, and STEM learning games.",
        },
      ],
    },
  },
  {
    slug: "water-conservation-in-agriculture",
    gradeSlug: "fourth-grade",
    gradeLabel: "Fourth Grade",
    lessonNumber: 3,
    title: "Water Conservation in Agriculture",
    estimatedTime: "50 minutes",
    subjectArea: "Engineering & Earth Science",
    shortDescription:
      "Students investigate why freshwater conservation matters in farming and design two irrigation prototypes to compare how much water each design uses.",
    learningObjectives: [
      "Explain why freshwater is a limited resource and how agriculture depends on smart water stewardship.",
      "Build and compare two irrigation methods (flood/channel watering vs. targeted drip watering).",
      "Analyze quantitative water-use data to determine which engineering design conserves more water.",
    ],
    topics: ["Conservation", "Engineering"],
    illustration: "/images/accent-garden.png",
    illustrationAlt:
      "Watercolor watering can, garden tools, seed packets, and green seedlings",
    standards: [
      {
        code: "4.ESS3.2",
        description:
          "Create an argument, using evidence from research, that human activity (farming, mining, building) can affect the land and ocean in positive and/or negative ways.",
        connection:
          "Students evaluate how targeted drip irrigation reduces water waste and runoff pollution compared to open flooding.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "4.ETS1.1",
        description:
          "Categorize the effectiveness of design solutions by comparing them to specified criteria for constraints.",
        connection:
          "Students test and rank competing irrigation designs based on water efficiency and even crop delivery.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "2 foil pans per team, each holding 3 potted/cup 'crops' (dry soil cups with small drainage holes or sponges)",
        "Straws, pushpins (teacher-supervised pinhole poking), plastic tubing, small cups, tape",
        "Graduated measuring cups with 300 mL water for each test",
        "1 copy per student of 'Water Conservation Engineering Sheet'",
      ],
      prepAhead: [
        "Pre-poke tiny drip holes in sample straws if pushpins are not used by students directly.",
      ],
    },
    instructions: {
      introPrompt:
        "Show a globe and remind students: 'Over 97% of Earth's water is salty ocean water, and most freshwater is frozen in glaciers! Less than 1% is easy-to-reach freshwater for drinking and growing food. How can farmers make every drop count?'",
      steps: [
        "Compare real farm watering methods: Flood/Furrow irrigation vs. Overhead Sprinklers vs. Precision Drip Irrigation.",
        "Explain the investigation: Each team tests Design A (Open Channel/Pour watering) against Design B (Targeted Drip Straw system) to moisten 3 crop spots evenly.",
        "Measure how many mL of water it takes to wet all 3 crop sponges AND how much excess water spills unused into the pan.",
        "Calculate water efficiency and compare team data on the board.",
        "Complete the Water Conservation Engineering Sheet.",
      ],
      teachingActivities: [
        "Evaporation Math Talk: Discuss why watering early in the morning or at root level saves gallons compared to midday spraying.",
        "Moisture Sensor Connection: Introduce how modern farmers use soil moisture sensors so pumps only run when roots are dry.",
      ],
      guidingQuestions: [
        "Which design left more wasted water puddled in the pan?",
        "How does targeted drip irrigation also prevent soil nutrients from washing away?",
        "What constraints might a real farmer face when choosing an irrigation system?",
      ],
    },
    handsOnActivity: {
      title: "Water-Efficiency Irrigation Comparison",
      summary:
        "Design a targeted drip irrigation system and compare how much water it uses versus an open-channel watering design.",
      setupInstructions: [
        "Give each group two trays with 3 dry crop sponges, measuring cups, straws, tape, and a reservoir cup.",
      ],
      studentDirections: [
        "Test Design A (open channel/pour) to wet all 3 crop sponges and measure total water poured minus wasted pan runoff.",
        "Build Design B using sealed straws with tiny pinholes positioned directly over each crop sponge.",
        "Measure water used and wasted runoff for Design B and record your comparison.",
      ],
      discussionQuestions: [
        "By how many milliliters did Design B reduce water waste?",
        "How could you make your drip system even more precise?",
      ],
      scienceConnection:
        "Targeted engineering solutions minimize water waste and soil runoff while maintaining healthy crop hydration.",
    },
    worksheet: {
      title: "Water Conservation Engineering Sheet",
      whenToUse:
        "Use to sketch both designs and compare water-efficiency measurements.",
      pdfPath:
        "/worksheets/fourth-grade/water-conservation-in-agriculture-worksheet.pdf",
      layout: "engineering-blueprint",
      studentDirections:
        "Sketch your Drip Irrigation prototype, record mL used vs. wasted for Design A and Design B, and write your conservation conclusion!",
      prompts: [
        "Design A (Open Pour) — Total Used: _____ mL | Wasted Runoff: _____ mL",
        "Design B (Drip System) — Total Used: _____ mL | Wasted Runoff: _____ mL",
        "Which design conserved more water, and why?",
      ],
    },
    assessment: {
      prompt: "Check understanding of freshwater limits and irrigation efficiency.",
      questions: [
        "Why is drip irrigation more water-efficient than open-field flooding?",
        "Name one additional way farmers conserve water besides drip tubing.",
      ],
      exitTicketPdfPath:
        "/worksheets/fourth-grade/water-conservation-in-agriculture-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "One Well: The Story of Water on Earth",
          author: "Rochelle Strauss",
          url: "https://openlibrary.org/search?q=One+Well+The+Story+of+Water+on+Earth+Rochelle+Strauss",
        },
        {
          title: "A Drop of Water",
          author: "Walter Wick",
          url: "https://openlibrary.org/search?q=A+Drop+of+Water+Walter+Wick",
        },
      ],
      videos: [
        {
          title: "Soil Conservation Videos",
          url: "https://www.nrcs.usda.gov/conservation-basics/natural-resource-concerns/soil",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "USDA Natural Resources Conservation Service",
          url: "https://www.nrcs.usda.gov/conservation-basics/natural-resource-concerns/soil",
          kind: "website",
          description: "Water and soil conservation resources for K–12 educators.",
        },
      ],
    },
  },
  {
    slug: "agricultural-technology-farming-in-the-future",
    gradeSlug: "fourth-grade",
    gradeLabel: "Fourth Grade",
    lessonNumber: 4,
    title: "Agricultural Technology: Farming in the Future",
    estimatedTime: "45–50 minutes",
    subjectArea: "Engineering, Technology & STEM",
    shortDescription:
      "Students explore GPS, agricultural drones, soil sensors, and precision agriculture, then design a model smart farm that solves real farming challenges.",
    learningObjectives: [
      "Describe how precision agriculture tools (GPS tractors, crop-scouting drones, soil moisture sensors, automated feeders) work.",
      "Explain how technology helps farmers grow more food using less water, fuel, and fertilizer.",
      "Design a model 'Smart Farm' integrating at least three precision agriculture technologies.",
    ],
    topics: ["Engineering", "Conservation"],
    illustration: "/images/grade-4.png",
    illustrationAlt:
      "Watercolor sage-green farm tractor beside sunflowers and precision crop rows",
    standards: [
      {
        code: "4.ETS2.1",
        description:
          "Use appropriate tools and measurements to build a model.",
        connection:
          "Students plan and construct a scaled smart-farm model integrating sensors, drones, and GPS-guided equipment.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "4.ETS1.1",
        description:
          "Categorize the effectiveness of design solutions by comparing them to specified criteria for constraints.",
        connection:
          "Students select specific technologies to solve targeted farm constraints such as drought, pest outbreaks, or steep terrain.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "Poster paper or cardboard bases (1 per group)",
        "Craft supplies (craft sticks, foil, yarn, small boxes, markers, sticky-note tech labels)",
        "Ag-Tech Spotlight Cards (GPS Auto-Steer Tractor, Crop-Scouting Drone, Soil Moisture Sensor, Automated Greenhouse, Robotic Milker)",
        "1 copy per student of 'Agricultural Technology Research Sheet'",
      ],
      prepAhead: [
        "Print sets of the 5 Ag-Tech Spotlight Cards for student research.",
      ],
    },
    instructions: {
      introPrompt:
        "Ask students: 'When you picture a farmer, you might picture boots and a tractor—but did you know modern tractors use GPS satellites, and farmers fly drones to check leaf health? Today you are agricultural technology engineers!'",
      steps: [
        "Introduce the concept of 'Precision Agriculture'—giving each plant or animal exactly what it needs, right where and when it needs it.",
        "Walk through 5 real ag technologies using Spotlight Cards: GPS Guidance (avoids overlapping tractor passes, saving fuel), Drones (spot dry patches or pests early), Soil Sensors (measure moisture & nutrients), Automated Greenhouses (control temperature/light), and Dairy Activity Collars (track cow health).",
        "Challenge teams to design a Model Smart Farm on a cardboard or poster base that includes at least 3 technologies solving real farm problems.",
        "Have teams present their Smart Farm and explain how each tool helps farmers AND the environment.",
        "Complete the Agricultural Technology Research Sheet.",
      ],
      teachingActivities: [
        "GPS Row Accuracy Game: Show how straight GPS rows prevent wasting seeds and fertilizer by eliminating overlap.",
        "Tech Problem-Solver Match: Pair farm problems (hidden pest spot, wasted water, cold snap) with the best ag-tech tool.",
      ],
      guidingQuestions: [
        "How can a drone save a farmer time on a 500-acre field?",
        "How does precision agriculture protect local rivers and save fuel?",
        "What new farm technology do you wish someone would invent next?",
      ],
    },
    handsOnActivity: {
      title: "Smart Farm Design Challenge",
      summary:
        "Research modern precision agriculture tools and design a labeled model smart farm showing how technology helps farmers and protects resources.",
      setupInstructions: [
        "Place Ag-Tech Spotlight Cards, cardboard bases, craft supplies, and markers at each table.",
      ],
      studentDirections: [
        "Read the Ag-Tech Spotlight Cards and choose at least 3 technologies for your farm.",
        "Build or map your Model Smart Farm with labeled zones (crops, livestock, water/energy, tech station).",
        "Record what problem each technology solves on your Agricultural Technology Research Sheet.",
      ],
      discussionQuestions: [
        "How do your chosen technologies work together as a system?",
        "What skills would a future agricultural engineer or farmer need to run your farm?",
      ],
      scienceConnection:
        "Sensors, aerial imaging, and GPS engineering turn real-time data into smarter, lower-waste agricultural decisions.",
    },
    worksheet: {
      title: "Agricultural Technology Research Sheet",
      whenToUse:
        "Use during Spotlight Card research and Smart Farm planning.",
      pdfPath:
        "/worksheets/fourth-grade/agricultural-technology-farming-in-the-future-worksheet.pdf",
      layout: "farm-planning-grid",
      studentDirections:
        "Research three agricultural technologies, explain how each helps farmers and the Earth, and map your Smart Farm below!",
      prompts: [
        "Technology 1 & Problem It Solves:",
        "Technology 2 & Problem It Solves:",
        "Technology 3 & Problem It Solves:",
        "Sketch your Model Smart Farm map below with a clear key/legend.",
      ],
    },
    assessment: {
      prompt: "Check understanding of precision agriculture and technology trade-offs.",
      questions: [
        "Explain what 'precision agriculture' means in your own words.",
        "How does a soil moisture sensor or GPS tractor reduce waste on a farm?",
      ],
      exitTicketPdfPath:
        "/worksheets/fourth-grade/agricultural-technology-farming-in-the-future-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "The Boy Who Harnessed the Wind",
          author: "William Kamkwamba and Bryan Mealer",
          url: "https://openlibrary.org/search?q=The+Boy+Who+Harnessed+the+Wind+William+Kamkwamba",
        },
      ],
      videos: [
        {
          title: "Precision Agriculture and Technology",
          url: "https://agclassroom.org/matrix/",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "My American Farm Agricultural Technology Resources",
          url: "https://www.myamericanfarm.org/",
          kind: "website",
          description: "Ag-tech careers, precision farming games, and STEM guides.",
        },
      ],
    },
  },
  {
    slug: "from-tree-to-paper",
    gradeSlug: "fourth-grade",
    gradeLabel: "Fourth Grade",
    lessonNumber: 5,
    title: "From Tree to Paper",
    estimatedTime: "50 minutes (+ overnight drying)",
    subjectArea: "Earth Science & Natural Resources",
    shortDescription:
      "Students explore forestry as an agricultural industry, learn how wood fibers become paper, and make their own recycled paper using pulp and mesh screens.",
    learningObjectives: [
      "Identify managed timber/tree farms as a renewable agricultural crop.",
      "Describe the physical steps of pulping, pressing, and drying plant fibers into paper.",
      "Compare virgin paper production with paper recycling and explain environmental conservation benefits.",
    ],
    topics: ["Plants", "Conservation"],
    illustration: "/images/topic-cotton.png",
    illustrationAlt:
      "Watercolor natural plant fibers, spun yarn, and woven material on warm cream paper",
    standards: [
      {
        code: "4.ESS3.1",
        description:
          "Obtain and combine information to describe that energy and fuels are derived from natural resources and that some energy and fuel sources are renewable and some are not.",
        connection:
          "Students examine trees as a renewable agricultural crop that must be sustainably replanted and recycled.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "4.ESS3.2",
        description:
          "Create an argument, using evidence from research, that human activity can affect the land and ocean in positive and/or negative ways.",
        connection:
          "Students analyze how recycling paper saves trees, water, and energy while reducing landfill waste.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "Scrap classroom paper torn into small 1-inch squares (2–3 handfuls per batch)",
        "Warm water and 1 classroom blender (teacher-operated only)",
        "Shallow plastic tub, window-screen mesh frame (deckle), and absorbent towels/sponges",
        "Optional: tiny wildflower seeds or dried petals to press into handmade paper",
        "1 copy per student of 'Paper Production and Recycling Observation Sheet'",
      ],
      prepAhead: [
        "Soak torn scrap paper in warm water for 1–2 hours beforehand so it blends smoothly into soft pulp.",
        "Build simple mesh screens by stretching fiberglass window screening over small picture frames or embroidery hoops.",
      ],
    },
    instructions: {
      introPrompt:
        "Hold up a sheet of notebook paper and ask: 'Did you know forestry—growing and caring for trees—is part of agriculture? How do tough tree trunks become thin sheets of paper we can write on, and how can we turn old paper back into brand-new paper?'",
      steps: [
        "Explain how sustainably managed tree farms plant new seedlings after harvesting timber so forests keep growing, capturing carbon, and protecting soil.",
        "Compare wood cellulose fibers under a hand lens with torn wet paper edges—students can actually see tiny hair-like fibers interlocking!",
        "Teacher blends soaked scrap paper + warm water into gray/cream paper pulp and pours it into the water tub.",
        "Guide student pairs to dip the mesh screen horizontally, lift a thin even layer of pulp, press gently with a sponge/towel to blot water, and transfer onto wax paper or felt to dry overnight.",
        "Complete the Paper Production and Recycling Observation Sheet.",
      ],
      teachingActivities: [
        "Torn-Edge Fiber Check: Tear a scrap of construction paper slowly and inspect the fuzzy fibers along the edge with a hand lens.",
        "Recycling Impact Math: Discuss how recycling 1 ton of paper saves about 17 mature trees and thousands of gallons of water.",
      ],
      guidingQuestions: [
        "What keeps the tiny wet paper fibers stuck together once the water dries?",
        "How did blending and soaking turn stiff scrap paper back into soft pulp?",
        "Why is planting new trees AND recycling used paper both important?",
      ],
    },
    handsOnActivity: {
      title: "Classroom Recycled Paper Making",
      summary:
        "Make recycled paper from shredded scrap paper pulp, water, and a mesh screen frame while observing fiber bonding.",
      setupInstructions: [
        "Set up a wet-station table with the pulp tub, mesh frames, sponges, towels, and labeled drying sheets.",
      ],
      studentDirections: [
        "Stir the pulp in the tub gently so fibers float evenly.",
        "Slide your mesh frame beneath the surface, lift straight up to catch a thin layer of pulp, and let water drip.",
        "Press a sponge gently over the back of the screen to remove extra water, flip onto a labeled towel/wax sheet, and let dry overnight.",
      ],
      discussionQuestions: [
        "How does your dry handmade paper feel compared to factory notebook paper?",
        "What did you observe about the plant fibers under a magnifying lens?",
      ],
      scienceConnection:
        "Cellulose plant fibers interlock via hydrogen bonding as water evaporates, allowing paper to be repeatedly recycled.",
    },
    worksheet: {
      title: "Paper Production and Recycling Observation Sheet",
      whenToUse:
        "Use before blending pulp, during paper-making, and after sheets dry overnight.",
      pdfPath: "/worksheets/fourth-grade/from-tree-to-paper-worksheet.pdf",
      layout: "observation-journal",
      studentDirections:
        "Observe and sketch each stage of paper recycling, then write two ways your class can reduce paper waste!",
      prompts: [
        "Step 1: Dry Torn Scrap Paper (describe fibers):",
        "Step 2: Wet Blended Pulp (how did it change?):",
        "Step 3: Pressed on Mesh Screen:",
        "Step 4: Dry Recycled Paper (compare texture & strength):",
      ],
    },
    assessment: {
      prompt: "Check understanding of forestry as agriculture and paper recycling.",
      questions: [
        "Why are sustainably managed tree farms considered a renewable resource?",
        "Explain two environmental benefits of recycling paper.",
      ],
      exitTicketPdfPath:
        "/worksheets/fourth-grade/from-tree-to-paper-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "The Tree Farmer",
          author: "Chuck Leavell and Nicholas Cravotta",
          url: "https://openlibrary.org/search?q=The+Tree+Farmer+Chuck+Leavell",
        },
        {
          title: "The Great Kapok Tree",
          author: "Lynne Cherry",
          url: "https://openlibrary.org/search?q=The+Great+Kapok+Tree+Lynne+Cherry",
        },
      ],
      videos: [
        {
          title: "How Paper Is Made",
          url: "https://agclassroom.org/matrix/",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "Tennessee Fourth Grade Agriculture Curriculum (NAITC Matrix)",
          url: "https://agclassroom.org/matrix/",
          kind: "website",
          description: "Forestry, paper-making, and natural resource conservation lessons.",
        },
      ],
    },
  },
  {
    slug: "the-science-of-food-preservation",
    gradeSlug: "fourth-grade",
    gradeLabel: "Fourth Grade",
    lessonNumber: 6,
    title: "The Science of Food Preservation",
    estimatedTime: "45 minutes (+ next-day weigh-in)",
    subjectArea: "Physical Science & Food Science",
    shortDescription:
      "Students investigate how dehydration preserves agricultural harvests by comparing grapes and raisins, weighing samples, and testing moisture reabsorption.",
    learningObjectives: [
      "Explain why farmers and food scientists preserve crops (drying, canning, freezing, pickling) to prevent spoilage.",
      "Measure mass and volume differences between fresh grapes and dried raisins.",
      "Conduct a controlled experiment testing what happens when dried raisins are soaked in water overnight.",
    ],
    topics: ["Food Systems", "Plants"],
    illustration: "/images/topic-food-basket.png",
    illustrationAlt:
      "Watercolor harvest basket filled with farm produce, apples, carrots, wheat, and eggs",
    standards: [
      {
        code: "4.PS3.1",
        description:
          "Use evidence to explain the cause and effect relationship between the speed of an object and the energy of an object.",
        connection:
          "Students relate thermal energy (sun/dehydrator heat) to water evaporation and connect mass conservation during moisture changes.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "4.ETS2.1",
        description:
          "Use appropriate tools and measurements to build a model or conduct an investigation.",
        connection:
          "Students use digital/balance scales, hand lenses, and graduated cups to collect precise mass data on grapes vs. raisins.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "10 fresh seedless grapes and 10 raisins per group",
        "Digital gram scale or pan balance (1 per 2 groups)",
        "Small clear plastic cups with 50 mL water (for soaking raisins)",
        "Hand lenses and paper towels",
        "1 copy per student of 'Scientific Investigation and Hypothesis Sheet'",
      ],
      prepAhead: [
        "Pre-portion 10 grapes and 10 raisins into small labeled cups for each team.",
        "Check student allergies before handling food samples.",
      ],
    },
    instructions: {
      introPrompt:
        "Hold up a plump grape next to a wrinkled raisin and ask: 'Both of these started as the exact same fruit on a vine! Why can raisins sit safely in a pantry for months while fresh grapes spoil in a week?'",
      steps: [
        "Introduce food preservation methods used across agricultural history: drying/dehydrating (raisins, jerky, herbs), freezing, canning, and refrigeration.",
        "Explain the science: bacteria and mold need moisture to grow—removing water slows down spoilage dramatically.",
        "Have teams weigh 10 fresh grapes and 10 raisins on a gram scale, record mass differences, and observe skin wrinkles with hand lenses.",
        "Form a hypothesis: What will happen if we place 10 raisins in 50 mL of water overnight? Weigh the raisins before soaking, place in water, and re-weigh after 24 hours (or 40 minutes for an initial swell check).",
        "Record data and conclusions on the Scientific Investigation and Hypothesis Sheet.",
      ],
      teachingActivities: [
        "Percent Water Loss Math: Compare the mass of 10 grapes vs. 10 raisins to estimate how much of a grape's weight was water!",
        "Pantry Preservation Hunt: Name 5 dried, canned, or frozen farm foods students have seen at home.",
      ],
      guidingQuestions: [
        "How much lighter were 10 raisins than 10 grapes? Where did that missing mass go?",
        "Why did the raisins swell back up when soaked in water?",
        "How does food preservation help farmers sell harvests year-round and reduce food waste?",
      ],
    },
    handsOnActivity: {
      title: "Grape vs. Raisin Mass & Rehydration Lab",
      summary:
        "Compare fresh grapes and dried raisins, weigh samples, and investigate mass changes when raisins are placed in water.",
      setupInstructions: [
        "Set out 10 grapes, 10 raisins, gram scales, hand lenses, and water cups per lab group.",
      ],
      studentDirections: [
        "Weigh 10 grapes and record their mass in grams; then weigh 10 raisins and record their mass.",
        "Write your hypothesis predicting what will happen to the raisins' mass and texture after soaking in water.",
        "Place the 10 raisins in a cup with 50 mL water; check after 30 minutes and again the next morning, blotting dry before weighing.",
      ],
      discussionQuestions: [
        "Did the soaked raisins regain all the mass of the original grapes, or part of it?",
        "How does removing water help preserve agricultural crops?",
      ],
      scienceConnection:
        "Dehydration removes water mass to inhibit microbial spoilage, while osmosis allows dried fruit cells to reabsorb water.",
    },
    worksheet: {
      title: "Scientific Investigation and Hypothesis Sheet",
      whenToUse:
        "Use from initial grape/raisin weighing through next-day soaked raisin measurements.",
      pdfPath:
        "/worksheets/fourth-grade/the-science-of-food-preservation-worksheet.pdf",
      layout: "comparison-table",
      studentDirections:
        "Write your hypothesis, record mass in grams for each sample, and summarize how dehydration preserves farm foods!",
      columns: ["Sample (10 Pieces)", "Mass (grams)", "Size & Texture", "Moisture Level"],
      rows: ["10 Fresh Grapes", "10 Dry Raisins", "10 Soaked Raisins"],
      prompts: [
        "My Hypothesis (before soaking):",
        "Conclusion: How does dehydration help farmers preserve food and reduce waste?",
      ],
    },
    assessment: {
      prompt: "Check understanding of dehydration, mass changes, and food preservation.",
      questions: [
        "Why do grapes weigh much more than the same number of raisins?",
        "How does removing moisture keep dried foods from spoiling quickly?",
      ],
      exitTicketPdfPath:
        "/worksheets/fourth-grade/the-science-of-food-preservation-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "The Omnivore's Dilemma: Young Readers Edition",
          author: "Michael Pollan",
          url: "https://openlibrary.org/search?q=The+Omnivores+Dilemma+Young+Readers+Edition+Michael+Pollan",
        },
        {
          title: "The Story of Seeds",
          author: "Nancy F. Castaldo",
          url: "https://openlibrary.org/search?q=The+Story+of+Seeds+Nancy+Castaldo",
        },
      ],
      videos: [
        {
          title: "My American Farm Educational Games",
          url: "https://www.myamericanfarm.org/",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "Tennessee Fourth Grade Agriculture Curriculum (NAITC Matrix)",
          url: "https://agclassroom.org/matrix/",
          kind: "website",
          description: "Food science, preservation, and agricultural investigation lessons.",
        },
      ],
    },
  },
  {
    slug: "designing-a-sustainable-farm",
    gradeSlug: "fourth-grade",
    gradeLabel: "Fourth Grade",
    lessonNumber: 7,
    title: "Designing a Sustainable Farm",
    estimatedTime: "50 minutes",
    subjectArea: "Ecosystems, Engineering & Conservation",
    shortDescription:
      "As a capstone design challenge, students design a sustainable farm balancing food production with soil protection, water conservation, renewable energy, and pollinator habitats.",
    learningObjectives: [
      "Define agricultural sustainability as producing food and fiber while protecting soil, water, energy, and ecosystems for future generations.",
      "Integrate multiple conservation strategies (cover crops, drip irrigation, compost recycling, pollinator strips, renewable power, rotational grazing) into a cohesive farm blueprint.",
      "Justify design choices using scientific evidence from previous units.",
    ],
    topics: ["Conservation", "Engineering", "Soil", "Pollination", "Food Systems"],
    illustration: "/images/accent-barn.png",
    illustrationAlt:
      "Watercolor red farmhouse barn with wooden fence, golden sunflowers, and green sprouts",
    standards: [
      {
        code: "4.ESS3.2",
        description:
          "Create an argument, using evidence from research, that human activity (farming, mining, building) can affect the land and ocean in positive and/or negative ways.",
        connection:
          "Students design a farm blueprint demonstrating how positive land-management practices protect watersheds, soil, and wildlife.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "4.LS2.4",
        description:
          "Develop and use models to determine the effects of introducing a species to, or removing a species from, an ecosystem.",
        connection:
          "Students incorporate native pollinator wildflower strips and beneficial insects into their farm ecosystem plan.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "Large grid/blueprint paper or 11x17 poster sheets (1 per team or student)",
        "Colored pencils, rulers, and Sustainable Farm Element Cards",
        "1 copy per student of 'Sustainable Farm Planning Blueprint'",
      ],
      prepAhead: [
        "Set up a checklist on the board listing the 5 required farm zones: Crops, Livestock, Water Conservation, Pollinator Habitat, and Soil Protection.",
      ],
    },
    instructions: {
      introPrompt:
        "Ask students: 'Imagine you are planning a farm that doesn't just produce great food this year—it stays healthy 50 and 100 years from now! How can crops, livestock, bees, water, and soil all help each other on one farm?'",
      steps: [
        "Synthesize key ideas from Fourth Grade science: soil conservation (mulch & cover crops), water conservation (rain barrels & drip irrigation), renewable energy (solar/wind), nutrient cycling (composting & rotational grazing), and biodiversity (pollinator wildflower borders).",
        "Introduce the Sustainable Farm Planning Blueprint and review the 5 required zones.",
        "Have pairs or individuals map out their farm thoughtfully—for example, placing pollinator strips next to fruit orchards, compost bins near vegetable beds, trees/buffers along any stream to stop erosion, and solar panels on the barn roof.",
        "Host a brief 'Farm Expo' gallery walk where students explain two smart connections on their blueprint.",
      ],
      teachingActivities: [
        "Closed-Loop Farm Connections: Draw arrows showing how cow manure composts into fertilizer for crops, and crop stalks become animal bedding!",
        "Stream Buffer Check: Verify every farm blueprint leaves grassy trees or buffers beside creeks to keep water clean.",
      ],
      guidingQuestions: [
        "Why did you place your pollinator habitat near your fruit and vegetable fields?",
        "How does your farm protect nearby creeks or streams from muddy soil runoff?",
        "What makes a farm truly 'sustainable' over many generations?",
      ],
    },
    handsOnActivity: {
      title: "Sustainable Farm Blueprint Studio",
      summary:
        "Design a complete farm blueprint integrating crops, livestock, water conservation, pollinator habitats, and soil protection.",
      setupInstructions: [
        "Provide Sustainable Farm Planning Blueprints, colored pencils, rulers, and reference cards at each table.",
      ],
      studentDirections: [
        "Map all 5 required zones onto your Sustainable Farm Planning Blueprint: Crops, Livestock, Water Conservation, Pollinator Habitat, and Soil Protection.",
        "Add renewable energy and a compost/recycling station.",
        "Draw arrows showing at least two ways different parts of your farm help each other.",
      ],
      discussionQuestions: [
        "Which connection on your blueprint are you proudest of?",
        "How did everything you learned about soil, water, pollinators, and technology come together here?",
      ],
      scienceConnection:
        "Sustainable agriculture mirrors natural ecosystems by cycling nutrients, conserving water and energy, and supporting biodiversity.",
    },
    worksheet: {
      title: "Sustainable Farm Planning Blueprint",
      whenToUse:
        "Use as the primary planning map and reflection guide for the capstone Sustainable Farm design project.",
      pdfPath:
        "/worksheets/fourth-grade/designing-a-sustainable-farm-worksheet.pdf",
      layout: "farm-planning-grid",
      studentDirections:
        "Design your sustainable farm on the grid below! Include all 5 required systems and label your conservation choices.",
      prompts: [
        "Checklist: [ ] Crops (cover crops/rotation)  [ ] Livestock Care  [ ] Water Conservation  [ ] Pollinator Habitat  [ ] Soil Protection  [ ] Renewable Energy",
        "Explain two ways your farm protects natural resources while producing food:",
      ],
    },
    assessment: {
      prompt: "Evaluate holistic understanding of sustainable agriculture and conservation.",
      questions: [
        "Name three practices on your blueprint that protect soil, water, or wildlife.",
        "Explain how crops and livestock can help support one another on a sustainable farm.",
      ],
      exitTicketPdfPath:
        "/worksheets/fourth-grade/designing-a-sustainable-farm-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "The Omnivore's Dilemma: Young Readers Edition",
          author: "Michael Pollan",
          url: "https://openlibrary.org/search?q=The+Omnivores+Dilemma+Young+Readers+Edition+Michael+Pollan",
        },
        {
          title: "One Well: The Story of Water on Earth",
          author: "Rochelle Strauss",
          url: "https://openlibrary.org/search?q=One+Well+The+Story+of+Water+on+Earth+Rochelle+Strauss",
        },
      ],
      videos: [
        {
          title: "My American Farm Educational Games",
          url: "https://www.myamericanfarm.org/",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "My American Farm",
          url: "https://www.myamericanfarm.org/",
          kind: "website",
          description: "Sustainability and agricultural stewardship games for elementary classrooms.",
        },
        {
          title: "National Agriculture in the Classroom",
          url: "https://agclassroom.org/matrix/",
          kind: "website",
          description: "Sustainable agriculture and environmental stewardship curriculum units.",
        },
      ],
    },
  },
];
