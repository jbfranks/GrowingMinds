import type { Lesson } from "../types";
import { OFFICIAL_TN_STANDARDS_URL } from "../siteContent";

export const THIRD_GRADE_LESSONS: Lesson[] = [
  {
    slug: "the-secret-life-of-soil",
    gradeSlug: "third-grade",
    gradeLabel: "Third Grade",
    lessonNumber: 1,
    title: "The Secret Life of Soil",
    estimatedTime: "45–50 minutes",
    subjectArea: "Earth & Life Science",
    shortDescription:
      "Students investigate soil composition and discover why healthy soil matters to agriculture by testing sand, clay, and loam for texture and water absorption.",
    learningObjectives: [
      "Identify the four main components of healthy soil: weathered rock/minerals, organic matter (humus), water, and air.",
      "Compare sand, clay, and loam by particle size, texture, and measured water absorption.",
      "Explain why loam is ideal for most agricultural crops.",
    ],
    topics: ["Soil", "Plants"],
    illustration: "/images/topic-soil.png",
    illustrationAlt:
      "Watercolor soil cross-section with dark humus, roots, earthworm, and garden trowel",
    standards: [
      {
        code: "3.ESS2.1",
        description:
          "Explain the cycle of water on Earth and how water moves through different materials and landforms.",
        connection:
          "Students measure how water infiltrates, passes through, or is retained by sand, clay, and loam soils.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "3.LS4.3",
        description:
          "Explain how changes to an environment's biodiversity influence human resources.",
        connection:
          "Students discover how living soil organisms (worms, fungi, bacteria) create nutrient-rich topsoil that supports food production.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "Samples of Sand, Clay, and Loam (potting/garden soil mix) — 100 mL per group",
        "3 clear funnels or cut plastic bottle tops lined with coffee filters",
        "3 graduated cylinders or marked clear cups to measure drained water",
        "100 mL measuring cups of water (3 per group) and timers",
        "Hand lenses and plastic spoons",
        "1 copy per student of 'Soil Investigation Data Sheet'",
      ],
      prepAhead: [
        "Set up 3 identical filter funnels over marked catch cups for each lab group.",
        "Pre-measure 3 equal portions of dry sand, clay, and loam per group.",
      ],
    },
    instructions: {
      introPrompt:
        "Ask students: 'Did you know one teaspoon of healthy farm soil holds more living microbes than there are people on Earth? Let's test three soil types to see which one crops like best!'",
      steps: [
        "Review the soil recipe: roughly 45% mineral particles (sand, silt, clay), 25% air, 25% water, and 5% organic matter (humus from decomposed leaves and roots).",
        "Compare particle sizes using a model: Sand = basketball (large, gritty, big air gaps), Silt = baseball (smooth), Clay = tiny marble (packs tightly).",
        "Guide groups through the Texture Ribbon Test and timed Water Absorption Test using equal 100 mL pours.",
        "Calculate water retained (Water Poured minus Water Drained) and chart results on the board.",
        "Complete the Soil Investigation Data Sheet.",
      ],
      teachingActivities: [
        "Particle Size Kinesthetic Model: Students stand arm's length apart (sand) vs. shoulder-to-shoulder (clay) while a volunteer tries to weave through like water droplets!",
        "Compost & Worm Connection: Discuss how decomposers keep loam dark, spongy, and fertile.",
      ],
      guidingQuestions: [
        "Which soil allowed water to drain out the fastest, and why?",
        "Why did clay hold water tightly or puddle on top instead of draining evenly?",
        "What makes loam—a balanced mix of sand, silt, clay, and organic matter—ideal for farming?",
      ],
    },
    handsOnActivity: {
      title: "Soil Permeability & Absorption Lab",
      summary:
        "Compare sand, clay, and loam by inspecting texture and measuring how much water each soil absorbs versus drains.",
      setupInstructions: [
        "Arrange 3 labeled filter funnels over marked catch cups alongside equal samples of sand, clay, and loam.",
      ],
      studentDirections: [
        "Examine dry and slightly damp pinches of sand, clay, and loam with a hand lens and record texture notes.",
        "Pour 100 mL of water slowly into each funnel and start a 2-minute timer.",
        "Measure how many milliliters of water drained into each catch cup and subtract from 100 mL to find water absorbed.",
      ],
      discussionQuestions: [
        "How did your measurements match your hypothesis?",
        "How could a farmer improve overly sandy or overly sticky clay soil?",
      ],
      scienceConnection:
        "Soil particle sizes and organic matter determine pore space, permeability, and water availability for crops.",
    },
    worksheet: {
      title: "Soil Investigation Data Sheet",
      whenToUse:
        "Use throughout the soil texture and water-absorption lab to record quantitative measurements and conclusions.",
      pdfPath: "/worksheets/third-grade/the-secret-life-of-soil-worksheet.pdf",
      layout: "soil-lab-table",
      studentDirections:
        "Record particle observations, water poured (mL), water drained (mL), and water absorbed for Sand, Clay, and Loam!",
      columns: ["Soil Type", "Particle Feel", "Water Drained (mL)", "Water Absorbed (mL)"],
      rows: ["Sand", "Clay", "Loam"],
      prompts: [
        "Based on your data, explain why loam is best for most Tennessee farm crops.",
      ],
    },
    assessment: {
      prompt: "Check understanding of soil composition and permeability data.",
      questions: [
        "Order sand, clay, and loam from fastest draining to slowest draining.",
        "Name the four main ingredients found in healthy agricultural soil.",
      ],
      exitTicketPdfPath:
        "/worksheets/third-grade/the-secret-life-of-soil-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "A Log's Life",
          author: "Wendy Pfeffer",
          url: "https://openlibrary.org/search?q=A+Logs+Life+Wendy+Pfeffer",
        },
        {
          title: "The Story of Seeds",
          author: "Nancy F. Castaldo",
          url: "https://openlibrary.org/search?q=The+Story+of+Seeds+Nancy+Castaldo",
        },
      ],
      videos: [
        {
          title: "USDA Soil Health Resources",
          url: "https://www.nrcs.usda.gov/conservation-basics/natural-resource-concerns/soil",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "USDA Soil Health Curriculum",
          url: "https://www.nrcs.usda.gov/conservation-basics/natural-resource-concerns/soil",
          kind: "website",
          description: "USDA NRCS soil science educator guides and classroom investigations.",
        },
      ],
    },
  },
  {
    slug: "bee-healthy-farm",
    gradeSlug: "third-grade",
    gradeLabel: "Third Grade",
    lessonNumber: 2,
    title: "Bee-Healthy Farm: The Importance of Pollinators",
    estimatedTime: "45 minutes",
    subjectArea: "Life Science & Ecosystems",
    shortDescription:
      "Students explore how pollinators support plant reproduction and biodiversity, simulate cross-pollination, and study flower anatomy.",
    learningObjectives: [
      "Identify key flower anatomy parts (petal, sepal, stamen/anther, pistil/stigma) and their roles in reproduction.",
      "Model how pollinators transfer pollen between flowers of the same species.",
      "Evaluate how pollinator biodiversity protects food crops and ecosystems.",
    ],
    topics: ["Pollination", "Plants", "Animals"],
    illustration: "/images/topic-honeybee.png",
    illustrationAlt:
      "Watercolor honeybee hovering over yellow and lavender wildflowers",
    standards: [
      {
        code: "3.LS4.3",
        description:
          "Explain how changes to an environment's biodiversity influence human resources.",
        connection:
          "Students learn that losing bee, butterfly, and native pollinator diversity directly reduces fruit, nut, and vegetable harvests.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "3.LS2.1",
        description:
          "Construct an argument to explain why some animals benefit from forming groups.",
        connection:
          "Students explore how honey bees live in organized colonies with specialized worker roles to pollinate and survive.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "Paper or craft-cup flowers with labeled anthers and stigmas (2–3 flower colors per table)",
        "Colored chalk powder or cornstarch + tempera in small center cups",
        "Cotton swabs or chenille-stem 'pollinators'",
        "Pollinator profile cards (honey bee, bumblebee, monarch butterfly, ruby-throated hummingbird, mason bee)",
        "1 copy per student of 'Pollinator Research and Flower Anatomy Sheet'",
      ],
      prepAhead: [
        "Prepare paper flowers with contrasting powder colors representing pollen from different crop varieties.",
        "Print pollinator profile cards for small-group research.",
      ],
    },
    instructions: {
      introPrompt:
        "Ask students: 'About one out of every three bites of food we eat depends on pollinators! What happens inside a flower when a bee stops by for nectar?'",
      steps: [
        "Teach core flower reproductive anatomy: Petals (attract pollinators), Stamen/Anther (makes pollen), Pistil/Stigma (sticky top that catches pollen), and Ovule (where seeds develop).",
        "Discuss diverse pollinators beyond honey bees—native mason bees, bumblebees, butterflies, beetles, and hummingbirds—and why each prefers certain flower shapes or colors.",
        "Conduct the cross-pollination simulation using cotton swabs and colored powders.",
        "Have pairs read a pollinator profile card and plan one way a farm can create a 'Bee-Healthy' habitat (wildflower hedgerows, clean water dishes, pesticide-safe practices).",
        "Complete the Pollinator Research and Flower Anatomy Sheet.",
      ],
      teachingActivities: [
        "Flower-Pollinator Matchmaker: Match tubular red flowers to hummingbirds, flat landing-pad blooms to butterflies, and fragrant blue/yellow blooms to bees.",
        "Waggle Dance Mini-Demo: Show how honey bees communicate nectar locations to their hive.",
      ],
      guidingQuestions: [
        "Why does pollen need to land on the sticky stigma of another flower of the same kind?",
        "How do honey bees benefit from working together in a hive?",
        "What changes could farmers or schools make to support more pollinators?",
      ],
    },
    handsOnActivity: {
      title: "Flower Anatomy & Cross-Pollination Simulation",
      summary:
        "Simulate cross-pollination using paper flowers, cotton swabs, and colored powder while researching pollinator traits.",
      setupInstructions: [
        "Place paper flower stations with colored pollen cups, cotton swabs, and pollinator profile cards at each table.",
      ],
      studentDirections: [
        "Dip your cotton-swab pollinator gently onto the anther of Flower 1 to gather pollen.",
        "Fly to Flower 2 and tap the sticky stigma—observe the color transfer.",
        "Read your table's pollinator profile card and record two adaptations on your worksheet.",
      ],
      discussionQuestions: [
        "Why is cross-pollination important for strong seeds and healthy crops?",
        "Which adaptations help your assigned pollinator gather pollen or nectar?",
      ],
      scienceConnection:
        "Flower structures and pollinator adaptations co-evolved to make plant reproduction and agricultural biodiversity possible.",
    },
    worksheet: {
      title: "Pollinator Research and Flower Anatomy Sheet",
      whenToUse:
        "Use during the pollination simulation and pollinator card study.",
      pdfPath: "/worksheets/third-grade/bee-healthy-farm-worksheet.pdf",
      layout: "anatomy-diagram",
      studentDirections:
        "Label the flower anatomy parts using the Word Bank and complete the Pollinator Profile notes below!",
      wordBank: ["Petal", "Sepal", "Stamen (Anther)", "Pistil (Stigma)", "Ovary / Seeds", "Stem"],
      prompts: [
        "My Researched Pollinator: ___________________",
        "Two ways this pollinator helps farms & ecosystems:",
        "One way farmers can protect pollinator habitats:",
      ],
    },
    assessment: {
      prompt: "Assess understanding of flower reproductive parts and pollinator biodiversity.",
      questions: [
        "Which part of a flower produces pollen, and which part receives it?",
        "How does protecting pollinator diversity help human food supplies?",
      ],
      exitTicketPdfPath:
        "/worksheets/third-grade/bee-healthy-farm-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "The Bee Book",
          author: "Charlotte Milner",
          url: "https://openlibrary.org/search?q=The+Bee+Book+Charlotte+Milner",
        },
        {
          title: "The Honeybee",
          author: "Kirsten Hall",
          url: "https://openlibrary.org/search?q=The+Honeybee+Kirsten+Hall",
        },
      ],
      videos: [
        {
          title: "How Pollination Works",
          url: "https://kidsgardening.org/",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "KidsGardening Pollinator Lesson Plans",
          url: "https://kidsgardening.org/",
          kind: "website",
          description: "Printable flower anatomy materials, pollinator cards, and garden design guides.",
        },
      ],
    },
  },
  {
    slug: "from-cotton-to-t-shirt",
    gradeSlug: "third-grade",
    gradeLabel: "Third Grade",
    lessonNumber: 3,
    title: "From Cotton to T-Shirt",
    estimatedTime: "45 minutes",
    subjectArea: "Science, Natural Resources & Design",
    shortDescription:
      "Students follow cotton from farm field through ginning, spinning, and weaving, then design their own functional cotton product.",
    learningObjectives: [
      "Trace the five agricultural and manufacturing stages from cotton plant to finished garment.",
      "Compare physical properties of raw cotton, combed roving, spun yarn, and woven/knitted fabric.",
      "Design a simple cotton product explaining why cotton's properties (softness, breathability, strength) fit its use.",
    ],
    topics: ["Plants", "Food Systems", "Engineering"],
    illustration: "/images/topic-cotton.png",
    illustrationAlt:
      "Watercolor white cotton bolls beside wooden yarn spool and folded woven cotton cloth",
    standards: [
      {
        code: "3.PS1.1",
        description:
          "Describe the properties of solids, liquids, and gases and identify that matter is made up of particles too small to be seen.",
        connection:
          "Students examine how microscopic twisted plant cellulose fibers combine into strong threads and woven fabrics.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "3.ETS1.1",
        description:
          "Design a solution to a real-world problem that includes specified criteria for constraints.",
        connection:
          "Students design a useful cotton item tailored to criteria such as durability, softness, or absorbency.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "Raw cotton bolls or cotton balls, thick cotton yarn, and two fabric types (t-shirt jersey knit & woven denim/canvas)",
        "Hand lenses and droppers with water (to test absorbency!)",
        "1 copy per student of 'Cotton Production Process Worksheet'",
      ],
      prepAhead: [
        "Prepare sample bags containing raw cotton, yarn, jersey knit, and woven cotton swatches for each group.",
      ],
    },
    instructions: {
      introPrompt:
        "Ask students: 'West Tennessee is one of the top cotton-growing regions in the United States! How do farmers and textile engineers turn a plant boll into a cozy hoodie or sturdy pair of jeans?'",
      steps: [
        "Walk through the complete production chain: 1. Planting & Growing, 2. Harvesting, 3. Ginning (removing seeds—nothing wasted, seeds make cottonseed oil and cattle feed!), 4. Carding & Spinning into yarn, 5. Weaving or Knitting & Sewing.",
        "Have groups examine raw cotton, yarn, jersey knit, and woven canvas under hand lenses—notice the difference between stretchy knit loops and tight woven grids.",
        "Test 2 drops of water on cotton fabric to observe absorbency.",
        "Challenge students to sketch a simple cotton product (tote bag, sports shirt, dish towel, apron) explaining why cotton properties fit their design.",
        "Complete the Cotton Production Process Worksheet.",
      ],
      teachingActivities: [
        "Knit vs. Woven Microscope Check: Stretch a t-shirt swatch gently vs. a denim/muslin swatch to feel how fiber arrangement changes strength and stretch.",
        "Zero-Waste Cotton Fact: Show how cotton stems, seeds, and lint are all used in agriculture.",
      ],
      guidingQuestions: [
        "Why is a tight weave better for a tote bag while a stretchy knit is better for a t-shirt?",
        "How did Eli Whitney's cotton gin change cotton processing?",
        "Why is cotton considered a renewable natural resource?",
      ],
    },
    handsOnActivity: {
      title: "Cotton Fiber Lab & Product Design",
      summary:
        "Inspect raw cotton, yarn, and two fabric weaves, then design a simple cotton product matched to its material properties.",
      setupInstructions: [
        "Place fiber sample kits, hand lenses, and small water droppers at each lab table.",
      ],
      studentDirections: [
        "Compare raw cotton, yarn, knit cloth, and woven cloth with a hand lens.",
        "Test stretchiness and water absorbency on the two fabric samples.",
        "Sketch and label a simple cotton product on your worksheet, noting which weave you would choose and why.",
      ],
      discussionQuestions: [
        "Which sample held together best when gently tugged?",
        "Why did you pick woven or knit fabric for your product design?",
      ],
      scienceConnection:
        "How natural fibers are aligned, spun, and woven determines a material's strength, flexibility, and real-world uses.",
    },
    worksheet: {
      title: "Cotton Production Process Worksheet",
      whenToUse:
        "Use during the production steps review and product design sketch.",
      pdfPath: "/worksheets/third-grade/from-cotton-to-t-shirt-worksheet.pdf",
      layout: "sequencing-four-step",
      studentDirections:
        "Summarize the stages of cotton production in order, then design your own cotton product on the back!",
      prompts: [
        "Stage 1 (Farm): Cotton grows in warm fields and bursts into bolls.",
        "Stage 2 (Ginning): Seeds are separated cleanly from soft fibers.",
        "Stage 3 (Spinning): Fibers are combed and twisted into yarn.",
        "Stage 4 (Weaving & Sewing): Yarn is woven/knitted into cloth and sewn into products.",
      ],
    },
    assessment: {
      prompt: "Check understanding of cotton processing and material properties.",
      questions: [
        "What happens during the ginning step of cotton production?",
        "Why does twisting cotton fibers into yarn make them stronger?",
      ],
      exitTicketPdfPath:
        "/worksheets/third-grade/from-cotton-to-t-shirt-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "The Story of Seeds",
          author: "Nancy F. Castaldo",
          url: "https://openlibrary.org/search?q=The+Story+of+Seeds+Nancy+Castaldo",
        },
        {
          title: "The Boy Who Harnessed the Wind",
          author: "William Kamkwamba and Bryan Mealer",
          url: "https://openlibrary.org/search?q=The+Boy+Who+Harnessed+the+Wind+William+Kamkwamba",
        },
      ],
      videos: [
        {
          title: "My American Farm STEM Games",
          url: "https://www.myamericanfarm.org/",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "Tennessee Farm Bureau Cotton Activity Sheets",
          url: "https://www.tnfarmbureau.org/",
          kind: "website",
          description: "Tennessee agriculture resources and cotton classroom activities.",
        },
      ],
    },
  },
  {
    slug: "build-an-irrigation-system",
    gradeSlug: "third-grade",
    gradeLabel: "Third Grade",
    lessonNumber: 4,
    title: "Build an Irrigation System",
    estimatedTime: "50 minutes",
    subjectArea: "Engineering Design & Earth Science",
    shortDescription:
      "Students discover how farmers move water to crops when rainfall isn't enough and engineer a miniature gravity-fed irrigation system.",
    learningObjectives: [
      "Explain why farmers use irrigation to deliver water directly to plant roots.",
      "Apply the engineering design process (Ask, Imagine, Plan, Create, Test, Improve) within material constraints.",
      "Test and refine a miniature model irrigation system to water two or more 'crop spots' evenly without spilling.",
    ],
    topics: ["Engineering", "Conservation", "Plants"],
    illustration: "/images/topic-ag-tech.png",
    illustrationAlt:
      "Watercolor farmhouse barn, windmill, fence, and pasture fields",
    standards: [
      {
        code: "3.ETS1.1",
        description:
          "Design a solution to a real-world problem that includes specified criteria for constraints.",
        connection:
          "Students build a working irrigation prototype using limited straws, cups, and tape that delivers water evenly to crop zones.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "3.ETS1.2",
        description:
          "Apply evidence or research to support a design solution.",
        connection:
          "Students observe leaks or uneven flow during Trial 1 and use test evidence to redesign for Trial 2.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "Plastic drinking straws (6–8 per group)",
        "Flexible plastic tubing or paper towel tubes, recycled water bottles, and small paper cups",
        "Aluminum foil trays or plastic bins to catch water",
        "2 small sponges or cotton-ball 'crop patches' placed inside each tray",
        "Masking tape, clay/putty for sealing joints, and 200 mL water cup",
        "1 copy per student of 'Irrigation Engineering Design Sheet'",
      ],
      prepAhead: [
        "Pre-poke starter holes near the bottom of plastic reservoir cups if needed for safe assembly.",
        "Place 2 dry sponges spaced 8 inches apart inside each team's catch tray as target crops.",
      ],
    },
    instructions: {
      introPrompt:
        "Ask students: 'When Tennessee has a dry summer week with no rain, how do farmers keep rows of thirsty tomatoes or corn watered without wasting water?'",
      steps: [
        "Introduce irrigation types used in agriculture: drip irrigation (slow drops right at roots), sprinkler/center-pivot systems, and gravity-fed channels.",
        "Present the engineering challenge & constraints: Using only your team's reservoir cup, straws, tape, and clay, deliver 150 mL of water from a raised bottle/cup evenly to two separate 'crop sponges' with minimal leaks.",
        "Have teams sketch their blueprint first before picking up materials.",
        "Run Trial 1 over catch trays, inspect which crop got watered and where leaks happened, and allow 8 minutes to improve the design.",
        "Run Trial 2 and record improvements on the Irrigation Engineering Design Sheet.",
      ],
      teachingActivities: [
        "Gravity Flow Mini-Demo: Hold a straw level vs. angled downward to demonstrate why elevation helps water flow without pumps.",
        "Efficiency Check: Measure unused spilled water in the tray vs. water absorbed by the crop sponges.",
      ],
      guidingQuestions: [
        "How did raising your water source higher affect how fast water flowed?",
        "Where did leaks occur in Trial 1, and how did your team fix them?",
        "Why is drip irrigation less wasteful than spraying water high into hot sunny air?",
      ],
    },
    handsOnActivity: {
      title: "Miniature Farm Irrigation Engineering Challenge",
      summary:
        "Use straws, tubing, recycled bottles, and cups to engineer, test, and improve a miniature irrigation system.",
      setupInstructions: [
        "Give each engineering team a tray with two dry crop sponges, a reservoir cup, straws, tape, and modeling clay.",
      ],
      studentDirections: [
        "Draw your blueprint showing how water will split to reach both crop sponges.",
        "Build your system and prop up the reservoir cup with books or blocks.",
        "Pour 150 mL of water into the reservoir for Trial 1, note results, improve leaks/angles, and run Trial 2.",
      ],
      discussionQuestions: [
        "Did both crop sponges get an equal share of water?",
        "What engineering change made the biggest difference in Trial 2?",
      ],
      scienceConnection:
        "Engineering design uses gravity, sealed channels, and iterative testing to conserve water while nourishing crops.",
    },
    worksheet: {
      title: "Irrigation Engineering Design Sheet",
      whenToUse:
        "Use throughout the Plan, Test 1, Improve, and Test 2 engineering cycle.",
      pdfPath:
        "/worksheets/third-grade/build-an-irrigation-system-worksheet.pdf",
      layout: "engineering-blueprint",
      studentDirections:
        "Sketch your irrigation blueprint in the grid box, record Trial 1 results, list one improvement, and record Trial 2!",
      prompts: [
        "Criteria: Deliver water to 2 crop zones with minimal spills.",
        "Trial 1 Observations (What worked? Where did it leak?):",
        "Redesign Change for Trial 2:",
      ],
    },
    assessment: {
      prompt: "Check understanding of irrigation purpose and engineering iteration.",
      questions: [
        "Why do farmers use irrigation systems during dry periods?",
        "Describe one improvement your team made after testing your first design.",
      ],
      exitTicketPdfPath:
        "/worksheets/third-grade/build-an-irrigation-system-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "A Drop of Water",
          author: "Walter Wick",
          url: "https://openlibrary.org/search?q=A+Drop+of+Water+Walter+Wick",
        },
        {
          title: "The Boy Who Harnessed the Wind",
          author: "William Kamkwamba and Bryan Mealer",
          url: "https://openlibrary.org/search?q=The+Boy+Who+Harnessed+the+Wind+William+Kamkwamba",
        },
      ],
      videos: [
        {
          title: "Agricultural Irrigation Videos",
          url: "https://agclassroom.org/matrix/",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "National Agriculture in the Classroom",
          url: "https://agclassroom.org/matrix/",
          kind: "website",
          description: "Water engineering and irrigation lessons in the Curriculum Matrix.",
        },
        {
          title: "My American Farm",
          url: "https://www.myamericanfarm.org/",
          kind: "website",
          description: "Interactive water management and farm STEM games.",
        },
      ],
    },
  },
  {
    slug: "the-farm-food-web",
    gradeSlug: "third-grade",
    gradeLabel: "Third Grade",
    lessonNumber: 5,
    title: "The Farm Food Web",
    estimatedTime: "45 minutes",
    subjectArea: "Life Science & Ecosystems",
    shortDescription:
      "Students investigate how sunlight, crops, insects, farm animals, predators, and decomposers interact in an agricultural ecosystem using organism cards and string.",
    learningObjectives: [
      "Define and identify producers, consumers (herbivores, carnivores, omnivores), and decomposers on a farm.",
      "Construct a physical food web model showing how energy flows from the sun through a farm ecosystem.",
      "Predict how removing or changing one organism affects the rest of the farm food web.",
    ],
    topics: ["Animals", "Plants", "Conservation"],
    illustration: "/images/topic-farm-animals.png",
    illustrationAlt:
      "Watercolor cow, sheep, and hen in a farm ecosystem near a wooden fence",
    standards: [
      {
        code: "3.LS4.3",
        description:
          "Explain how changes to an environment's biodiversity influence human resources.",
        connection:
          "Students model how helpful insects, birds, decomposers, and crops rely on one another to keep a farm productive.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "3.LS2.1",
        description:
          "Construct an argument to explain why some animals benefit from forming groups.",
        connection:
          "Students see how interconnected populations within an agricultural ecosystem maintain balance.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "Organism lanyard or table cards (Sun, Corn/Clover, Apple Tree, Aphid, Honey Bee, Ladybug, Chicken, Barn Owl, Dairy Cow, Earthworm, Fungi/Bacteria, Human)",
        "1–2 balls of cotton string or yarn for weaving the food web",
        "1 copy per student of 'Farm Ecosystem Food Web Diagram'",
      ],
      prepAhead: [
        "Print 12–15 farm organism cards with simple pictures and role clues (Producer, Consumer, Decomposer).",
      ],
    },
    instructions: {
      introPrompt:
        "Ask students: 'A farm isn't just cows and corn—it's a living neighborhood! What happens when ladybugs eat aphids, earthworms enrich soil, and owls hunt field mice near the barn?'",
      steps: [
        "Review energy flow terms: Sun (energy source), Producers (crops, clover, trees that make food from sunlight), Consumers (animals & helpful insects), and Decomposers (earthworms, fungi, bacteria that recycle nutrients back to soil).",
        "Distribute organism cards to students sitting in a large circle (or small table groups).",
        "Start with the Sun holding the string, pass it to a Producer (corn or clover), then to a Consumer (cow, aphid, bee), to a Predator (ladybug, chicken, owl), and finally to a Decomposer (earthworm) returning to the soil.",
        "Build multiple overlapping connections until a true web forms, then gently tug one strand (e.g., 'What if pollinators disappeared?') so students feel the ripple across the web.",
        "Complete the Farm Ecosystem Food Web Diagram worksheet.",
      ],
      teachingActivities: [
        "Ecosystem Disturbance Check: Gently drop one string (such as decomposers or bees) and ask neighboring organisms how their food or soil changes.",
        "Beneficial Bug Spotlight: Highlight how ladybugs and owls help farmers naturally manage pests.",
      ],
      guidingQuestions: [
        "Why does every food web begin with energy from the Sun and green plants?",
        "What is the important cleanup job of decomposers like earthworms?",
        "How did tugging one string show that farm organisms depend on one another?",
      ],
    },
    handsOnActivity: {
      title: "Yarn Farm Food Web Simulation",
      summary:
        "Build a connected farm ecosystem food web using organism picture cards and string, then test how ecosystem changes ripple through the web.",
      setupInstructions: [
        "Seat students in a circle (or small groups of 6–8) with organism cards visible and a ball of string ready.",
      ],
      studentDirections: [
        "Read your organism card and decide whether you are the Sun, a Producer, a Consumer, or a Decomposer.",
        "Pass the yarn to an organism connected to yours by energy flow, holding onto your section of string.",
        "When the web is complete, watch what happens when one organism's card gets gently tugged!",
      ],
      discussionQuestions: [
        "Which organism had the most strings connected to it?",
        "How do farmers benefit from keeping healthy biodiversity around their fields?",
      ],
      scienceConnection:
        "Energy flows from the sun through producers, consumers, and decomposers in interconnected agricultural ecosystems.",
    },
    worksheet: {
      title: "Farm Ecosystem Food Web Diagram",
      whenToUse:
        "Complete after the yarn web simulation to draw arrows showing energy transfer.",
      pdfPath: "/worksheets/third-grade/the-farm-food-web-worksheet.pdf",
      layout: "food-web-map",
      studentDirections:
        "Draw arrows showing energy flow (from what is eaten TO what eats it) between Sun, Producers, Consumers, and Decomposers!",
      wordBank: ["Sun", "Clover & Corn", "Honey Bee", "Chicken", "Barn Owl", "Earthworm"],
      prompts: [
        "Circle one Producer in green, two Consumers in blue, and one Decomposer in brown.",
        "Explain what would happen to the farm if earthworms disappeared from the soil.",
      ],
    },
    assessment: {
      prompt: "Check understanding of producers, consumers, decomposers, and food web interdependence.",
      questions: [
        "Explain the difference between a producer and a decomposer on a farm.",
        "What happens to a food web when one population decreases suddenly?",
      ],
      exitTicketPdfPath:
        "/worksheets/third-grade/the-farm-food-web-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "A Log's Life",
          author: "Wendy Pfeffer",
          url: "https://openlibrary.org/search?q=A+Logs+Life+Wendy+Pfeffer",
        },
        {
          title: "The Honeybee",
          author: "Kirsten Hall",
          url: "https://openlibrary.org/search?q=The+Honeybee+Kirsten+Hall",
        },
      ],
      videos: [
        {
          title: "My American Farm STEM Games",
          url: "https://www.myamericanfarm.org/",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "The Nature Conservancy Nature Lab",
          url: "https://www.nature.org/en-us/about-us/who-we-are/how-we-work/youth-engagement/nature-lab/",
          kind: "website",
          description: "Environmental science, food webs, and ecosystem curriculum materials.",
        },
      ],
    },
  },
  {
    slug: "agricultural-engineering-design-a-farm-machine",
    gradeSlug: "third-grade",
    gradeLabel: "Third Grade",
    lessonNumber: 6,
    title: "Agricultural Engineering: Design a Farm Machine",
    estimatedTime: "50 minutes",
    subjectArea: "Physical Science & Engineering",
    shortDescription:
      "Students explore how farm machinery uses simple machines and forces to move crops, then engineer a model machine from recycled materials.",
    learningObjectives: [
      "Identify simple machines (lever, inclined plane, wheel and axle, pulley) used in farm equipment.",
      "Design and build a model farm machine using recycled materials that transports small objects (such as dried corn kernels or pompoms) at least 12 inches.",
      "Explain how pushes, pulls, and simple machines reduce the effort needed to move farm loads.",
    ],
    topics: ["Engineering", "Food Systems"],
    illustration: "/images/grade-4.png",
    illustrationAlt:
      "Watercolor vintage sage-green farm tractor beside sunflowers and crop rows",
    standards: [
      {
        code: "3.PS2.1",
        description:
          "Explain the cause and effect relationship of magnets and balanced/unbalanced forces on the motion of an object.",
        connection:
          "Students test how balanced and unbalanced forces (pushes, pulls, ramps, levers) move harvested loads.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "3.ETS1.1",
        description:
          "Design a solution to a real-world problem that includes specified criteria for constraints.",
        connection:
          "Students build a working crop-moving machine within material and distance constraints.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "Recycled materials: cardboard boxes/tubes, bottle caps (wheels), wooden skewers/straws (axles), craft sticks, string, paper cups",
        "Cargo objects to move: 10 dried corn kernels, marbles, or pompoms ('harvested pumpkins')",
        "Masking tape, scissors, and rulers (12-inch test zone marked on desks)",
        "1 copy per student of 'Engineering Design and Testing Sheet'",
      ],
      prepAhead: [
        "Mark a 12-inch 'Field to Barn' transport track with masking tape on each team's desk.",
        "Sort recycled building materials into team supply kits.",
      ],
    },
    instructions: {
      introPrompt:
        "Show photos of a tractor, grain elevator, and hay wagon and ask: 'One pumpkin isn't too heavy—but what if a farmer harvests 5,000 pumpkins in one week? What simple machines help farmers do big work?'",
      steps: [
        "Review simple machines found on farms: Wheel & Axle (tractors/wagons), Inclined Plane (loading ramps/conveyors), Lever (wheelbarrows/pitchforks), and Pulley (hayloft hoists).",
        "Present the engineering challenge: Build a model farm machine from recycled supplies that safely transports 10 'harvested crops' across a 12-inch track without dropping them.",
        "Give teams 5 minutes to sketch their design and list which simple machine(s) they will use.",
        "Build, test across the 12-inch track, record how many crops stayed inside, refine, and retest.",
        "Complete the Engineering Design and Testing Sheet.",
      ],
      teachingActivities: [
        "Simple Machine Scavenger Match: Point to parts of a tractor or wheelbarrow photo and name the simple machines inside.",
        "Crop-Transport Showcase: Have teams demonstrate their machine and explain which forces move the load.",
      ],
      guidingQuestions: [
        "Which simple machine helped your model move crops most smoothly?",
        "How did friction or bumpy wheels slow down your prototype, and how did you fix it?",
        "How do real agricultural engineers design machines to protect fragile fruits from bruising?",
      ],
    },
    handsOnActivity: {
      title: "Farm Machine Engineering Build",
      summary:
        "Build and test a model machine using recycled materials to transport small objects safely from a field zone to a barn zone.",
      setupInstructions: [
        "Set out recycled kits, 10 cargo objects, tape, and a 12-inch taped test track at each table.",
      ],
      studentDirections: [
        "Plan a wagon, conveyor ramp, crane pulley, or scoop lever using at least one simple machine.",
        "Build your prototype and test moving 10 objects 12 inches across your desk track.",
        "Record your score, make one improvement, and test again!",
      ],
      discussionQuestions: [
        "What happened when your load was too heavy or uneven?",
        "How could you combine two simple machines to make your farm machine even faster?",
      ],
      scienceConnection:
        "Simple machines redirect pushes and pulls to multiply force or change direction, making heavy agricultural work efficient.",
    },
    worksheet: {
      title: "Engineering Design and Testing Sheet",
      whenToUse:
        "Use from initial blueprint sketching through Trial 1 and Trial 2 testing.",
      pdfPath:
        "/worksheets/third-grade/agricultural-engineering-design-a-farm-machine-worksheet.pdf",
      layout: "engineering-blueprint",
      studentDirections:
        "Draw your farm machine blueprint, circle the simple machines you used, and record your Trial 1 and Trial 2 cargo counts!",
      prompts: [
        "Simple Machines Used: [ ] Wheel & Axle  [ ] Ramp  [ ] Lever  [ ] Pulley",
        "Trial 1 Crops Delivered (out of 10): ____   What needed improvement?",
        "Trial 2 Crops Delivered (out of 10): ____",
      ],
    },
    assessment: {
      prompt: "Assess understanding of simple machines, forces, and engineering testing.",
      questions: [
        "Name two simple machines found on a farm tractor or wagon.",
        "Explain how an engineering test helps improve a farm machine design.",
      ],
      exitTicketPdfPath:
        "/worksheets/third-grade/agricultural-engineering-design-a-farm-machine-exit-ticket.pdf",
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
          title: "My American Farm STEM Games",
          url: "https://www.myamericanfarm.org/",
          kind: "video",
        },
        {
          title: "Precision Agriculture Videos",
          url: "https://agclassroom.org/matrix/",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "My American Farm STEM and Engineering Resources",
          url: "https://www.myamericanfarm.org/",
          kind: "website",
          description: "Agricultural engineering games, career spotlights, and STEM lessons.",
        },
      ],
    },
  },
  {
    slug: "what-happens-when-we-compost",
    gradeSlug: "third-grade",
    gradeLabel: "Third Grade",
    lessonNumber: 7,
    title: "What Happens When We Compost?",
    estimatedTime: "40 minutes (+ weekly observations)",
    subjectArea: "Life Science & Soil Stewardship",
    shortDescription:
      "Students explore decomposition and soil ecosystems by starting a classroom compost observation container with layered organic materials.",
    learningObjectives: [
      "Distinguish between biodegradable organic materials ('greens' and 'browns') and non-compostable items.",
      "Explain the role of decomposers (bacteria, fungi, worms, pill bugs) in breaking down matter into nutrient-rich compost.",
      "Observe and record physical changes in decomposing materials over several weeks.",
    ],
    topics: ["Soil", "Conservation", "Plants"],
    illustration: "/images/accent-garden.png",
    illustrationAlt:
      "Watercolor watering can, hand trowel, seed packets, and green seedlings",
    standards: [
      {
        code: "3.LS4.3",
        description:
          "Explain how changes to an environment's biodiversity influence human resources.",
        connection:
          "Students discover how soil decomposers recycle food scraps and yard waste into natural fertilizer that reduces landfill waste.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "3.PS1.1",
        description:
          "Describe the properties of solids, liquids, and gases and identify that matter is made up of particles too small to be seen.",
        connection:
          "Students observe solid leaves and peels breaking down into smaller soil particles, moisture, and warmth as matter transforms.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "Clear 2-liter soda bottle with top cut off (or clear plastic bin with small air holes)",
        "Brown materials (shredded dry leaves, torn uncoated brown paper, twigs)",
        "Green materials (apple cores, banana peels, lettuce scraps, coffee grounds — NO meat, dairy, or oils)",
        "1–2 cups of real garden soil (to introduce helpful microbes) and water spray bottle",
        "1 piece of non-organic control item (e.g., small clean plastic bottle cap) to compare decomposition",
        "1 copy per student of 'Compost Observation Journal'",
      ],
      prepAhead: [
        "Cut tops off clear bottles and poke tiny air holes along the sides.",
        "Collect safe fruit/veggie scraps and dry autumn leaves in labeled bowls.",
      ],
    },
    instructions: {
      introPrompt:
        "Hold up an apple core and a dry leaf and ask: 'In a forest or on a farm, nobody sweeps up fallen leaves—yet they disappear! Where do they go, and how can farmers copy nature's recycling team?'",
      steps: [
        "Define 'composting' as nature's way of turning organic plant scraps into dark, crumbly, nutrient-rich humus for soil.",
        "Teach the Compost Recipe: 'Browns' (dry leaves/paper for carbon) + 'Greens' (veggie/fruit scraps for nitrogen) + Garden Soil (microbe decomposers) + Water + Air.",
        "Explain what NEVER goes in classroom compost (meat, cheese, oil, plastic).",
        "Layer Browns, Greens, Soil, and mist with water inside the clear observation container, tucking one plastic bottle cap near the window wall as a comparison item.",
        "Record Week 1 baseline observations in the Compost Observation Journal and set a weekly check schedule.",
      ],
      teachingActivities: [
        "Greens vs. Browns Sort: Sort picture cards into Green (banana peel, grass), Brown (dry leaves, cardboard), and Keep Out (milk carton, plastic fork).",
        "FBI Decomposers Chant: Teach 'Fungi, Bacteria, and Invertebrates' (worms/pill bugs) as nature's cleanup crew.",
      ],
      guidingQuestions: [
        "Why do we need both dry Browns and moist Greens in a healthy compost bin?",
        "What do you predict will happen to the apple peel compared to the plastic bottle cap after 4 weeks?",
        "How does adding finished compost help farmers grow stronger crops?",
      ],
    },
    handsOnActivity: {
      title: "Classroom Mini-Compost Bottle Lab",
      summary:
        "Build a layered clear compost observation container using safe organic materials and track decomposition changes over time.",
      setupInstructions: [
        "Place bowls of dry leaves/shredded paper, chopped fruit/veggie scraps, garden soil, spoons, and mist bottles at stations.",
      ],
      studentDirections: [
        "Layer 1 inch of garden soil at the bottom, followed by Browns (leaves/paper), Greens (fruit/veggie scraps), and another light scoop of soil.",
        "Place a single small plastic cap against the clear wall so you can compare it with the food scraps.",
        "Mist lightly with water until damp like a wrung-out sponge and draw Week 1 in your journal.",
      ],
      discussionQuestions: [
        "Why did we poke tiny air holes into the bottle?",
        "What changes in color, size, or smell do you expect to see first?",
      ],
      scienceConnection:
        "Decomposers break down organic matter into recycled nutrients, connecting plant life cycles back to healthy farm soil.",
    },
    worksheet: {
      title: "Compost Observation Journal",
      whenToUse:
        "Use on setup day (Week 1) and revisit across Weeks 2, 3, and 4 to track decomposition.",
      pdfPath: "/worksheets/third-grade/what-happens-when-we-compost-worksheet.pdf",
      layout: "observation-journal",
      studentDirections:
        "Sketch your compost layers at each weekly checkpoint and note changes in the apple peel vs. the plastic cap!",
      prompts: [
        "Week 1: Fresh layers (Browns, Greens, Soil, Plastic Cap).",
        "Week 2: Look for shrinking, darkening, or moisture.",
        "Week 3: What changed in the food scraps vs. plastic?",
        "Week 4: Final compost summary—how does this help soil?",
      ],
    },
    assessment: {
      prompt: "Verify students understand compost ingredients and the role of decomposers.",
      questions: [
        "Name two 'Green' items and two 'Brown' items that belong in compost.",
        "Why do farmers and gardeners add finished compost to soil?",
      ],
      exitTicketPdfPath:
        "/worksheets/third-grade/what-happens-when-we-compost-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "A Log's Life",
          author: "Wendy Pfeffer",
          url: "https://openlibrary.org/search?q=A+Logs+Life+Wendy+Pfeffer",
        },
        {
          title: "The Vegetables We Eat",
          author: "Gail Gibbons",
          url: "https://openlibrary.org/search?q=The+Vegetables+We+Eat+Gail+Gibbons",
        },
      ],
      videos: [
        {
          title: "USDA Soil Health Resources",
          url: "https://www.nrcs.usda.gov/conservation-basics/natural-resource-concerns/soil",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "KidsGardening Resource Library",
          url: "https://kidsgardening.org/",
          kind: "website",
          description: "School composting guides, soil labs, and garden lesson plans.",
        },
      ],
    },
  },
];
