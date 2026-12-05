import type { Lesson } from "../types";
import { OFFICIAL_TN_STANDARDS_URL } from "../siteContent";

export const KINDERGARTEN_LESSONS: Lesson[] = [
  {
    slug: "where-does-our-food-come-from",
    gradeSlug: "kindergarten",
    gradeLabel: "Kindergarten",
    lessonNumber: 1,
    title: "Where Does Our Food Come From?",
    estimatedTime: "35–40 minutes",
    subjectArea: "Science & Agriculture",
    shortDescription:
      "Students explore where everyday foods originate and learn the difference between foods that come from plants and foods that come from animals.",
    learningObjectives: [
      "Identify whether common foods come from plant sources or animal sources.",
      "Explain that farmers grow crops and raise animals to provide food for communities.",
      "Sort everyday grocery items accurately into plant-based and animal-based groups.",
    ],
    topics: ["Food Systems", "Plants", "Animals"],
    illustration: "/images/topic-food-basket.png",
    illustrationAlt:
      "Watercolor harvest basket filled with carrots, apples, wheat, milk, and eggs",
    standards: [
      {
        code: "K.LS1.1",
        description:
          "Use information from observations to identify differences between plants and animals (locomotion, obtainment of food, and taking in air/gases).",
        connection:
          "Students distinguish between plant products (fruits, vegetables, grains) and animal products (milk, eggs, cheese) by observing how plants and farm animals live and grow.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "K.ESS3.1",
        description:
          "Use a model to represent the relationship between the basic needs of different plants and animals (including humans) and the places they live.",
        connection:
          "Students connect human food needs to the farm environments where crops and livestock are raised.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "18–24 laminated food picture cards (apples, carrots, bread, corn, milk, cheese, eggs, yogurt, strawberries, peanut butter)",
        "2 large classroom sorting baskets or bins labeled 'From Plants' and 'From Animals'",
        "Chart paper and markers for a class T-chart",
        "1 copy per student of the 'Food-Origin Picture Sorting and Matching Sheet'",
        "Crayons, child-safe scissors, and glue sticks (1 set per table)",
      ],
      prepAhead: [
        "Print and cut out the food picture cards for the classroom grocery store bins.",
        "Set up a 'Classroom Grocery Store' table at the front of the room with the two labeled sorting baskets.",
        "Print copies of the Food-Origin Picture Sorting and Matching Sheet for each student.",
      ],
    },
    instructions: {
      introPrompt:
        "Ask students: 'Think about what you ate for breakfast or packed in your lunchbox today. Did it grow on a plant in the ground or on a tree, or did it come from a farm animal?'",
      steps: [
        "Gather students on the rug and hold up two mystery items: a red apple (or picture) and a milk carton. Ask students where each item started before it reached the grocery store.",
        "Introduce the two big food source groups on chart paper: 'Plants' (fruits, vegetables, grains) and 'Animals' (dairy, eggs, meat).",
        "Explain that farmers work every day to grow healthy crops and care for farm animals so families have food to eat.",
        "Model sorting 3 food cards aloud, thinking through clues (for example: 'Bread is made from flour, and flour comes from wheat—a tall grass plant!').",
        "Transition students into the Classroom Grocery Store hands-on sorting activity, then distribute the matching student worksheet.",
      ],
      teachingActivities: [
        "Class T-Chart Brainstorm: Record student favorite foods under 'Plant' or 'Animal' columns.",
        "Grocery Bag Mystery Reveal: Pull items one by one from a reusable grocery tote and have students show thumbs-up for 'Plant' or wiggle fingers like ears for 'Animal'.",
      ],
      guidingQuestions: [
        "How can we tell if a food came from a plant or an animal?",
        "Why does bread belong in the 'Plant' basket even though it does not look like a wheat stalk?",
        "What happens if farmers do not have healthy soil and clean water for their plants and animals?",
      ],
    },
    handsOnActivity: {
      title: "Classroom Grocery Store Food Sort",
      summary:
        "Create a classroom grocery store where students shop for food picture cards and sort them into foods that come from plants and foods that come from animals.",
      setupInstructions: [
        "Spread the laminated food picture cards across a low table or shelf to look like grocery store aisles.",
        "Place two clearly labeled baskets nearby: 'Grown on a Plant' (green sign) and 'From a Farm Animal' (barn sign).",
      ],
      studentDirections: [
        "Take turns picking one food picture card from the Classroom Grocery Store.",
        "Name the food aloud and think about where it began on the farm.",
        "Place the card into either the 'From Plants' basket or the 'From Animals' basket and tell your partner why.",
      ],
      discussionQuestions: [
        "Which foods surprised you the most when we traced them back to the farm?",
        "Can you think of a meal—like pizza or a sandwich—that uses BOTH plant and animal foods?",
      ],
      scienceConnection:
        "Living things—plants and farm animals—have different structures and ways of growing, and humans rely on both as renewable food sources.",
    },
    worksheet: {
      title: "Food-Origin Picture Sorting and Matching Sheet",
      whenToUse:
        "Use immediately after the Classroom Grocery Store activity as independent or partner practice so students record their plant vs. animal sorting.",
      pdfPath: "/worksheets/kindergarten/where-does-our-food-come-from-worksheet.pdf",
      layout: "sorting-two-column",
      studentDirections:
        "Look at each food in the Food Bank below. Draw or write each food in the matching column: Plants or Farm Animals!",
      columns: ["Foods From Plants", "Foods From Farm Animals"],
      wordBank: [
        "Apple",
        "Milk",
        "Carrot",
        "Egg",
        "Corn",
        "Cheese",
        "Wheat Bread",
        "Honey",
      ],
      prompts: [
        "Circle your favorite plant food in green.",
        "Draw one healthy meal on the back that includes both a plant food and an animal food.",
      ],
    },
    assessment: {
      prompt:
        "Use this quick 3-question check at the end of the lesson to verify whether students can classify foods by agricultural origin.",
      questions: [
        "Point to or name two foods that come from plants.",
        "Where does milk come from before it arrives at the grocery store?",
        "Draw or circle one food from an animal and one food from a plant.",
      ],
      exitTicketPdfPath:
        "/worksheets/kindergarten/where-does-our-food-come-from-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "Before We Eat: From Farm to Table",
          author: "Pat Brisson",
          url: "https://openlibrary.org/search?q=Before+We+Eat+From+Farm+to+Table+Pat+Brisson",
        },
        {
          title: "How Did That Get in My Lunchbox?",
          author: "Chris Butterworth & Lucia Gaggiotti",
          url: "https://openlibrary.org/search?q=How+Did+That+Get+in+My+Lunchbox",
        },
      ],
      videos: [
        {
          title: "Farm-to-Table Educational Videos",
          url: "https://agclassroom.org/matrix/",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "My American Farm",
          url: "https://www.myamericanfarm.org/",
          kind: "website",
          description: "Interactive farm-to-table games for early elementary learners.",
        },
        {
          title: "USDA MyPlate",
          url: "https://www.myplate.gov/",
          kind: "website",
          description: "Kid-friendly food group posters and nutrition activities.",
        },
      ],
    },
  },
  {
    slug: "farm-animal-families",
    gradeSlug: "kindergarten",
    gradeLabel: "Kindergarten",
    lessonNumber: 2,
    title: "Farm Animal Families",
    estimatedTime: "35–40 minutes",
    subjectArea: "Life Science & Agriculture",
    shortDescription:
      "Students learn about common farm animals, their babies, and the basic needs farmers provide to keep animals healthy.",
    learningObjectives: [
      "Match adult farm animals (cow, hen, pig, sheep, horse) to their young (calf, chick, piglet, lamb, foal).",
      "Identify the four basic needs of farm animals: food, water, air, and shelter.",
      "Build a simple model habitat showing how a farm provides for an animal family.",
    ],
    topics: ["Animals"],
    illustration: "/images/topic-farm-animals.png",
    illustrationAlt:
      "Watercolor dairy cow, sheep, and hen standing beside a wooden farm fence",
    standards: [
      {
        code: "K.LS1.1",
        description:
          "Use information from observations to identify differences between plants and animals (locomotion, obtainment of food, and taking in air/gases).",
        connection:
          "Students observe how farm animals move, eat, and care for their offspring compared to plants.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "K.ESS3.1",
        description:
          "Use a model to represent the relationship between the basic needs of different plants and animals (including humans) and the places they live.",
        connection:
          "Students build simple animal habitat models demonstrating how barns, pastures, troughs, and feed meet farm animals' needs.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "Adult & baby farm animal picture cards (10–12 pairs)",
        "Building blocks, craft sticks, small cardboard boxes, or green felt squares for habitat models",
        "Toy farm animal figures (optional, 1 per small group)",
        "1 copy per student of the 'Farm Animal and Baby Matching Worksheet'",
        "Pencils and crayons",
      ],
      prepAhead: [
        "Print and shuffle the adult and baby animal matching cards.",
        "Divide blocks and craft supplies into trays for small-group habitat building.",
      ],
    },
    instructions: {
      introPrompt:
        "Ask students: 'Have you ever seen a puppy next to a grown dog? Farm animals have babies too! What do we call a baby cow or a baby chicken?'",
      steps: [
        "Read or show pictures of adult farm animals and introduce their baby names: cow/calf, hen/chick, pig/piglet, sheep/lamb, goat/kid, horse/foal.",
        "Notice similarities and differences between parents and babies (fur, feathers, size, ears).",
        "Discuss the four things every farm animal family needs every day: clean water, healthy food, fresh air, and safe shelter.",
        "Guide students through the matching game and habitat model challenge.",
        "Wrap up with the Farm Animal and Baby Matching Worksheet.",
      ],
      teachingActivities: [
        "Animal Sound & Motion Match: Half the class holds adult cards and half holds baby cards; students move safely to find their family partner.",
        "Barn Needs Check: Point to parts of a barn picture (roof, water trough, hayloft, pasture) and name which basic need each solves.",
      ],
      guidingQuestions: [
        "How is a calf similar to an adult cow, and how is it different?",
        "Why do farmers build barns and fences for their animal families?",
        "What kind of food does a sheep eat compared to a chicken?",
      ],
    },
    handsOnActivity: {
      title: "Farm Animal Family Match & Habitat Models",
      summary:
        "Match adult farm animals with their babies and build cozy habitat models that include food, water, and shelter.",
      setupInstructions: [
        "Place a set of adult/baby animal cards and a tray of blocks, felt, and craft sticks at each table group.",
      ],
      studentDirections: [
        "Work with your partner to pair each adult farm animal with its baby.",
        "Choose one animal family and use blocks or craft materials to build a safe farm habitat.",
        "Make sure your model shows shelter (a barn or shed), food (hay or grain), and water (a pond or trough).",
      ],
      discussionQuestions: [
        "Show your table's habitat: where does your animal family sleep, eat, and drink?",
        "How does a farmer help keep newborn baby animals warm and safe?",
      ],
      scienceConnection:
        "All animals have basic survival needs (food, water, air, shelter) and resemble their parents while growing.",
    },
    worksheet: {
      title: "Farm Animal and Baby Matching Worksheet",
      whenToUse:
        "Complete after the partner card match so each student independently connects adult animals to their babies and checks off basic needs.",
      pdfPath: "/worksheets/kindergarten/farm-animal-families-worksheet.pdf",
      layout: "matching-columns",
      studentDirections:
        "Draw a line to match each adult farm animal on the left to its baby on the right. Then trace the basic needs words at the bottom.",
      columns: ["Adult Farm Animal", "Baby Farm Animal"],
      rows: [
        "Cow -> Calf",
        "Hen -> Chick",
        "Sheep -> Lamb",
        "Pig -> Piglet",
        "Horse -> Foal",
      ],
      prompts: [
        "Circle the four things every farm animal needs: Water, Candy, Food, Shelter, Air, Toys.",
      ],
    },
    assessment: {
      prompt:
        "Check students' ability to name animal families and identify survival needs.",
      questions: [
        "Name the baby for a cow and a sheep.",
        "List two things a farmer must provide every day to keep animals healthy.",
      ],
      exitTicketPdfPath:
        "/worksheets/kindergarten/farm-animal-families-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "The Big Red Barn",
          author: "Margaret Wise Brown",
          url: "https://openlibrary.org/search?q=The+Big+Red+Barn+Margaret+Wise+Brown",
        },
        {
          title: "Click, Clack, Moo: Cows That Type",
          author: "Doreen Cronin",
          url: "https://openlibrary.org/search?q=Click+Clack+Moo+Cows+That+Type+Doreen+Cronin",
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
          description: "Animal care games and printable farm family cards.",
        },
      ],
    },
  },
  {
    slug: "what-do-plants-need-to-grow",
    gradeSlug: "kindergarten",
    gradeLabel: "Kindergarten",
    lessonNumber: 3,
    title: "What Do Plants Need to Grow?",
    estimatedTime: "40 minutes (+ daily 5-min observations)",
    subjectArea: "Life Science & Gardening",
    shortDescription:
      "Students investigate the four essentials plants need to survive—sunlight, water, air, and soil nutrients—by planting seeds in classroom cups.",
    learningObjectives: [
      "Name the four main things plants need to grow: sunlight, water, air, and soil/nutrients.",
      "Plant and care for a seed in a clear classroom observation cup.",
      "Record observable changes in seed sprouting over time.",
    ],
    topics: ["Plants", "Soil"],
    illustration: "/images/topic-seedling.png",
    illustrationAlt:
      "Watercolor glass jar showing a sprouting bean seedling with roots, leaves, sunbeams, and water droplets",
    standards: [
      {
        code: "K.LS1.2",
        description:
          "Recognize differences between living organisms and non-living materials and sort them into groups by observable physical attributes.",
        connection:
          "Students observe how a living seed grows and changes when given water, light, air, and soil, unlike non-living pebbles or plastic.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "K.ESS3.1",
        description:
          "Use a model to represent the relationship between the basic needs of different plants and animals (including humans) and the places they live.",
        connection:
          "Students model a plant's growing environment inside a cup and test what happens when plants get what they need.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "Clear 9-oz plastic cups (1 per student, plus 2 class control cups)",
        "Fast-sprouting bean or radish seeds (2 seeds per student)",
        "Potting soil (1 bag, enough to fill each cup 3/4 full)",
        "Spray bottles or small watering cups",
        "Masking tape & permanent marker for student name labels",
        "1 copy per student of 'My Seed Observation Journal'",
      ],
      prepAhead: [
        "Pre-label clear cups or write student names on masking tape strips.",
        "Soak bean seeds in warm water for 2–3 hours before planting to speed up germination.",
        "Clear space on a sunny classroom windowsill for cup placement.",
      ],
    },
    instructions: {
      introPrompt:
        "Hold up a dry bean seed and ask: 'Is this tiny seed alive? What will it need from us and from nature to wake up and turn into a green plant?'",
      steps: [
        "Introduce the four plant helpers using hand motions: Sunlight (arms in a circle overhead), Water (raindrops wiggling down), Air (deep breath), and Soil Nutrients (digging fingers).",
        "Compare a living seed with a non-living pebble: both are small and hard, but only the living seed can sprout and grow.",
        "Demonstrate step-by-step how to scoop soil, press a seed gently near the clear cup wall so roots are visible, cover lightly, and mist with water.",
        "Have students plant their seeds and place cups on the sunny windowsill (set up 1 extra class cup in a dark cabinet to compare!).",
        "Complete Day 1 of 'My Seed Observation Journal'.",
      ],
      teachingActivities: [
        "Plant Needs Song & Motions: Practice chanting 'Sun, Water, Soil, and Air help our little seeds grow everywhere!'",
        "Control Cup Prediction: Ask students to guess what will happen to the cup kept in the dark cabinet vs. the sunny window.",
      ],
      guidingQuestions: [
        "Why did we plant the seed near the clear side of the cup?",
        "What do you predict will grow out of the seed first—roots or leaves?",
        "How do farmers give large fields of crops enough water and sunlight?",
      ],
    },
    handsOnActivity: {
      title: "Clear-Cup Seed Planting Lab",
      summary:
        "Plant fast-growing bean seeds against the clear wall of classroom cups and observe root and stem growth over two weeks.",
      setupInstructions: [
        "Cover work tables with newspaper or trays; place bowls of potting soil, spoons, seeds, and spray bottles in the center.",
      ],
      studentDirections: [
        "Scoop potting soil into your labeled clear cup until it is three-quarters full.",
        "Poke two small holes near the outside clear wall so you can peek at your seeds.",
        "Drop one seed in each hole, gently pat soil over the top, and give 4 gentle sprays of water.",
        "Place your cup on the sunny windowsill and draw Day 1 in your journal.",
      ],
      discussionQuestions: [
        "What changed between Day 1 and Day 5?",
        "Why do roots grow downward while the green stem reaches upward?",
      ],
      scienceConnection:
        "Plants are living organisms that require light, water, air, and soil nutrients to germinate and grow.",
    },
    worksheet: {
      title: "My Seed Observation Journal",
      whenToUse:
        "Use Day 1 right after planting, then revisit on Days 4, 8, and 12 during morning science check-in.",
      pdfPath: "/worksheets/kindergarten/what-do-plants-need-to-grow-worksheet.pdf",
      layout: "observation-journal",
      studentDirections:
        "Draw what your seed cup looks like on Day 1, Day 4, Day 8, and Day 12. Color the sunshine and water drop each time your plant gets what it needs!",
      prompts: [
        "Day 1: Just planted!",
        "Day 4: Any tiny roots yet?",
        "Day 8: Look at the stem and leaves!",
        "Day 12: Measure or draw your growing plant.",
      ],
    },
    assessment: {
      prompt: "Check understanding of plant survival needs and living vs. non-living things.",
      questions: [
        "Name three things a seed needs to grow into a healthy plant.",
        "What would happen if we forgot to water our classroom seeds?",
      ],
      exitTicketPdfPath:
        "/worksheets/kindergarten/what-do-plants-need-to-grow-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "The Tiny Seed",
          author: "Eric Carle",
          url: "https://openlibrary.org/search?q=The+Tiny+Seed+Eric+Carle",
        },
        {
          title: "From Seed to Plant",
          author: "Gail Gibbons",
          url: "https://openlibrary.org/search?q=From+Seed+to+Plant+Gail+Gibbons",
        },
      ],
      videos: [
        {
          title: "Plant Life Cycle Videos",
          url: "https://kidsgardening.org/",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "KidsGardening Activities",
          url: "https://kidsgardening.org/",
          kind: "website",
          description: "Seed starting guides and school garden lessons.",
        },
      ],
    },
  },
  {
    slug: "from-cow-to-carton",
    gradeSlug: "kindergarten",
    gradeLabel: "Kindergarten",
    lessonNumber: 4,
    title: "From Cow to Carton",
    estimatedTime: "35–40 minutes",
    subjectArea: "Science & Food Systems",
    shortDescription:
      "Students explore dairy farming and trace the step-by-step journey that brings fresh milk from the pasture to the grocery store carton.",
    learningObjectives: [
      "Sequence the four major steps of milk production: dairy farm, milking & cooling, milk truck & plant, and grocery store.",
      "Describe how dairy farmers care for cows so they produce healthy milk.",
      "Recognize dairy products made from milk (cheese, yogurt, butter, ice cream).",
    ],
    topics: ["Animals", "Food Systems"],
    illustration: "/images/topic-dairy.png",
    illustrationAlt:
      "Watercolor dairy cow beside a vintage metal milk churn and a glass bottle of milk",
    standards: [
      {
        code: "K.ESS3.1",
        description:
          "Use a model to represent the relationship between the basic needs of different plants and animals (including humans) and the places they live.",
        connection:
          "Students learn how dairy cows depend on grass, grain, and water on the farm while humans depend on dairy farms for nutritious milk.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "K.ETS1.1",
        description:
          "Ask and answer questions about the scientific world and gather information using the senses.",
        connection:
          "Students ask questions about how tools like milking machines and refrigerated trucks keep milk cold, clean, and safe.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "4 large sequencing picture cards (1. Cow grazing on dairy farm, 2. Milking parlor & cold tank, 3. Refrigerated milk truck & bottling plant, 4. Grocery store milk carton)",
        "Empty rinsed milk carton, butter tub, or yogurt cup props",
        "1 copy per student of the 'Milk Production Sequencing Activity' sheet",
        "Scissors, glue sticks, and crayons",
      ],
      prepAhead: [
        "Print or project the 4 large class sequencing cards out of order on the board.",
        "Set out rinsed dairy containers for circle-time discussion.",
      ],
    },
    instructions: {
      introPrompt:
        "Hold up an empty milk carton and ask: 'This carton came from a grocery store refrigerator—but where did the milk inside start before it ever reached the store?'",
      steps: [
        "Read aloud or picture-walk the story of a dairy farm (such as Gail Gibbons' 'The Milk Makers').",
        "Show the four large journey cards out of order and invite volunteers to help put them in order: Farm -> Milking & Cooling -> Tanker Truck & Bottling -> Grocery Store.",
        "Emphasize how farmers keep cows comfortable with clean barns, fresh hay, and plenty of water, and keep milk cold at every step.",
        "Have small groups practice putting their table card sets in sequence and explaining each step.",
        "Distribute the Milk Production Sequencing Activity worksheet.",
      ],
      teachingActivities: [
        "Stand-Up Story Sequence: 4 students hold the large journey cards in front of the class while classmates vote on who stands 1st, 2nd, 3rd, and 4th.",
        "Dairy Product Show-and-Tell: Identify which everyday snacks (cheese sticks, yogurt, butter, ice cream) start as milk from a cow.",
      ],
      guidingQuestions: [
        "Why is it important for the milk truck to be refrigerated like a giant cooler?",
        "What does a dairy cow need to eat and drink to stay healthy?",
        "What other foods are made from fresh milk?",
      ],
    },
    handsOnActivity: {
      title: "Journey of Milk Picture Sequence",
      summary:
        "Arrange picture cards in chronological order to model how milk travels safely from a dairy farm to a classroom lunch carton.",
      setupInstructions: [
        "Provide each pair or table group with a shuffled set of the 4 milk journey picture cards.",
      ],
      studentDirections: [
        "Look closely at all four milk journey cards with your partner.",
        "Place them in order from 1 (the dairy farm) to 4 (the grocery store carton).",
        "Point to each card and tell your partner one sentence about what happens in that step.",
      ],
      discussionQuestions: [
        "Which step happens right after the cows are milked?",
        "Who are the helpers along the way—from farmers to truck drivers to grocery workers?",
      ],
      scienceConnection:
        "Food production connects living farm animals, cooling technology, and transportation systems to meet human nutrition needs.",
    },
    worksheet: {
      title: "Milk Production Sequencing Activity",
      whenToUse:
        "Use after the partner card sequencing so students cut/number or draw the 4 steps independently.",
      pdfPath: "/worksheets/kindergarten/from-cow-to-carton-worksheet.pdf",
      layout: "sequencing-four-step",
      studentDirections:
        "Number or draw the 4 steps of how milk gets from the dairy cow to your carton in order (1, 2, 3, 4)!",
      prompts: [
        "Step 1: Dairy cows eat grass and drink clean water on the farm.",
        "Step 2: Farmers gently milk the cows and chill the milk in a cold tank.",
        "Step 3: An insulated milk truck carries milk to be checked and bottled.",
        "Step 4: Fresh milk cartons arrive at the grocery store for families!",
      ],
    },
    assessment: {
      prompt: "Verify students understand the sequence of dairy food production.",
      questions: [
        "What comes first: the grocery store or the dairy farm?",
        "Name one food besides drinking milk that comes from a dairy cow.",
      ],
      exitTicketPdfPath:
        "/worksheets/kindergarten/from-cow-to-carton-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "The Milk Makers",
          author: "Gail Gibbons",
          url: "https://openlibrary.org/search?q=The+Milk+Makers+Gail+Gibbons",
        },
        {
          title: "Click, Clack, Moo: Cows That Type",
          author: "Doreen Cronin",
          url: "https://openlibrary.org/search?q=Click+Clack+Moo+Cows+That+Type+Doreen+Cronin",
        },
      ],
      videos: [
        {
          title: "Dairy Farm Videos",
          url: "https://www.discoverdairy.com/",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "Discover Dairy K–2 Lessons",
          url: "https://www.discoverdairy.com/",
          kind: "website",
          description: "K–2 dairy farm virtual tours, lessons, and student activity sheets.",
        },
      ],
    },
  },
  {
    slug: "exploring-the-five-senses-on-the-farm",
    gradeSlug: "kindergarten",
    gradeLabel: "Kindergarten",
    lessonNumber: 5,
    title: "Exploring the Five Senses on the Farm",
    estimatedTime: "40 minutes",
    subjectArea: "Science & Observation",
    shortDescription:
      "Students use sight, touch, smell, hearing, and taste to investigate safe, real-world agricultural items at classroom sensory stations.",
    learningObjectives: [
      "Identify the five human senses: sight, hearing, smell, touch, and taste.",
      "Use descriptive science words (soft, bumpy, sweet, crunchy, earthy) to describe farm materials.",
      "Record observations using drawings and simple words at farm sensory stations.",
    ],
    topics: ["Plants", "Food Systems"],
    illustration: "/images/accent-garden.png",
    illustrationAlt:
      "Watercolor illustration of garden tools, seed packets, watering can, and fresh sprouting leaves",
    standards: [
      {
        code: "K.LS1.3",
        description:
          "Explain how humans use their five senses in making scientific findings.",
        connection:
          "Students act as young agricultural scientists using sight, touch, smell, hearing, and taste to investigate natural farm materials.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "K.PS1.1",
        description:
          "Plan and conduct an investigation to describe and classify different kinds of materials including wood, plastic, metal, cloth, and water by their observable properties.",
        connection:
          "Students observe textures, shapes, and scents of natural materials like cotton, corn husks, leaves, and apples.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "Station 1 (Touch): Fluffy cotton bolls or cotton balls, dried corn cobs, smooth apples",
        "Station 2 (Smell): Crushed mint or rosemary leaves, cinnamon stick, fresh soil cup",
        "Station 3 (Sight): Colorful heirloom corn, squash, or assorted leaves with magnifying glasses",
        "Station 4 (Sound): Sealed shaker jars with dry corn kernels, wheat seeds, and beans",
        "Station 5 (Taste — allergy-checked): Sliced red & green apples or sweet snap peas",
        "1 copy per student of 'Five Senses Farm Investigation'",
      ],
      prepAhead: [
        "Check classroom allergy records before preparing the Taste station (or use safe scent/touch stations if needed).",
        "Set up 5 clearly numbered sensory stations around classroom tables with hand sanitizer nearby.",
      ],
    },
    instructions: {
      introPrompt:
        "Point to your eyes, ears, nose, hands, and mouth and ask: 'Scientists use five super-tools every day to learn about the world. Can you help me name all five senses?'",
      steps: [
        "Review the five senses and practice matching each sense to an agricultural example (seeing bright pumpkins, touching fuzzy cotton, smelling fresh herbs, hearing dry corn rattle, tasting crisp apples).",
        "Explain station safety rules: only taste items at the Taste Station, keep lids closed on sound shakers, and use gentle hands.",
        "Divide students into 5 small groups and rotate every 4–5 minutes through the stations.",
        "At each station, prompt students to share one descriptive word with their group.",
        "Complete the Five Senses Farm Investigation worksheet together or at tables.",
      ],
      teachingActivities: [
        "Mystery Feel Bag: Place an ear of corn or cotton boll in a cloth bag and let a volunteer guess what it is using only Touch.",
        "Sensory Word Wall: Write student descriptive words (fuzzy, crunchy, fragrant, bumpy, juicy) on chart paper.",
      ],
      guidingQuestions: [
        "Which sense helped you figure out what was inside the shaker jar without looking?",
        "How does a fluffy cotton boll feel different from a bumpy ear of corn?",
        "Why do farmers use their senses—like looking at leaves or smelling soil—to care for crops?",
      ],
    },
    handsOnActivity: {
      title: "Five Senses Farm Station Rotation",
      summary:
        "Explore five farm-themed sensory stations featuring cotton, leaves, corn kernels, herbs, and produce.",
      setupInstructions: [
        "Label 5 table stations with large picture icons for Sight, Touch, Smell, Hearing, and Taste.",
      ],
      studentDirections: [
        "Visit each sensory station with your small group when the chime rings.",
        "Use the matching sense for that station to observe the farm item closely.",
        "Tell your group one word that describes what you noticed, then draw or check it off on your sheet.",
      ],
      discussionQuestions: [
        "Which farm station was your favorite to explore?",
        "How did using more than one sense help you describe the farm items better?",
      ],
      scienceConnection:
        "Scientific observation relies on all five senses to gather accurate evidence about living things and natural materials.",
    },
    worksheet: {
      title: "Five Senses Farm Investigation",
      whenToUse:
        "Students carry this clip-on investigation sheet from station to station or complete it immediately after rotations.",
      pdfPath:
        "/worksheets/kindergarten/exploring-the-five-senses-on-the-farm-worksheet.pdf",
      layout: "five-senses-web",
      studentDirections:
        "In each sense box, draw the farm item you explored and circle or write a describing word!",
      prompts: [
        "See (Eyes): What colors and shapes did you spot?",
        "Touch (Hands): Was it soft, smooth, bumpy, or rough?",
        "Smell (Nose): Did it smell fresh, earthy, or sweet?",
        "Hear (Ears): Did the seeds sound loud, soft, or rattling?",
        "Taste (Mouth): Was the farm snack sweet, crisp, or juicy?",
      ],
    },
    assessment: {
      prompt: "Assess whether students can connect each sense to an agricultural observation.",
      questions: [
        "Which sense do you use to feel how soft cotton is?",
        "Name one describing word you discovered at the farm sensory stations.",
      ],
      exitTicketPdfPath:
        "/worksheets/kindergarten/exploring-the-five-senses-on-the-farm-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "The Vegetables We Eat",
          author: "Gail Gibbons",
          url: "https://openlibrary.org/search?q=The+Vegetables+We+Eat+Gail+Gibbons",
        },
        {
          title: "Who Grew My Soup?",
          author: "Tom Darbyshire",
          url: "https://openlibrary.org/search?q=Who+Grew+My+Soup+Tom+Darbyshire",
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
          description: "Interactive sensory and farm discovery games for K–2 classrooms.",
        },
      ],
    },
  },
];
