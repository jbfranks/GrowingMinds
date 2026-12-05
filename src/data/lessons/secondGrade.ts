import type { Lesson } from "../types";
import { OFFICIAL_TN_STANDARDS_URL } from "../siteContent";

export const SECOND_GRADE_LESSONS: Lesson[] = [
  {
    slug: "who-grew-my-soup",
    gradeSlug: "second-grade",
    gradeLabel: "Second Grade",
    lessonNumber: 1,
    title: "Who Grew My Soup?",
    estimatedTime: "40–45 minutes",
    subjectArea: "Life Science & Food Systems",
    shortDescription:
      "Students explore the vegetables inside a bowl of soup, identify where they grow and how they are harvested, and match each vegetable to the plant part we eat.",
    learningObjectives: [
      "Classify common vegetables by the plant part eaten: root, stem, leaf, flower, fruit, or seed.",
      "Trace soup ingredients from farm fields to kitchens.",
      "Explain how each plant structure supports the plant's survival and growth.",
    ],
    topics: ["Plants", "Food Systems"],
    illustration: "/images/topic-food-basket.png",
    illustrationAlt:
      "Watercolor harvest basket filled with carrots, apples, wheat, milk, and eggs",
    standards: [
      {
        code: "2.LS1.1",
        description:
          "Use evidence and observations to explain that many animals use their body parts and senses in different ways to see, hear, grasp objects, protect themselves, move from place to place, and seek, find, and take in food, water, and air.",
        connection:
          "Students connect plant structures (roots, stems, leaves, flowers, seeds) to how plants take in water and sunlight and provide nutritious vegetables.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "2.LS2.1",
        description:
          "Develop and use models to compare how animals depend on their surroundings and other living things to meet their needs in the places they live.",
        connection:
          "Students examine how people depend on farm-grown crops and agricultural workers for healthy foods like vegetable soup.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "Picture book 'Who Grew My Soup?' by Tom Darbyshire (or vegetable cards)",
        "6 large plant-part station mats labeled: Roots, Stems, Leaves, Flowers, Fruits, Seeds",
        "Vegetable picture cards (carrots, potatoes, celery, spinach, broccoli, tomatoes, peas, corn, onions)",
        "1 large paper soup pot cutout for the classroom bulletin board or rug",
        "1 copy per student of 'Vegetable Identification and Plant Parts Worksheet'",
      ],
      prepAhead: [
        "Set up 6 plant-part cards around a 'Classroom Soup Garden' area.",
        "Print and cut out the vegetable picture cards.",
      ],
    },
    instructions: {
      introPrompt:
        "Ask students: 'Imagine a warm bowl of vegetable soup—carrots, celery, tomatoes, corn, and peas. When you eat a carrot, which part of the plant are you munching on?'",
      steps: [
        "Read or summarize 'Who Grew My Soup?' and discuss the farmers who grow each ingredient.",
        "Review the six main plant parts and give one surprise example for each: Roots (carrot), Stems (celery), Leaves (spinach), Flowers (broccoli), Fruits (tomato—it holds seeds!), and Seeds (peas/corn).",
        "Model sorting 2–3 vegetable cards onto the Classroom Soup Garden mats, explaining why tomatoes count botanically as fruits.",
        "Have partners place remaining vegetable cards into the Classroom Soup Garden and verify together.",
        "Complete the Vegetable Identification and Plant Parts Worksheet.",
      ],
      teachingActivities: [
        "Soup Pot Toss: Call out a plant part (e.g., 'Root!') and have students holding root vegetables bring them to the paper soup pot.",
        "Tops & Bottoms Check: Decide whether each soup vegetable grows underground or above ground.",
      ],
      guidingQuestions: [
        "Why is broccoli considered a flower even though it is green?",
        "How does knowing which part grows underground help farmers harvest crops with the right tools?",
        "What happens to a soup recipe if farmers experience drought or poor soil?",
      ],
    },
    handsOnActivity: {
      title: "Classroom Soup Garden Plant-Part Match",
      summary:
        "Build a classroom soup garden by matching vegetable picture cards to the exact plant part (root, stem, leaf, flower, fruit, or seed) they come from.",
      setupInstructions: [
        "Arrange the 6 plant-part garden labels around the rug or table stations with vegetable cards spread in the center.",
      ],
      studentDirections: [
        "Choose a vegetable card with your partner and say how it grows on a farm.",
        "Place your vegetable card on the matching plant-part garden mat (Root, Stem, Leaf, Flower, Fruit, or Seed).",
        "Share your choice with your group before adding one ingredient to the paper soup pot!",
      ],
      discussionQuestions: [
        "Which plant part surprised you the most today?",
        "Could we make a whole healthy soup using all six plant parts?",
      ],
      scienceConnection:
        "Different plant structures perform specialized jobs (absorbing water, transporting nutrients, capturing sunlight, and producing seeds) and become edible crops.",
    },
    worksheet: {
      title: "Vegetable Identification and Plant Parts Worksheet",
      whenToUse:
        "Complete after building the Classroom Soup Garden so students independently classify vegetables by plant part.",
      pdfPath: "/worksheets/second-grade/who-grew-my-soup-worksheet.pdf",
      layout: "sorting-two-column",
      studentDirections:
        "Sort the soup vegetables from the Word Bank into the plant-part categories below, then design your own Farm Soup Bowl!",
      columns: ["Underground / Structural (Roots & Stems)", "Above Ground (Leaves, Flowers, Fruits, Seeds)"],
      wordBank: [
        "Carrot (Root)",
        "Celery (Stem)",
        "Spinach (Leaf)",
        "Broccoli (Flower)",
        "Tomato (Fruit)",
        "Peas (Seed)",
        "Potato (Tuber/Stem)",
        "Corn (Seed)",
      ],
      prompts: [
        "Draw your dream bowl of farm-fresh vegetable soup and label at least 3 plant parts inside.",
      ],
    },
    assessment: {
      prompt: "Verify students can match vegetables to plant structures and farm origins.",
      questions: [
        "Give one example of a root vegetable and one example of a leaf vegetable.",
        "Why is a tomato scientifically a fruit of the tomato plant?",
      ],
      exitTicketPdfPath:
        "/worksheets/second-grade/who-grew-my-soup-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "Who Grew My Soup?",
          author: "Tom Darbyshire",
          url: "https://openlibrary.org/search?q=Who+Grew+My+Soup+Tom+Darbyshire",
        },
        {
          title: "Tops and Bottoms",
          author: "Janet Stevens",
          url: "https://openlibrary.org/search?q=Tops+and+Bottoms+Janet+Stevens",
        },
      ],
      videos: [
        {
          title: "My American Farm Games and Videos",
          url: "https://www.myamericanfarm.org/",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "National Agriculture in the Classroom",
          url: "https://agclassroom.org/matrix/",
          kind: "website",
          description: "Plant parts, specialty crops, and soup-garden lessons.",
        },
      ],
    },
  },
  {
    slug: "eggology-whats-inside-an-egg",
    gradeSlug: "second-grade",
    gradeLabel: "Second Grade",
    lessonNumber: 2,
    title: "Eggology: What's Inside an Egg?",
    estimatedTime: "45 minutes",
    subjectArea: "Life Science & Poultry Agriculture",
    shortDescription:
      "Students explore the detailed structure of an egg and learn about poultry farming by examining a hard-boiled egg and creating a labeled model.",
    learningObjectives: [
      "Identify six key parts of an egg: shell, inner/outer membranes, air cell, albumen (white), chalaza, and yolk.",
      "Explain how each internal structure protects or nourishes a developing chick.",
      "Describe how poultry farmers care for hens and grade fresh eggs for families.",
    ],
    topics: ["Animals", "Food Systems"],
    illustration: "/images/topic-farm-animals.png",
    illustrationAlt:
      "Watercolor hen, sheep, and dairy cow beside a rustic wooden farm fence",
    standards: [
      {
        code: "2.LS1.2",
        description:
          "Obtain and communicate information to classify animals (vertebrates—mammals, birds, amphibians, reptiles, fish; invertebrates—insects) based on their physical characteristics.",
        connection:
          "Students classify chickens as egg-laying birds (vertebrates with feathers and beaks) and study bird egg structures.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "2.LS2.1",
        description:
          "Develop and use models to compare how animals depend on their surroundings and other living things to meet their needs in the places they live.",
        connection:
          "Students create a labeled egg model showing how internal structures meet survival needs during early growth.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "Hard-boiled eggs (1 per pair of students, cooled)",
        "Play-Doh or modeling clay in white, yellow, and tan/brown (for labeled 3D models)",
        "Toothpicks with small paper label flags",
        "Hand lenses, paper plates, and plastic knives (for teacher/guided halving)",
        "1 copy per student of 'Egg Anatomy Labeling Sheet'",
      ],
      prepAhead: [
        "Hard-boil eggs (cool completely so the air cell at the wide end is visible when halved).",
        "Check allergy lists before handling eggs; clay modeling allows full participation for every child.",
      ],
    },
    instructions: {
      introPrompt:
        "Ask students: 'Have you ever noticed the tiny rounded pocket of air at the wide end of a peeled hard-boiled egg? Every part inside an egg has a special engineering job!'",
      steps: [
        "Discuss poultry farming in Tennessee and how farmers collect, wash, candle (check with light), and pack eggs.",
        "Introduce the egg's parts on an enlarged diagram: Shell (with tiny air pores), Membrane (double barrier), Air Cell (pocket of oxygen), Albumen/Egg White (cushion and water), Yolk (nutrients), and Chalaza (cord holding the yolk centered).",
        "Guide pairs to carefully peel and observe a halved hard-boiled egg, spotting the air cell and membranes.",
        "Have students sculpt a cross-section clay egg model with labeled toothpick flags.",
        "Complete the Egg Anatomy Labeling Sheet.",
      ],
      teachingActivities: [
        "Flashlight Egg Candling Demo: Shine a bright flashlight against a raw or empty shell in a dim corner to show how farmers inspect eggs without cracking them!",
        "Egg Parts Function Match: Match each part name to its job (cushion, oxygen pocket, nutrient pack, armor).",
      ],
      guidingQuestions: [
        "Why is the air cell always at the wide rounded end of the egg?",
        "How does the watery albumen protect the yolk from bumps?",
        "What does a poultry farmer check before eggs leave the farm?",
      ],
    },
    handsOnActivity: {
      title: "Egg Dissection & Labeled Clay Model",
      summary:
        "Examine a hard-boiled egg cross-section and build a labeled 3D clay model showing shell, membrane, air cell, albumen, and yolk.",
      setupInstructions: [
        "Set out trays with 1 hard-boiled egg, hand lens, paper plate, and white/yellow/tan modeling clay per pair.",
      ],
      studentDirections: [
        "Examine the hard-boiled egg shell under a hand lens, then gently peel the wide end first to spot the air cell.",
        "Observe the halved egg cross-section to find the membrane, white albumen, and centered yolk.",
        "Build a matching clay cross-section model and insert toothpick flags for each part.",
      ],
      discussionQuestions: [
        "Which egg part was easiest to see in your hard-boiled egg, and which was hardest?",
        "How did building the clay model help you remember each part's job?",
      ],
      scienceConnection:
        "Biological structures inside an egg work together as a protective system providing cushion, gas exchange, and nutrients.",
    },
    worksheet: {
      title: "Egg Anatomy Labeling Sheet",
      whenToUse:
        "Use right after the clay modeling activity so students label the diagram and match functions.",
      pdfPath: "/worksheets/second-grade/eggology-whats-inside-an-egg-worksheet.pdf",
      layout: "anatomy-diagram",
      studentDirections:
        "Label the egg anatomy diagram using the Word Bank and write one short job for each part!",
      wordBank: ["Shell", "Membrane", "Air Cell", "Albumen (White)", "Yolk", "Chalaza"],
      prompts: [
        "Label all six parts of the egg cross-section.",
        "Explain why the eggshell needs tiny invisible pores for air.",
      ],
    },
    assessment: {
      prompt: "Assess understanding of egg structures and poultry farming.",
      questions: [
        "Which part of the egg stores food/nutrients, and which part holds a pocket of air?",
        "How do farmers check inside an egg without breaking the shell?",
      ],
      exitTicketPdfPath:
        "/worksheets/second-grade/eggology-whats-inside-an-egg-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "The Little Red Hen",
          author: "Paul Galdone",
          url: "https://openlibrary.org/search?q=The+Little+Red+Hen+Paul+Galdone",
        },
        {
          title: "From Wheat to Bread",
          author: "Stacy Taus-Bolstad",
          url: "https://openlibrary.org/search?q=From+Wheat+to+Bread+Stacy+Taus-Bolstad",
        },
      ],
      videos: [
        {
          title: "My American Farm Games and Videos",
          url: "https://www.myamericanfarm.org/",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "My American Farm",
          url: "https://www.myamericanfarm.org/",
          kind: "website",
          description: "Poultry science and farm animal education activities.",
        },
        {
          title: "Tennessee Farm Bureau Pig & Livestock Activity Sheets",
          url: "https://www.tnfarmbureau.org/",
          kind: "website",
          description: "Tennessee livestock and farm animal classroom materials.",
        },
      ],
    },
  },
  {
    slug: "the-science-of-soil-erosion",
    gradeSlug: "second-grade",
    gradeLabel: "Second Grade",
    lessonNumber: 3,
    title: "The Science of Soil Erosion",
    estimatedTime: "45 minutes",
    subjectArea: "Earth Science & Conservation",
    shortDescription:
      "Students investigate how wind and water move soil and test why grass, roots, and cover crops protect farmland from erosion.",
    learningObjectives: [
      "Define soil erosion as the movement of soil by wind or water.",
      "Compare water runoff from a bare-soil tray and a plant-covered soil tray.",
      "Explain why farmers plant cover crops and grass buffers to protect topsoil.",
    ],
    topics: ["Soil", "Conservation", "Plants"],
    illustration: "/images/topic-soil.png",
    illustrationAlt:
      "Watercolor soil cross-section showing topsoil, grass roots, pebbles, and earthworm",
    standards: [
      {
        code: "2.ESS2.1",
        description:
          "Compare the effectiveness of multiple solutions designed to slow or prevent wind or water from changing the shape of the land.",
        connection:
          "Students test bare soil vs. vegetated soil trays to measure how plant roots hold soil in place against flowing water.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "2.ESS1.1",
        description:
          "Recognize that some of Earth's natural processes are cyclical, while others have a beginning and an end. Some events happen rapidly, while others happen over long periods of time.",
        connection:
          "Students observe how heavy rain can rapidly wash away unprotected topsoil unless slowed by vegetation.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "2 sloped aluminum foil pans or cut-open plastic bottles per demo/group (Tray A: bare soil; Tray B: soil with growing grass or sod)",
        "2 clear catch jars or measuring cups placed at the bottom lip of the trays",
        "2 watering cans or cups with equal amounts of water (e.g., 250 mL each)",
        "Wooden blocks or books to prop trays at the same gentle slope",
        "1 copy per student of 'Soil Erosion Investigation Sheet'",
      ],
      prepAhead: [
        "Grow grass seed in Tray B 10–14 days ahead, or place a freshly cut patch of grassy sod firmly over soil.",
        "Cut a V-notch spout at the lower end of each pan so runoff funnels cleanly into catch jars.",
      ],
    },
    instructions: {
      introPrompt:
        "Show a photo of muddy brown creek water after a rainstorm and ask: 'Where did all that brown mud in the creek come from—and how do farmers keep their rich farm soil from washing away?'",
      steps: [
        "Define 'erosion' (when wind or moving water carries soil away) and explain why rich topsoil is precious for growing food.",
        "Display Tray A (bare soil) and Tray B (soil with grass roots) at the exact same angle over clear catch jars.",
        "Ask students to predict which catch jar will look muddier and hold more washed-away soil.",
        "Pour equal amounts of water gently like rain over both trays simultaneously and observe the runoff.",
        "Compare the clarity and sediment in both jars, then complete the Soil Erosion Investigation Sheet.",
      ],
      teachingActivities: [
        "Root Grip Model: Have students interlock their fingers like grass roots holding onto soil.",
        "Wind Erosion Mini-Check: Gently blow across dry loose sand vs. damp soil with pebbles to show wind erosion too.",
      ],
      guidingQuestions: [
        "What did the water look like coming out of the bare soil tray compared to the grassy tray?",
        "How do plant leaves and roots act like an umbrella and an anchor for soil?",
        "What conservation practices can farmers use between crop seasons?",
      ],
    },
    handsOnActivity: {
      title: "Bare Soil vs. Grass Runoff Experiment",
      summary:
        "Compare two sloped soil trays—one bare soil and one covered with grass—by pouring equal water over each and observing runoff clarity.",
      setupInstructions: [
        "Prop both soil trays on equal-height blocks with clear catch jars positioned beneath each spout.",
      ],
      studentDirections: [
        "Write or draw your prediction before pouring any water.",
        "Pour 1 full cup of water slowly and evenly over Tray A (bare soil), then 1 equal cup over Tray B (grass-covered soil).",
        "Compare the color, muddiness, and amount of soil collected in each catch jar.",
      ],
      discussionQuestions: [
        "Which tray lost more soil into the catch jar?",
        "Why do farmers plant 'cover crops' over fields during winter?",
      ],
      scienceConnection:
        "Vegetation slows runoff water and binds soil particles with roots, reducing erosion and protecting water quality.",
    },
    worksheet: {
      title: "Soil Erosion Investigation Sheet",
      whenToUse:
        "Use before, during, and after the runoff experiment to record predictions, observations, and conclusions.",
      pdfPath: "/worksheets/second-grade/the-science-of-soil-erosion-worksheet.pdf",
      layout: "comparison-table",
      studentDirections:
        "Record your predictions and observations for the Bare Soil tray and the Grass-Covered Soil tray!",
      columns: ["Test Tray", "Prediction", "Water Color / Clarity", "Soil Lost?"],
      rows: ["Tray A: Bare Soil", "Tray B: Grass & Roots"],
      prompts: [
        "Explain in one or two sentences how plants help stop soil erosion.",
      ],
    },
    assessment: {
      prompt: "Check understanding of erosion and vegetative soil protection.",
      questions: [
        "What causes soil erosion on an unprotected field?",
        "Why did the grass-covered tray have cleaner water in the catch jar?",
      ],
      exitTicketPdfPath:
        "/worksheets/second-grade/the-science-of-soil-erosion-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "A Log's Life",
          author: "Wendy Pfeffer",
          url: "https://openlibrary.org/search?q=A+Logs+Life+Wendy+Pfeffer",
        },
        {
          title: "Tops and Bottoms",
          author: "Janet Stevens",
          url: "https://openlibrary.org/search?q=Tops+and+Bottoms+Janet+Stevens",
        },
      ],
      videos: [
        {
          title: "Soil Erosion Demonstrations",
          url: "https://www.nrcs.usda.gov/conservation-basics/natural-resource-concerns/soil",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "USDA Soil Health Lessons and Worksheets",
          url: "https://www.nrcs.usda.gov/conservation-basics/natural-resource-concerns/soil",
          kind: "website",
          description: "Official USDA NRCS soil conservation guides and classroom activities.",
        },
      ],
    },
  },
  {
    slug: "the-journey-of-corn",
    gradeSlug: "second-grade",
    gradeLabel: "Second Grade",
    lessonNumber: 4,
    title: "The Journey of Corn",
    estimatedTime: "40 minutes",
    subjectArea: "Science & Agricultural Products",
    shortDescription:
      "Students explore how corn is grown and investigate the surprising variety of everyday foods and products made from corn.",
    learningObjectives: [
      "Distinguish between sweet corn (eaten fresh) and field/dent corn (used for meal, starch, animal feed, and bio-products).",
      "Identify corn-derived ingredients on product labels and at investigation stations.",
      "Describe how a single agricultural crop supports food, livestock, and manufacturing.",
    ],
    topics: ["Plants", "Food Systems"],
    illustration: "/images/grade-3.png",
    illustrationAlt:
      "Watercolor honeybee and blooming field wildflowers representing growing farm crops",
    standards: [
      {
        code: "2.PS1.2",
        description:
          "Compare the properties of matter before and after heating, cooling, or mixing.",
        connection:
          "Students inspect raw corn kernels, finely ground cornmeal, and popped popcorn to see how processing changes physical properties.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "2.LS2.1",
        description:
          "Develop and use models to compare how animals depend on their surroundings and other living things to meet their needs in the places they live.",
        connection:
          "Students discover how corn feeds both people and farm animals while serving as a renewable natural resource.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "Corn investigation station items: dried field corn kernels, yellow cornmeal, popped popcorn, cornstarch, biodegradable packing peanut or clean food labels (cereal, tortilla chips, corn syrup)",
        "Hand lenses and small tasting/observation cups",
        "1 copy per student of 'Corn Product Matching and Observation Sheet'",
      ],
      prepAhead: [
        "Set up 4 labeled station jars/trays with kernels, cornmeal, popped popcorn, and everyday product packaging.",
        "Check allergy notes if offering popcorn or tortilla chips.",
      ],
    },
    instructions: {
      introPrompt:
        "Hold up an ear of dried corn and a box of cornflakes or biodegradable cup and ask: 'How many things in your kitchen—or even your craft drawer—might come from this single corn plant?'",
      steps: [
        "Share how corn grows from a single kernel into a tall stalk with tassels and ears, and explain the difference between sweet corn and field corn.",
        "Show how grinding, heating, and separating kernels creates cornmeal, corn oil, cornstarch, and animal feed.",
        "Walk students through the Corn Product Investigation Station expectations (observe color, texture, smell, and ingredient labels).",
        "Discuss everyday surprises (chalk, biodegradable plastics, tortillas, cereal, livestock feed).",
        "Complete the Corn Product Matching and Observation Sheet.",
      ],
      teachingActivities: [
        "Kernel to Popcorn Physics: Explain how a tiny drop of moisture inside a popcorn kernel turns to steam when heated, popping the starch open!",
        "Label Spy Game: Circle 'corn' or 'cornmeal' on clean empty food boxes.",
      ],
      guidingQuestions: [
        "How does ground cornmeal feel different from a whole dried corn kernel?",
        "Why is corn such an important crop for both farmers and livestock?",
        "What makes corn a renewable resource?",
      ],
    },
    handsOnActivity: {
      title: "Corn Product Investigation Station",
      summary:
        "Examine cornmeal, popcorn, whole dried corn kernels, and product packaging to trace how one crop becomes dozens of everyday items.",
      setupInstructions: [
        "Arrange small clear bowls of kernels, cornmeal, popcorn, and clean product packages at table stations with hand lenses.",
      ],
      studentDirections: [
        "Inspect each corn sample using your eyes and a hand lens.",
        "Describe the texture and size of the whole kernel compared to ground cornmeal and popped corn.",
        "Check the packaging samples to find at least three products made with corn.",
      ],
      discussionQuestions: [
        "Which corn product surprised you the most?",
        "How did grinding or heating change the original corn kernel?",
      ],
      scienceConnection:
        "Processing agricultural crops changes their physical properties to create diverse food and renewable materials.",
    },
    worksheet: {
      title: "Corn Product Matching and Observation Sheet",
      whenToUse:
        "Complete during and after the corn station rotation to log observations and match corn products.",
      pdfPath: "/worksheets/second-grade/the-journey-of-corn-worksheet.pdf",
      layout: "comparison-table",
      studentDirections:
        "Record what you observed for each corn form, then match everyday items that use corn!",
      columns: ["Corn Sample", "Color & Shape", "Texture", "How It Is Used"],
      rows: ["Whole Kernel", "Cornmeal", "Popcorn", "Product Label"],
      prompts: [
        "List 3 everyday items in your home or school that come from corn.",
      ],
    },
    assessment: {
      prompt: "Verify students understand corn growth and corn-based agricultural products.",
      questions: [
        "Name two products made from corn besides eating corn on the cob.",
        "How is cornmeal different from whole corn kernels?",
      ],
      exitTicketPdfPath:
        "/worksheets/second-grade/the-journey-of-corn-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "The Vegetables We Eat",
          author: "Gail Gibbons",
          url: "https://openlibrary.org/search?q=The+Vegetables+We+Eat+Gail+Gibbons",
        },
        {
          title: "From Wheat to Bread",
          author: "Stacy Taus-Bolstad",
          url: "https://openlibrary.org/search?q=From+Wheat+to+Bread+Stacy+Taus-Bolstad",
        },
      ],
      videos: [
        {
          title: "How Corn Is Grown",
          url: "https://agclassroom.org/matrix/",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "My American Farm",
          url: "https://www.myamericanfarm.org/",
          kind: "website",
          description: "Corn harvesting games and agricultural product explorations.",
        },
      ],
    },
  },
  {
    slug: "from-farm-to-grocery-store",
    gradeSlug: "second-grade",
    gradeLabel: "Second Grade",
    lessonNumber: 5,
    title: "From Farm to Grocery Store",
    estimatedTime: "40 minutes",
    subjectArea: "Science, Social Studies & Food Systems",
    shortDescription:
      "Students trace harvesting, washing, packaging, transportation, and grocery distribution by building a classroom supply chain.",
    learningObjectives: [
      "Order the five stages of the food supply chain: planting/growing, harvesting, processing/packaging, transportation, and grocery store.",
      "Identify the people, tools, and vehicles involved in getting food safely to consumers.",
      "Discuss how packaging and local farming help protect food quality and reduce waste.",
    ],
    topics: ["Food Systems", "Engineering"],
    illustration: "/images/grade-4.png",
    illustrationAlt:
      "Watercolor sage-green farm tractor beside sunflowers and freshly planted crop rows",
    standards: [
      {
        code: "2.ETS1.2",
        description:
          "Develop a simple sketch, drawing, or physical model to illustrate how the shape of an object helps it function as needed to solve a given problem.",
        connection:
          "Students examine how crates, cartons, and refrigerated trucks are designed to protect fresh farm produce during travel.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "2.ETS2.1",
        description:
          "Use appropriate tools to make observations, record data, and classify information.",
        connection:
          "Students classify and sequence the stages of food distribution from farm field to market shelf.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "5 classroom station signs: 1. Farm Field, 2. Harvest Shed, 3. Packing & Cleaning House, 4. Delivery Truck, 5. Grocery Store",
        "Food picture cards (apples, lettuce, wheat/bread, milk, strawberries)",
        "Small boxes, egg cartons, or mesh produce bags as packaging examples",
        "1 copy per student of 'Farm-to-Grocery-Store Sequencing Sheet'",
      ],
      prepAhead: [
        "Place the 5 supply chain station signs around the room in order (or challenge groups to put them in order).",
      ],
    },
    instructions: {
      introPrompt:
        "Hold up a cardboard egg carton or berry clamshell and ask: 'Why don't apples or eggs arrive at the grocery store loose in the back of a truck? Who helps protect food on its trip from the farm?'",
      steps: [
        "Introduce the five supply-chain stops: Farm (growing), Harvest (picking at peak ripeness), Processing & Packaging (washing, sorting, boxing), Transportation (trucks/trains/boats), and Grocery Store/Farmers Market.",
        "Examine real examples of protective packaging (padded egg carton, vented berry box) and discuss why farmers and engineers design packaging carefully.",
        "Run the Classroom Supply Chain Relay/Walk so students move a food card through every station and describe each worker's job.",
        "Compare buying local seasonal produce (fewer travel miles) with food shipped from far away.",
        "Complete the Farm-to-Grocery-Store Sequencing Sheet.",
      ],
      teachingActivities: [
        "Community Helpers Roll Call: List all jobs in the chain (farmer, harvester, food safety inspector, packager, truck driver, grocer).",
        "Bruise-Free Packaging Talk: Brainstorm why strawberries need vented boxes while potatoes can travel in mesh bags.",
      ],
      guidingQuestions: [
        "What could happen to fresh lettuce if a delivery truck took too long or was not cooled?",
        "Why is washing and sorting an important step before food reaches stores?",
        "How does buying from a local farmers market change the number of steps?",
      ],
    },
    handsOnActivity: {
      title: "Classroom Food Supply Chain",
      summary:
        "Act out a classroom supply chain using food picture cards and five transportation & distribution stations.",
      setupInstructions: [
        "Set up 5 table stations around the room representing Farm, Harvest, Packing, Transport, and Grocery Store.",
      ],
      studentDirections: [
        "Pick a food card at Station 1 (The Farm) with your team.",
        "Walk your food card through Stations 2, 3, 4, and 5, stopping at each station to name what happens there (harvesting, washing/packing, trucking, stocking shelves).",
        "Check your sequence on the Farm-to-Grocery-Store Sequencing Sheet.",
      ],
      discussionQuestions: [
        "Which station required the most teamwork or special tools?",
        "How does packaging protect food from getting crushed or spoiled?",
      ],
      scienceConnection:
        "Food systems combine biology, engineering packaging designs, and transportation technology to preserve food safely.",
    },
    worksheet: {
      title: "Farm-to-Grocery-Store Sequencing Sheet",
      whenToUse:
        "Complete after walking through the classroom supply chain stations.",
      pdfPath:
        "/worksheets/second-grade/from-farm-to-grocery-store-worksheet.pdf",
      layout: "sequencing-four-step",
      studentDirections:
        "Sequence the journey of farm produce in 4 clear steps and circle the best packaging for fragile fruit!",
      prompts: [
        "Step 1: Farmer plants and cares for the crop on the farm.",
        "Step 2: Workers harvest ripe food carefully.",
        "Step 3: Food is washed, sorted, and packed safely.",
        "Step 4: Refrigerated trucks deliver food to the grocery store!",
      ],
    },
    assessment: {
      prompt: "Check understanding of food distribution and packaging design.",
      questions: [
        "Put these in order: Grocery Store, Harvesting, Planting, Packaging & Truck.",
        "Give one reason farmers pack food in boxes or cartons before shipping.",
      ],
      exitTicketPdfPath:
        "/worksheets/second-grade/from-farm-to-grocery-store-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "Before We Eat: From Farm to Table",
          author: "Pat Brisson",
          url: "https://openlibrary.org/search?q=Before+We+Eat+From+Farm+to+Table+Pat+Brisson",
        },
        {
          title: "From Wheat to Bread",
          author: "Stacy Taus-Bolstad",
          url: "https://openlibrary.org/search?q=From+Wheat+to+Bread+Stacy+Taus-Bolstad",
        },
      ],
      videos: [
        {
          title: "My American Farm Games and Videos",
          url: "https://www.myamericanfarm.org/",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "My American Farm Classroom Resources",
          url: "https://www.myamericanfarm.org/",
          kind: "website",
          description: "Supply chain, grocery, and farm career classroom resources.",
        },
      ],
    },
  },
  {
    slug: "caring-for-farm-animals",
    gradeSlug: "second-grade",
    gradeLabel: "Second Grade",
    lessonNumber: 6,
    title: "Caring for Farm Animals",
    estimatedTime: "45 minutes",
    subjectArea: "Life Science & Engineering Design",
    shortDescription:
      "Students explore the basic needs of farm animals and design a habitat model using blocks or recycled materials that keeps animals healthy and safe.",
    learningObjectives: [
      "Identify the environmental and survival needs of farm animals (balanced feed, fresh water, clean shelter, space to move, veterinary care).",
      "Design and build a physical habitat model tailored to a chosen farm animal.",
      "Explain how farm buildings and pastures change when weather conditions change (hot sun, cold rain, winter wind).",
    ],
    topics: ["Animals", "Engineering"],
    illustration: "/images/grade-2.png",
    illustrationAlt:
      "Watercolor cheerful farm piglet standing among lush garden greens and wildflowers",
    standards: [
      {
        code: "2.LS2.1",
        description:
          "Develop and use models to compare how animals depend on their surroundings and other living things to meet their needs in the places they live.",
        connection:
          "Students build habitat models demonstrating how farm animals rely on waterers, feed troughs, shade, and barns.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "2.ETS1.1",
        description:
          "Define a simple problem that can be solved through the development of a new or improved object or tool.",
        connection:
          "Students design a shelter and feeding station that solves weather and safety needs for a specific livestock species.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "Recycled cardboard boxes, craft sticks, wooden blocks, paper cups, pipe cleaners, green/blue felt",
        "Animal choice cards (dairy cow, laying hen, sheep, pig, goat)",
        "Masking tape and child-safe scissors",
        "1 copy per student of 'Farm Animal Needs Checklist'",
      ],
      prepAhead: [
        "Gather clean recycled materials (cereal boxes, cardboard tubes, cups) and divide into group building bins.",
      ],
    },
    instructions: {
      introPrompt:
        "Ask students: 'If a rainstorm or hot July afternoon hits a farm, how do sheep, chickens, or cows stay comfortable, dry, and fed?'",
      steps: [
        "Brainstorm what responsible farmers do every single day to care for livestock: fresh water, species-specific feed (hay, grain, pasture grass), clean bedding, shade/shelter, and safe fencing.",
        "Assign or let small groups choose one farm animal (cow, hen, pig, sheep, or goat) and review its special needs (e.g., hens need nesting boxes and perches; pigs need shade/mud or cooling fans; cows need wide water troughs and grazing pasture).",
        "Introduce the engineering challenge: design and build a habitat model using blocks and recycled materials.",
        "Have groups present their models and verify each item on the Farm Animal Needs Checklist.",
      ],
      teachingActivities: [
        "Seasonal Weather Check: Ask groups how their habitat protects animals in both summer heat and winter cold.",
        "Gallery Walk: Tour classmates' farm habitats and leave one compliment sticky note.",
      ],
      guidingQuestions: [
        "Why does a chicken coop need nesting boxes and high perches while a cow barn needs tall doors and wide stalls?",
        "How does clean bedding and fresh water help prevent illness?",
        "What happens if an animal's fence or shelter is damaged?",
      ],
    },
    handsOnActivity: {
      title: "Farm Animal Habitat Design Challenge",
      summary:
        "Design and build a model habitat for a chosen farm animal using blocks or recycled materials to meet its food, water, shelter, and space needs.",
      setupInstructions: [
        "Set building material bins, tape, and animal cards at each table team.",
      ],
      studentDirections: [
        "Pick a farm animal card and list what it needs to stay healthy.",
        "Sketch a quick plan, then build your habitat model with shelter, water source, feeding area, and safe pasture space.",
        "Test every feature against the Farm Animal Needs Checklist.",
      ],
      discussionQuestions: [
        "Which part of your habitat did your team improve while building?",
        "How do farmers design barns differently for different animals?",
      ],
      scienceConnection:
        "Animals depend on suitable habitats and caregiver stewardship to meet survival needs across changing weather conditions.",
    },
    worksheet: {
      title: "Farm Animal Needs Checklist",
      whenToUse:
        "Use during habitat planning and after building as a self-check and reflection sheet.",
      pdfPath: "/worksheets/second-grade/caring-for-farm-animals-worksheet.pdf",
      layout: "farm-planning-grid",
      studentDirections:
        "Choose your farm animal, check off every survival need inside your habitat model, and sketch your design in the blueprint box!",
      prompts: [
        "My Farm Animal: ________________________",
        "Check each item included: [ ] Clean Water  [ ] Healthy Food  [ ] Weather Shelter  [ ] Safe Fence/Space  [ ] Shade & Fresh Air",
        "Sketch your habitat blueprint below and label the water, food, and shelter zones.",
      ],
    },
    assessment: {
      prompt: "Check understanding of animal survival needs and habitat design.",
      questions: [
        "List four essential needs every farm animal habitat must provide.",
        "Why might a pig's habitat need extra shade or cooling in summer?",
      ],
      exitTicketPdfPath:
        "/worksheets/second-grade/caring-for-farm-animals-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "The Little Red Hen",
          author: "Paul Galdone",
          url: "https://openlibrary.org/search?q=The+Little+Red+Hen+Paul+Galdone",
        },
        {
          title: "The Big Red Barn",
          author: "Margaret Wise Brown",
          url: "https://openlibrary.org/search?q=The+Big+Red+Barn+Margaret+Wise+Brown",
        },
      ],
      videos: [
        {
          title: "Discover Dairy Videos",
          url: "https://www.discoverdairy.com/",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "Discover Dairy K–2 Lessons",
          url: "https://www.discoverdairy.com/",
          kind: "website",
          description: "K–2 dairy cow care videos and animal health lessons.",
        },
      ],
    },
  },
];
