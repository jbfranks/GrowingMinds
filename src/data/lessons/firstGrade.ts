import type { Lesson } from "../types";
import { OFFICIAL_TN_STANDARDS_URL } from "../siteContent";

export const FIRST_GRADE_LESSONS: Lesson[] = [
  {
    slug: "the-life-cycle-of-a-plant",
    gradeSlug: "first-grade",
    gradeLabel: "First Grade",
    lessonNumber: 1,
    title: "The Life Cycle of a Plant",
    estimatedTime: "45 minutes (+ daily 5-min observations)",
    subjectArea: "Life Science & Agriculture",
    shortDescription:
      "Students learn the stages of plant growth from dormant seed to mature plant by growing bean seeds in clear classroom cups.",
    learningObjectives: [
      "Sequence the four main stages of a plant's life cycle: seed, sprout/germination, seedling, and adult plant.",
      "Observe and describe how roots, stems, and leaves develop over time.",
      "Explain why farmers plant seeds at the right season and care for crops as they grow.",
    ],
    topics: ["Plants"],
    illustration: "/images/topic-seedling.png",
    illustrationAlt:
      "Watercolor glass jar showing a sprouting bean seedling with roots and leaves",
    standards: [
      {
        code: "1.LS1.2",
        description:
          "Illustrate and summarize the life cycle of plants.",
        connection:
          "Students germinate bean seeds and sketch each developmental stage from seed coat split to leafy young plant.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "1.LS1.1",
        description:
          "Recognize the structure of plants (roots, stems, leaves, flowers, fruits) and describe the function of the parts.",
        connection:
          "Clear observation cups let students directly watch roots absorb water while stems and leaves reach toward light.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "Clear 9-oz plastic cups (1 per student)",
        "Damp paper towels or light potting soil (enough for all cups)",
        "Lima or pinto bean seeds (2–3 per student, pre-soaked)",
        "Spray bottles with water",
        "1 copy per student of 'Seed Growth Observation Journal'",
        "Hand lenses (1 per pair)",
      ],
      prepAhead: [
        "Soak bean seeds overnight in room-temperature water so germination starts rapidly.",
        "Pre-label cups or prepare student name strips.",
      ],
    },
    instructions: {
      introPrompt:
        "Show a dry bean seed alongside a full-grown leafy green bean plant photo and ask: 'How does something smaller than your fingernail turn into a tall plant that makes new beans?'",
      steps: [
        "Introduce the four plant life cycle stages on the board: 1. Seed, 2. Germination (root peeks out), 3. Seedling (stem and first leaves), 4. Mature Plant (flowers and new seeds).",
        "Briefly inspect a soaked bean seed together so students notice the seed coat and tiny baby plant tucked inside.",
        "Guide students to line a clear cup with damp paper towel (or fill with soil) and tuck two bean seeds flat against the cup side.",
        "Place cups in a warm, bright window and mist every couple of days.",
        "Record initial observations and predictions in the Seed Growth Observation Journal.",
      ],
      teachingActivities: [
        "Act Out a Seed Growing: Students curl into a tiny seed on the rug, stretch one foot out like a root, stand slowly as a stem, and open arms as leaves.",
        "Parts & Jobs Review: Match root, stem, leaf, and flower cards to their jobs.",
      ],
      guidingQuestions: [
        "Which part of the plant comes out of the seed first—roots or leaves? Why?",
        "How does the stem help the leaves get sunlight?",
        "When an adult plant makes flowers and seeds, how does the cycle start all over again?",
      ],
    },
    handsOnActivity: {
      title: "Bean Seed Germination Cups",
      summary:
        "Grow bean seeds inside clear cups so students can watch germination, root hair growth, and leaf unfurling firsthand.",
      setupInstructions: [
        "Set out trays with clear cups, paper towels (or potting mix), pre-soaked bean seeds, and water spray bottles.",
      ],
      studentDirections: [
        "Fold a damp paper towel snugly inside your clear cup (or fill 3/4 with moist soil).",
        "Place 2 bean seeds halfway down between the towel and the clear cup wall so you can see them clearly.",
        "Spray gently with water so the towel stays moist, not flooded.",
        "Use a hand lens every 2–3 days to sketch changes in your Seed Growth Observation Journal.",
      ],
      discussionQuestions: [
        "How many days did it take for your seed coat to open?",
        "What does the young seedling need once its leaves open?",
      ],
      scienceConnection:
        "Plants move through a predictable life cycle in which each structure (roots, stems, leaves, flowers) performs a vital function for survival and reproduction.",
    },
    worksheet: {
      title: "Seed Growth Observation Journal",
      whenToUse:
        "Use on planting day and continue recording observations across four checkpoints over two weeks.",
      pdfPath: "/worksheets/first-grade/the-life-cycle-of-a-plant-worksheet.pdf",
      layout: "observation-journal",
      studentDirections:
        "Draw and label your bean seed at each growth stage. Write one sentence describing what changed!",
      prompts: [
        "Stage 1 (Day 1): Dry & soaked seed observations.",
        "Stage 2 (Day 4): Germination—look for the tiny root!",
        "Stage 3 (Day 8): Seedling—draw the stem and first leaves.",
        "Stage 4 (Day 14): Young Plant—measure height and label roots, stem, and leaves.",
      ],
    },
    assessment: {
      prompt: "Check understanding of plant life cycle stages and plant parts.",
      questions: [
        "Put these stages in order: Seedling, Seed, Adult Plant, Germination.",
        "Which plant part takes in water from the soil?",
      ],
      exitTicketPdfPath:
        "/worksheets/first-grade/the-life-cycle-of-a-plant-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "From Seed to Plant",
          author: "Gail Gibbons",
          url: "https://openlibrary.org/search?q=From+Seed+to+Plant+Gail+Gibbons",
        },
        {
          title: "A Seed Is Sleepy",
          author: "Dianna Hutts Aston",
          url: "https://openlibrary.org/search?q=A+Seed+Is+Sleepy+Dianna+Hutts+Aston",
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
          title: "KidsGardening Seed Activities",
          url: "https://kidsgardening.org/",
          kind: "website",
          description: "Seed-starting guides and elementary plant science units.",
        },
        {
          title: "Tennessee First Grade Agriculture Curriculum (NAITC Matrix)",
          url: "https://agclassroom.org/matrix/",
          kind: "website",
          description: "Standards-aligned agriculture lessons for First Grade.",
        },
      ],
    },
  },
  {
    slug: "honey-bees-are-helpers",
    gradeSlug: "first-grade",
    gradeLabel: "First Grade",
    lessonNumber: 2,
    title: "Honey Bees Are Helpers",
    estimatedTime: "40 minutes",
    subjectArea: "Life Science & Pollination",
    shortDescription:
      "Students discover how honey bees and other pollinators help flowering plants make fruits and seeds by modeling pollination with cotton swabs.",
    learningObjectives: [
      "Explain what pollen is and how bees move it from flower to flower.",
      "Describe why pollination is needed for farms to grow apples, pumpkins, berries, and vegetables.",
      "Identify the main parts of a flower involved in pollination (petals, stem, center/stamen).",
    ],
    topics: ["Pollination", "Plants", "Animals"],
    illustration: "/images/topic-honeybee.png",
    illustrationAlt:
      "Watercolor honeybee hovering over golden and lavender wildflowers with pollen dust",
    standards: [
      {
        code: "1.LS1.1",
        description:
          "Recognize the structure of plants (roots, stems, leaves, flowers, fruits) and describe the function of the parts.",
        connection:
          "Students examine how bright flowers attract pollinators so plants can make fruits and new seeds.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "1.LS2.3",
        description:
          "Recognize how plants depend on their surroundings and other living things to meet their needs in the places they live.",
        connection:
          "Students model the mutual partnership between honey bees (gathering nectar) and farm crops (receiving pollen).",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "Paper flower cutouts in 2–3 colors (2 flowers per student or pair)",
        "Small cups or paper bowls placed in the center of each paper flower",
        "Colored chalk powder, cornstarch mixed with tempera, or cheese-puff crumbs (2 colors to represent pollen)",
        "Cotton swabs (1–2 per student, acting as 'fuzzy bee legs')",
        "1 copy per student of 'Pollinator Identification and Flower Labeling'",
      ],
      prepAhead: [
        "Cut or print paper flowers and tape a small cup with colored powder in the center of each flower.",
        "Assign Flower A one powder color (e.g., yellow) and Flower B a second color (e.g., orange/pink) so pollen transfer is easy to spot.",
      ],
    },
    instructions: {
      introPrompt:
        "Show pictures of strawberries, apples, and pumpkins and ask: 'Did you know a tiny buzzing insect helped grow almost every single one of these? How could a honey bee help a plant make a juicy apple?'",
      steps: [
        "Introduce the word 'pollen'—a powdery yellow dust inside flowers that plants need to share in order to make seeds and fruit.",
        "Explain how honey bees visit flowers to drink sweet nectar, and how fuzzy hairs on their legs accidentally pick up pollen and carry it to the next flower.",
        "Review simple flower parts: roots, stem, leaf, petals, and pollen center.",
        "Demonstrate the cotton-swab pollination simulation, pointing out how both colors mix when the bee visits multiple blooms.",
        "Have students complete the simulation and label their Pollinator Identification and Flower Labeling worksheet.",
      ],
      teachingActivities: [
        "Pollinator Line-Up: Name other farm helpers besides honey bees (bumblebees, butterflies, hummingbirds, moths).",
        "Bee-Friendly Garden Brainstorm: List ways farms and schools can help bees (planting wildflowers, avoiding sprays when flowers bloom).",
      ],
      guidingQuestions: [
        "Why do flowers have bright, colorful petals and sweet smells?",
        "What did you notice on your cotton swab after visiting the first flower?",
        "How would our grocery stores look if pollinators stopped visiting farm crops?",
      ],
    },
    handsOnActivity: {
      title: "Cotton-Swab Pollination Simulation",
      summary:
        "Students use cotton swabs as 'bees' to transfer colored powder between paper flowers and observe cross-pollination.",
      setupInstructions: [
        "Place pairs of Flower A and Flower B paper blooms across student tables, each holding a pinch of colored powder in its center cup.",
      ],
      studentDirections: [
        "Hold your cotton swab like a buzzing honey bee flying toward Flower A.",
        "Gently dip the cotton swab into Flower A's center to drink 'nectar'—look closely at the yellow pollen stuck to the cotton!",
        "Fly your bee over to Flower B and dab the center. Notice how pollen from Flower A rubs off onto Flower B!",
      ],
      discussionQuestions: [
        "How was the cotton swab similar to a honey bee's fuzzy body?",
        "Why is it helpful for a bee to visit the same kind of flower several times in a row?",
      ],
      scienceConnection:
        "Flowering plants depend on pollinators like honey bees to move pollen between blossoms so fruits and seeds can form.",
    },
    worksheet: {
      title: "Pollinator Identification and Flower Labeling",
      whenToUse:
        "Complete immediately after the cotton-swab simulation to reinforce flower parts and pollinator names.",
      pdfPath: "/worksheets/first-grade/honey-bees-are-helpers-worksheet.pdf",
      layout: "anatomy-diagram",
      studentDirections:
        "Use the word bank to label the parts of the flower and draw a honey bee carrying pollen between blooms.",
      wordBank: ["Petal", "Pollen", "Stem", "Leaf", "Roots", "Honey Bee"],
      prompts: [
        "Label all 5 parts of the flowering plant.",
        "Circle two insects that help pollinate farm crops: Honey Bee, Butterfly, Rock, Beetle.",
      ],
    },
    assessment: {
      prompt: "Verify students can explain pollination and flower structure.",
      questions: [
        "In your own words, what does a honey bee carry from flower to flower?",
        "Why do apple orchards and pumpkin farms love having honey bees nearby?",
      ],
      exitTicketPdfPath:
        "/worksheets/first-grade/honey-bees-are-helpers-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "The Honeybee",
          author: "Kirsten Hall",
          url: "https://openlibrary.org/search?q=The+Honeybee+Kirsten+Hall",
        },
        {
          title: "The Reason for a Flower",
          author: "Ruth Heller",
          url: "https://openlibrary.org/search?q=The+Reason+for+a+Flower+Ruth+Heller",
        },
      ],
      videos: [
        {
          title: "Pollination Videos",
          url: "https://kidsgardening.org/",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "KidsGardening Pollinator Lesson Plans",
          url: "https://kidsgardening.org/",
          kind: "website",
          description: "Pollinator habitat guides and K–2 classroom activities.",
        },
      ],
    },
  },
  {
    slug: "investigating-apples",
    gradeSlug: "first-grade",
    gradeLabel: "First Grade",
    lessonNumber: 3,
    title: "Investigating Apples",
    estimatedTime: "40 minutes",
    subjectArea: "Life Science & Math Integration",
    shortDescription:
      "Students explore apple varieties, fruit structures, and seeds by comparing several apple varieties by color, size, texture, and seed count.",
    learningObjectives: [
      "Identify the outer and inner parts of an apple (skin, stem, flesh, core, seeds).",
      "Compare multiple apple varieties using observable properties (color, size, texture, seed count).",
      "Explain the role of the fruit in protecting and spreading seeds.",
    ],
    topics: ["Plants", "Food Systems"],
    illustration: "/images/grade-1.png",
    illustrationAlt:
      "Watercolor ripe red apple with sage leaves and a sprouting seedling",
    standards: [
      {
        code: "1.LS1.1",
        description:
          "Recognize the structure of plants (roots, stems, leaves, flowers, fruits) and describe the function of the parts.",
        connection:
          "Students examine sliced apples to observe how the fruit surrounds and protects seeds that can grow new apple trees.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "1.ETS1.1",
        description:
          "Solve scientific problems by asking testable questions, making observations, and using simple tools.",
        connection:
          "Students use hand lenses, rulers or snap cubes, and data charts to compare three different apple varieties.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "3 different apple varieties (e.g., Red Delicious, Granny Smith, Golden Delicious — 1 set per table)",
        "Teacher knife and cutting board (teacher cuts apples only!)",
        "Paper plates, napkins, hand lenses, and linking cubes or rulers for measuring",
        "1 copy per student of 'Apple Investigation Recording Sheet'",
      ],
      prepAhead: [
        "Wash all apples thoroughly before class.",
        "Pre-slice one sample of each variety horizontally ('star cut') and one vertically so students can see the core and seed star.",
      ],
    },
    instructions: {
      introPrompt:
        "Hold up a red, a green, and a yellow apple and ask: 'Even though these three apples look different on the outside, are they all the same kind of fruit? Let's investigate like apple orchard scientists!'",
      steps: [
        "Introduce the parts of an apple using a halved apple: stem, skin, flesh, core, and seeds.",
        "Explain that apple trees are grown in orchards by farmers, and bees pollinated the apple blossoms in spring so these fruits could grow.",
        "Demonstrate how to observe carefully: look at color, feel smooth or waxy skin, measure height with linking cubes, and count seeds carefully.",
        "Have small groups investigate the three apple varieties and record data on their sheets.",
        "Compare class seed counts on a chart and discuss why seeds matter to the apple tree's life cycle.",
      ],
      teachingActivities: [
        "Apple Star Discovery: Show students the 5-pointed star pattern hidden inside a horizontally sliced apple.",
        "Orchard Taste Poll (optional, allergy-checked): Graph favorite variety—sweet vs. tart.",
      ],
      guidingQuestions: [
        "Do bigger apples always have more seeds than smaller apples?",
        "How does the apple skin protect the fruit while it hangs on the tree?",
        "What could grow if one of these seeds landed in healthy soil with sun and water?",
      ],
    },
    handsOnActivity: {
      title: "Apple Variety Comparison Lab",
      summary:
        "Compare three apple varieties by observing color, measuring size, feeling texture, and counting seeds inside the core.",
      setupInstructions: [
        "Place one whole apple and pre-sliced halves of each of the 3 varieties on labeled paper plates at each table.",
      ],
      studentDirections: [
        "Observe each apple variety carefully using your eyes and hands.",
        "Measure each apple's height with linking cubes or a ruler.",
        "Count the seeds carefully inside each apple core using a hand lens.",
        "Record your findings on the Apple Investigation Recording Sheet.",
      ],
      discussionQuestions: [
        "Which apple had the most seeds at your table?",
        "How were all three apple varieties alike on the inside?",
      ],
      scienceConnection:
        "Fruits protect plant seeds and vary across varieties while sharing the same basic reproductive structures.",
    },
    worksheet: {
      title: "Apple Investigation Recording Sheet",
      whenToUse:
        "Use during the table investigation so students record real measurements and seed counts for all three varieties.",
      pdfPath: "/worksheets/first-grade/investigating-apples-worksheet.pdf",
      layout: "comparison-table",
      studentDirections:
        "Record the color, size (cubes tall), texture, and number of seeds for each apple variety!",
      columns: ["Apple Variety", "Color", "Size (Cubes)", "Number of Seeds"],
      rows: ["Red Apple", "Green Apple", "Yellow Apple"],
      prompts: [
        "Draw the inside of your apple showing the core and seeds.",
        "Which apple had the most seeds?",
      ],
    },
    assessment: {
      prompt: "Check understanding of fruit structure and comparative observation.",
      questions: [
        "What part of the apple holds and protects the seeds?",
        "Name two ways two different apple varieties can be different.",
      ],
      exitTicketPdfPath:
        "/worksheets/first-grade/investigating-apples-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "The Apple Orchard",
          author: "Gail Gibbons",
          url: "https://openlibrary.org/search?q=The+Apple+Orchard+Gail+Gibbons",
        },
        {
          title: "How Did That Get in My Lunchbox?",
          author: "Lucia Gaggiotti",
          url: "https://openlibrary.org/search?q=How+Did+That+Get+in+My+Lunchbox",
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
          title: "National Agriculture in the Classroom",
          url: "https://agclassroom.org/matrix/",
          kind: "website",
          description: "Orchard, apple science, and nutrition lessons in the Curriculum Matrix.",
        },
      ],
    },
  },
  {
    slug: "from-cotton-to-clothing",
    gradeSlug: "first-grade",
    gradeLabel: "First Grade",
    lessonNumber: 4,
    title: "From Cotton to Clothing",
    estimatedTime: "40 minutes",
    subjectArea: "Science & Natural Resources",
    shortDescription:
      "Students discover that agriculture grows more than food—by tracing how raw fluffy cotton becomes yarn, woven fabric, and everyday clothes.",
    learningObjectives: [
      "Identify cotton as a plant crop grown on farms (including farms right here in Tennessee).",
      "Compare observable properties of raw cotton fibers, spun yarn, and woven fabric.",
      "Sequence the steps that turn a cotton boll into clothing.",
    ],
    topics: ["Plants", "Food Systems"],
    illustration: "/images/topic-cotton.png",
    illustrationAlt:
      "Watercolor white cotton bolls on a stem beside natural yarn spool and woven fabric",
    standards: [
      {
        code: "1.PS1.1",
        description:
          "Use observations to describe and classify natural and human-made materials based on physical properties.",
        connection:
          "Students compare soft, loose raw cotton fibers with twisted yarn and sturdy woven fabric.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "1.LS1.1",
        description:
          "Recognize the structure of plants (roots, stems, leaves, flowers, fruits) and describe the function of the parts.",
        connection:
          "Students learn that a fluffy white cotton boll is the seed pod (fruit) of the cotton plant.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "Cotton balls or real raw cotton bolls (1–2 per pair)",
        "Pieces of thick cotton yarn or twine (1 per pair)",
        "Small swatches of woven cotton fabric (t-shirt knit and denim/muslin squares)",
        "Hand lenses for inspecting fibers and weaves",
        "1 copy per student of 'Cotton Production Sequencing Sheet'",
      ],
      prepAhead: [
        "Check student clothing tags or bring a 100% cotton t-shirt as a visual hook.",
        "Prepare table trays with raw cotton, yarn, fabric swatches, and hand lenses.",
      ],
    },
    instructions: {
      introPrompt:
        "Point to a cotton t-shirt or pair of jeans and ask: 'Did you know you might be wearing a farm crop right now? Where do soft cotton shirts begin?'",
      steps: [
        "Explain that agriculture provides both food AND fiber (materials used for clothing, towels, and paper).",
        "Show a picture of a green cotton plant blooming and then bursting open into fluffy white cotton bolls.",
        "Walk through the four main steps: 1. Grow & Harvest Cotton, 2. Ginning (separating seeds from fluffy fiber), 3. Spinning fiber into yarn/thread, 4. Weaving or knitting into cloth for clothes.",
        "Guide students through touching and observing raw cotton, yarn, and finished fabric with hand lenses.",
        "Have students complete the Cotton Production Sequencing Sheet.",
      ],
      teachingActivities: [
        "Twist & Spin Demo: Let students gently pull and twist a small pinch of cotton fiber between their fingers to see how twisting locks fibers together into yarn!",
        "Classroom Fiber Detective: Check coat or backpack tags (with help) to see which items say '100% Cotton'.",
      ],
      guidingQuestions: [
        "How does raw cotton feel different from woven t-shirt fabric?",
        "Why do you think spinning fibers tightly makes them stronger than loose fluff?",
        "What else in our classroom might be made from cotton?",
      ],
    },
    handsOnActivity: {
      title: "Cotton, Yarn & Fabric Texture Lab",
      summary:
        "Examine raw cotton, twisted yarn, and woven fabric under hand lenses to see how natural plant fibers become clothing.",
      setupInstructions: [
        "Place a sample card or tray with raw cotton, 6-inch cotton yarn, and a fabric square at each table.",
      ],
      studentDirections: [
        "Feel the raw cotton, the yarn, and the fabric swatch one at a time.",
        "Look through a hand lens at the edge of the fabric—can you see tiny crisscrossed threads?",
        "Try gently twisting a small wisp of cotton between two fingers to turn fluff into a mini strand of thread.",
      ],
      discussionQuestions: [
        "What stayed the same across all three samples, and what changed?",
        "Why do farmers need machines (like cotton gins) to remove tiny seeds from the cotton?",
      ],
      scienceConnection:
        "Natural plant fibers can be processed and transformed into stronger materials with new physical properties while still coming from living plants.",
    },
    worksheet: {
      title: "Cotton Production Sequencing Sheet",
      whenToUse:
        "Complete after the fiber lab so students sequence the journey from cotton field to clothing.",
      pdfPath: "/worksheets/first-grade/from-cotton-to-clothing-worksheet.pdf",
      layout: "sequencing-four-step",
      studentDirections:
        "Put the 4 steps from cotton plant to clothing in order (1–4) and draw what happens in each box!",
      prompts: [
        "Step 1: Cotton plants grow and burst into fluffy white bolls on the farm.",
        "Step 2: Machines harvest cotton and separate the seeds from the fiber.",
        "Step 3: Soft fibers are spun together into strong cotton yarn.",
        "Step 4: Yarn is woven into fabric to sew shirts, jeans, and socks!",
      ],
    },
    assessment: {
      prompt: "Check understanding of cotton as an agricultural crop and processing steps.",
      questions: [
        "Does cotton come from a plant or an animal?",
        "What happens after raw cotton is cleaned and before it becomes cloth?",
      ],
      exitTicketPdfPath:
        "/worksheets/first-grade/from-cotton-to-clothing-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "How Did That Get in My Lunchbox?",
          author: "Lucia Gaggiotti",
          url: "https://openlibrary.org/search?q=How+Did+That+Get+in+My+Lunchbox",
        },
        {
          title: "From Seed to Plant",
          author: "Gail Gibbons",
          url: "https://openlibrary.org/search?q=From+Seed+to+Plant+Gail+Gibbons",
        },
      ],
      videos: [
        {
          title: "Cotton Production Videos",
          url: "https://agclassroom.org/matrix/",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "Tennessee Farm Bureau Cotton Activity Sheets",
          url: "https://www.tnfarmbureau.org/",
          kind: "website",
          description: "Tennessee agriculture classroom materials including cotton activities.",
        },
      ],
    },
  },
  {
    slug: "how-soil-helps-farmers",
    gradeSlug: "first-grade",
    gradeLabel: "First Grade",
    lessonNumber: 5,
    title: "How Soil Helps Farmers",
    estimatedTime: "40 minutes",
    subjectArea: "Earth Science & Agriculture",
    shortDescription:
      "Students investigate sand, clay, and potting soil by texture and water absorption to learn why healthy soil is essential for growing crops.",
    learningObjectives: [
      "Compare three soil types (sand, clay, potting soil) by color, texture, and particle size.",
      "Observe how water drains differently through sandy soil, clay soil, and rich potting soil.",
      "Explain why farmers need healthy soil to anchor roots and hold water and nutrients for crops.",
    ],
    topics: ["Soil", "Plants"],
    illustration: "/images/topic-soil.png",
    illustrationAlt:
      "Watercolor cross-section of dark garden soil with roots, pebbles, earthworm, and trowel",
    standards: [
      {
        code: "1.LS2.1",
        description:
          "Conduct an experiment to show how plants depend on air, water, minerals from soil, and light to grow and thrive.",
        connection:
          "Students test how different soils hold water and minerals needed by farm crops.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "1.ESS1.1",
        description:
          "Observe and describe natural Earth materials including rocks, soil, and water by physical properties.",
        connection:
          "Students examine soil samples with hand lenses to identify grains, bits of leaves, and moisture.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "3 small tubs or bowls per group containing: Sand, Clay soil, and Rich Potting Soil",
        "3 clear cups with coffee filters or paper towel cones for water-drip testing",
        "Measuring spoons and small cups of water",
        "Hand lenses and plastic spoons",
        "1 copy per student of 'Soil Detective Observation Sheet'",
      ],
      prepAhead: [
        "Label 3 sample cups A (Sand), B (Clay), and C (Potting Soil) for each table.",
        "Cover desks with paper trays or butcher paper for easy cleanup.",
      ],
    },
    instructions: {
      introPrompt:
        "Hold up a spoonful of soil and ask: 'Is dirt just brown dust, or is soil full of tiny treasures that help plants grow? Let's become Soil Detectives!'",
      steps: [
        "Explain the difference between 'dirt' on your shoes and living 'soil' in a garden or farm field—soil holds water, air spaces, minerals, and tiny bits of old leaves.",
        "Demonstrate how to use a hand lens and gently rub a pinch of each sample between fingers: Sand feels gritty, Clay feels smooth/sticky when damp, Potting soil feels crumbly and dark.",
        "Lead the water-absorption test: pour 2 spoonfuls of water over each sample in a coffee-filter funnel and watch which lets water race straight through vs. hold moisture.",
        "Discuss why farmers love rich, crumbly soil that holds just enough water without flooding roots.",
        "Complete the Soil Detective Observation Sheet.",
      ],
      teachingActivities: [
        "Texture Words Chart: Sort descriptive adjectives (gritty, silky, crumbly, wet, pale, dark) under Sand, Clay, or Potting Soil.",
        "Root Anchor Demo: Gently tug a leafy weed or seedling in loose sand vs. firm soil to show how soil holds plants upright.",
      ],
      guidingQuestions: [
        "Which soil drained water the fastest? Would a thirsty corn plant like that?",
        "Why might sticky clay make it harder for tiny roots to spread out?",
        "What helps make soil dark and healthy for farmers' crops?",
      ],
    },
    handsOnActivity: {
      title: "Soil Detective Texture & Water Test",
      summary:
        "Compare sand, clay, and potting soil by examining color, texture, and how quickly water passes through each.",
      setupInstructions: [
        "Place 3 labeled sample cups, 3 filter-topped clear catch cups, spoons, water cup, and hand lenses on each table.",
      ],
      studentDirections: [
        "Look closely at Sand, Clay, and Potting Soil with your hand lens.",
        "Pinch a tiny bit of each dry sample to test if it feels gritty, powdery/smooth, or soft and crumbly.",
        "Pour 2 spoonfuls of water into each filter cup and watch how fast the water drips into the cup below.",
      ],
      discussionQuestions: [
        "Which soil held onto the right amount of moisture like a sponge?",
        "If you were a farmer planting tomatoes, which soil would you choose and why?",
      ],
      scienceConnection:
        "Earth's soils vary in particle size and composition, directly affecting water retention and plant growth.",
    },
    worksheet: {
      title: "Soil Detective Observation Sheet",
      whenToUse:
        "Complete step-by-step during the texture and water-absorption investigation.",
      pdfPath: "/worksheets/first-grade/how-soil-helps-farmers-worksheet.pdf",
      layout: "soil-lab-table",
      studentDirections:
        "Record the color, feel/texture, and water test results for Sand, Clay, and Potting Soil!",
      columns: ["Soil Type", "Color", "How It Feels", "Water Test"],
      rows: ["Sand", "Clay", "Potting Soil"],
      prompts: [
        "Circle the soil you think is best for growing farm crops.",
        "Draw a plant with roots drinking water from healthy soil.",
      ],
    },
    assessment: {
      prompt: "Check understanding of soil properties and why farmers depend on healthy soil.",
      questions: [
        "Which soil feels gritty and lets water run right through?",
        "Name two things soil gives to farm crops.",
      ],
      exitTicketPdfPath:
        "/worksheets/first-grade/how-soil-helps-farmers-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "From Seed to Plant",
          author: "Gail Gibbons",
          url: "https://openlibrary.org/search?q=From+Seed+to+Plant+Gail+Gibbons",
        },
        {
          title: "A Log's Life",
          author: "Wendy Pfeffer",
          url: "https://openlibrary.org/search?q=A+Logs+Life+Wendy+Pfeffer",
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
          title: "USDA Soil Health Classroom Resources",
          url: "https://www.nrcs.usda.gov/conservation-basics/natural-resource-concerns/soil",
          kind: "website",
          description: "Official USDA NRCS soil education guides and student activities.",
        },
      ],
    },
  },
  {
    slug: "the-journey-of-an-egg",
    gradeSlug: "first-grade",
    gradeLabel: "First Grade",
    lessonNumber: 6,
    title: "The Journey of an Egg",
    estimatedTime: "40 minutes",
    subjectArea: "Life Science & Animal Agriculture",
    shortDescription:
      "Students explore chickens, eggs, and animal life cycles by safely examining a hard-boiled egg and identifying its protective parts.",
    learningObjectives: [
      "Identify the four main parts of an egg: shell, membrane, egg white (albumen), and yolk.",
      "Sequence the chicken life cycle from egg to hatchling/chick to adult hen or rooster.",
      "Explain how poultry farmers care for hens and collect fresh eggs safely.",
    ],
    topics: ["Animals", "Food Systems"],
    illustration: "/images/topic-farm-animals.png",
    illustrationAlt:
      "Watercolor farm animals including a red hen, sheep, and dairy cow near a wooden fence",
    standards: [
      {
        code: "1.LS1.2",
        description:
          "Compare and contrast the life cycles of different animals (such as chickens, frogs, or butterflies).",
        connection:
          "Students trace how a chicken develops from an egg into a fluffy chick and grows into an adult laying hen.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
      {
        code: "1.LS2.2",
        description:
          "Explain how structures of animals help them survive and grow at each stage of life.",
        connection:
          "Students discover how the hard eggshell and yolk protect and nourish a growing chick or provide nutritious food.",
        url: OFFICIAL_TN_STANDARDS_URL,
      },
    ],
    materials: {
      items: [
        "Hard-boiled eggs (1 per 2 students, cooled)",
        "Paper plates, napkins, plastic knives (or teacher pre-halved hard-boiled eggs)",
        "Hand lenses for observing the eggshell pores and thin membrane",
        "1 copy per student of 'Chicken Life Cycle and Egg Anatomy'",
      ],
      prepAhead: [
        "Boil and cool eggs ahead of time; check for any egg allergies (students can observe without tasting, or view teacher-handled models).",
        "Keep wet wipes and soap ready for clean hands after handling shells.",
      ],
    },
    instructions: {
      introPrompt:
        "Hold up an egg and ask: 'Why is an eggshell shaped like a smooth dome, and what is hidden inside to keep a baby chick safe—or make scrambled eggs for breakfast?'",
      steps: [
        "Explain how hens on poultry farms lay eggs—some eggs are fertilized and kept warm to hatch chicks, while grocery-store eggs are unfertilized farm-fresh food.",
        "Walk through the chicken life cycle: Egg -> Hatching Chick -> Growing Pullet/Cockerel -> Adult Hen.",
        "Model gently tapping and peeling a hard-boiled egg so students spot the hard shell, the papery white membrane just inside the shell, the white albumen, and the round yellow yolk.",
        "Cut the peeled egg in half with a plastic knife so pairs can examine the cross-section.",
        "Guide students in labeling the Chicken Life Cycle and Egg Anatomy worksheet.",
      ],
      teachingActivities: [
        "Shell Strength Squeeze Test (Teacher Demo): Gently squeeze an egg lengthwise in your palm to show how strong the arch shape is!",
        "Egg Color Mystery: Show brown, white, and speckled eggs and explain that shell color depends on the breed of hen, while nutrition inside is the same.",
      ],
      guidingQuestions: [
        "What is the job of the hard outer eggshell?",
        "Did you spot the thin white skin (membrane) tucked right inside the shell?",
        "How do farmers keep laying hens healthy, safe, and comfortable?",
      ],
    },
    handsOnActivity: {
      title: "Hard-Boiled Egg Anatomy Exploration",
      summary:
        "Examine a peeled and halved hard-boiled egg to identify the shell, membrane, egg white, and yolk.",
      setupInstructions: [
        "Distribute 1 cooled hard-boiled egg on a paper plate with napkins and a hand lens to each pair.",
      ],
      studentDirections: [
        "Inspect the outside shell with your hand lens—do you notice tiny specks or texture?",
        "Gently tap and peel the shell onto your napkin, watching for the thin papery membrane.",
        "Have your teacher or partner halve the egg with a plastic knife so you can see the white and round yellow yolk.",
      ],
      discussionQuestions: [
        "Which part of the egg protects the inside, and which part provides food for growth?",
        "How does a mother hen care for eggs before they hatch?",
      ],
      scienceConnection:
        "Animal structures like shells and membranes protect developing offspring and mark the first stage of the bird life cycle.",
    },
    worksheet: {
      title: "Chicken Life Cycle and Egg Anatomy",
      whenToUse:
        "Complete after examining the hard-boiled egg so students label egg anatomy and sequence the chicken life cycle.",
      pdfPath: "/worksheets/first-grade/the-journey-of-an-egg-worksheet.pdf",
      layout: "anatomy-diagram",
      studentDirections:
        "Label the four parts of the egg using the word bank, then number the chicken life cycle stages 1 to 4!",
      wordBank: ["Shell", "Membrane", "Egg White", "Yolk", "Chick", "Hen"],
      prompts: [
        "Draw and label Shell, Membrane, Egg White, and Yolk.",
        "Put the chicken life cycle in order: Egg -> Hatching -> Chick -> Adult Hen.",
      ],
    },
    assessment: {
      prompt: "Check understanding of egg parts and the chicken life cycle.",
      questions: [
        "Name three parts of an egg you observed today.",
        "What stage comes right after a chick hatches from an egg?",
      ],
      exitTicketPdfPath:
        "/worksheets/first-grade/the-journey-of-an-egg-exit-ticket.pdf",
    },
    additionalResources: {
      books: [
        {
          title: "The Little Red Hen",
          author: "Paul Galdone",
          url: "https://openlibrary.org/search?q=The+Little+Red+Hen+Paul+Galdone",
        },
        {
          title: "Before We Eat: From Farm to Table",
          author: "Pat Brisson",
          url: "https://openlibrary.org/search?q=Before+We+Eat+From+Farm+to+Table+Pat+Brisson",
        },
      ],
      videos: [
        {
          title: "Discover Dairy K–2 Videos and Lessons",
          url: "https://www.discoverdairy.com/",
          kind: "video",
        },
      ],
      websites: [
        {
          title: "My American Farm",
          url: "https://www.myamericanfarm.org/",
          kind: "website",
          description: "Animal life cycle and poultry farm interactive games.",
        },
      ],
    },
  },
];
