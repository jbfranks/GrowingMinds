import type { GradeInfo } from "./types";

export const GRADES: GradeInfo[] = [
  {
    slug: "kindergarten",
    name: "Kindergarten",
    shortName: "Kindergarten",
    theme: "Discovering Agriculture",
    shortDescription:
      "Introduce students to agriculture by exploring farms, plants, animals, food, and the world around them.",
    learningFocus:
      "Farm animals, food origins, plants, basic needs, weather, and the five senses.",
    illustration: "/images/grade-k.png",
    illustrationAlt:
      "Watercolor illustration of a gentle brown-and-white dairy calf resting in clover and daisies",
    accentTone: "sage",
    moreActivities: [
      {
        activity: "Build a Mini Farm",
        matchingPrintable: "Farm Layout Coloring Sheet",
        relatedLessonSlug: "farm-animal-families",
      },
      {
        activity: "Seed Detective",
        matchingPrintable: "Seed Observation Sheet",
        relatedLessonSlug: "what-do-plants-need-to-grow",
      },
      {
        activity: "Farm Animal Sorting",
        matchingPrintable: "Animal Sorting Cards",
        relatedLessonSlug: "farm-animal-families",
      },
      {
        activity: "Fruit and Vegetable Hunt",
        matchingPrintable: "Food Identification Sheet",
        relatedLessonSlug: "where-does-our-food-come-from",
      },
      {
        activity: "Farm-to-Table Sequence",
        matchingPrintable: "Picture Sequencing Cards",
        relatedLessonSlug: "from-cow-to-carton",
      },
      {
        activity: "Parts of a Plant",
        matchingPrintable: "Plant Labeling Sheet",
        relatedLessonSlug: "what-do-plants-need-to-grow",
      },
      {
        activity: "Weather on the Farm",
        matchingPrintable: "Daily Weather Chart",
        relatedLessonSlug: "what-do-plants-need-to-grow",
      },
      {
        activity: "Count the Crops",
        matchingPrintable: "Farm Counting Worksheet",
        relatedLessonSlug: "where-does-our-food-come-from",
      },
    ],
    books: [
      {
        title: "The Big Red Barn",
        author: "Margaret Wise Brown",
        url: "https://openlibrary.org/search?q=The+Big+Red+Barn+Margaret+Wise+Brown",
      },
      {
        title: "The Little Red Hen",
        author: "Paul Galdone",
        url: "https://openlibrary.org/search?q=The+Little+Red+Hen+Paul+Galdone",
      },
      {
        title: "Click, Clack, Moo: Cows That Type",
        author: "Doreen Cronin",
        url: "https://openlibrary.org/search?q=Click+Clack+Moo+Cows+That+Type+Doreen+Cronin",
      },
      {
        title: "The Milk Makers",
        author: "Gail Gibbons",
        url: "https://openlibrary.org/search?q=The+Milk+Makers+Gail+Gibbons",
      },
      {
        title: "Who Grew My Soup?",
        author: "Tom Darbyshire",
        url: "https://openlibrary.org/search?q=Who+Grew+My+Soup+Tom+Darbyshire",
      },
      {
        title: "Before We Eat: From Farm to Table",
        author: "Pat Brisson",
        url: "https://openlibrary.org/search?q=Before+We+Eat+From+Farm+to+Table+Pat+Brisson",
      },
    ],
    videos: [
      {
        title: "My American Farm Educational Games",
        url: "https://www.myamericanfarm.org/",
        kind: "video",
      },
      {
        title: "Dairy Farm Videos",
        url: "https://www.discoverdairy.com/",
        kind: "video",
      },
      {
        title: "Farm-to-Table Educational Videos",
        url: "https://agclassroom.org/matrix/",
        kind: "video",
      },
      {
        title: "Plant Life Cycle Videos",
        url: "https://kidsgardening.org/",
        kind: "video",
      },
    ],
    printables: [
      {
        title: "Tennessee Farm Bureau Pumpkin Activity Sheets",
        url: "https://www.tnfarmbureau.org/",
        kind: "printable",
      },
      {
        title: "Tennessee Farm Bureau Dairy Activity Sheets",
        url: "https://www.tnfarmbureau.org/",
        kind: "printable",
      },
      {
        title: "My American Farm Classroom Resources",
        url: "https://www.myamericanfarm.org/",
        kind: "printable",
      },
    ],
  },
  {
    slug: "first-grade",
    name: "First Grade",
    shortName: "1st Grade",
    theme: "Exploring How Agriculture Works",
    shortDescription:
      "Discover how plants grow, how animals help provide food and products, and how agriculture connects to everyday life.",
    learningFocus:
      "Plant growth, pollination, animal life cycles, soil, food production, and agricultural products.",
    illustration: "/images/grade-1.png",
    illustrationAlt:
      "Watercolor illustration of a crisp red orchard apple with green leaves and a young sprout",
    accentTone: "gold",
    moreActivities: [
      {
        activity: "Seed Germination Bags",
        matchingPrintable: "Seed Growth Journal",
        relatedLessonSlug: "the-life-cycle-of-a-plant",
      },
      {
        activity: "Cotton to Fabric",
        matchingPrintable: "Production Sequencing",
        relatedLessonSlug: "from-cotton-to-clothing",
      },
      {
        activity: "Pollination Simulation",
        matchingPrintable: "Flower Labeling",
        relatedLessonSlug: "honey-bees-are-helpers",
      },
      {
        activity: "Soil Detective",
        matchingPrintable: "Soil Comparison Chart",
        relatedLessonSlug: "how-soil-helps-farmers",
      },
      {
        activity: "Chicken Life Cycle",
        matchingPrintable: "Life Cycle Diagram",
        relatedLessonSlug: "the-journey-of-an-egg",
      },
      {
        activity: "Apple Investigation",
        matchingPrintable: "Apple Observation Sheet",
        relatedLessonSlug: "investigating-apples",
      },
      {
        activity: "Dairy Farm Sequence",
        matchingPrintable: "Milk Production Cards",
        relatedLessonSlug: "the-journey-of-an-egg",
      },
      {
        activity: "Farm Weather Watch",
        matchingPrintable: "Weather Recording Chart",
        relatedLessonSlug: "the-life-cycle-of-a-plant",
      },
    ],
    books: [
      {
        title: "From Seed to Plant",
        author: "Gail Gibbons",
        url: "https://openlibrary.org/search?q=From+Seed+to+Plant+Gail+Gibbons",
      },
      {
        title: "The Tiny Seed",
        author: "Eric Carle",
        url: "https://openlibrary.org/search?q=The+Tiny+Seed+Eric+Carle",
      },
      {
        title: "The Reason for a Flower",
        author: "Ruth Heller",
        url: "https://openlibrary.org/search?q=The+Reason+for+a+Flower+Ruth+Heller",
      },
      {
        title: "A Seed Is Sleepy",
        author: "Dianna Hutts Aston",
        url: "https://openlibrary.org/search?q=A+Seed+Is+Sleepy+Dianna+Hutts+Aston",
      },
      {
        title: "The Vegetables We Eat",
        author: "Gail Gibbons",
        url: "https://openlibrary.org/search?q=The+Vegetables+We+Eat+Gail+Gibbons",
      },
      {
        title: "How Did That Get in My Lunchbox?",
        author: "Lucia Gaggiotti",
        url: "https://openlibrary.org/search?q=How+Did+That+Get+in+My+Lunchbox",
      },
      {
        title: "The Honeybee",
        author: "Kirsten Hall",
        url: "https://openlibrary.org/search?q=The+Honeybee+Kirsten+Hall",
      },
    ],
    videos: [
      {
        title: "Plant Life Cycle Videos",
        url: "https://kidsgardening.org/",
        kind: "video",
      },
      {
        title: "Pollination Videos",
        url: "https://kidsgardening.org/",
        kind: "video",
      },
      {
        title: "Discover Dairy K–2 Videos and Lessons",
        url: "https://www.discoverdairy.com/",
        kind: "video",
      },
      {
        title: "Cotton Production Videos",
        url: "https://agclassroom.org/matrix/",
        kind: "video",
      },
    ],
    printables: [
      {
        title: "Cotton Activity Sheets",
        url: "https://www.tnfarmbureau.org/",
        kind: "printable",
      },
      {
        title: "Dairy Activity Sheets",
        url: "https://www.discoverdairy.com/",
        kind: "printable",
      },
      {
        title: "Pumpkin Activity Sheets",
        url: "https://www.tnfarmbureau.org/",
        kind: "printable",
      },
      {
        title: "USDA Soil Health Worksheets and Activities",
        url: "https://www.nrcs.usda.gov/conservation-basics/natural-resource-concerns/soil",
        kind: "printable",
      },
    ],
  },
  {
    slug: "second-grade",
    name: "Second Grade",
    shortName: "2nd Grade",
    theme: "Agriculture All Around Us",
    shortDescription:
      "Explore the ways agriculture provides food and materials while learning how plants, animals, soil, and natural resources work together.",
    learningFocus:
      "Plant parts, food production, animal needs, soil conservation, natural resources, and farm ecosystems.",
    illustration: "/images/grade-2.png",
    illustrationAlt:
      "Watercolor illustration of a cheerful farm piglet standing among garden greens and wildflowers",
    accentTone: "dusty-blue",
    moreActivities: [
      {
        activity: "Soil Erosion Experiment",
        matchingPrintable: "Erosion Observation Chart",
        relatedLessonSlug: "the-science-of-soil-erosion",
      },
      {
        activity: "Corn Product Investigation",
        matchingPrintable: "Corn Product Scavenger Hunt",
        relatedLessonSlug: "the-journey-of-corn",
      },
      {
        activity: "Farm Animal Habitat Design",
        matchingPrintable: "Habitat Planning Sheet",
        relatedLessonSlug: "caring-for-farm-animals",
      },
      {
        activity: "Build a Mini Greenhouse",
        matchingPrintable: "Plant Growth Journal",
        relatedLessonSlug: "who-grew-my-soup",
      },
      {
        activity: "Farmers Market Challenge",
        matchingPrintable: "Shopping and Counting Sheet",
        relatedLessonSlug: "from-farm-to-grocery-store",
      },
      {
        activity: "Food Journey Relay",
        matchingPrintable: "Food Sequencing Cards",
        relatedLessonSlug: "from-farm-to-grocery-store",
      },
      {
        activity: "Water Filtration Experiment",
        matchingPrintable: "Water Clarity Observation Sheet",
        relatedLessonSlug: "the-science-of-soil-erosion",
      },
      {
        activity: "Plant Parts Investigation",
        matchingPrintable: "Plant Labeling Worksheet",
        relatedLessonSlug: "who-grew-my-soup",
      },
      {
        activity: "Compost Investigation",
        matchingPrintable: "Decomposition Journal",
        relatedLessonSlug: "the-science-of-soil-erosion",
      },
      {
        activity: "Farm Animal Nutrition",
        matchingPrintable: "Animal Needs Comparison Sheet",
        relatedLessonSlug: "caring-for-farm-animals",
      },
    ],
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
      {
        title: "The Apple Orchard",
        author: "Gail Gibbons",
        url: "https://openlibrary.org/search?q=The+Apple+Orchard+Gail+Gibbons",
      },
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
      {
        title: "The Vegetables We Eat",
        author: "Gail Gibbons",
        url: "https://openlibrary.org/search?q=The+Vegetables+We+Eat+Gail+Gibbons",
      },
      {
        title: "The Boy Who Harnessed the Wind (picture book edition)",
        author: "William Kamkwamba and Bryan Mealer",
        url: "https://openlibrary.org/search?q=The+Boy+Who+Harnessed+the+Wind+William+Kamkwamba",
      },
    ],
    videos: [
      {
        title: "My American Farm Games and Videos",
        url: "https://www.myamericanfarm.org/",
        kind: "video",
      },
      {
        title: "USDA Soil Health Resources",
        url: "https://www.nrcs.usda.gov/conservation-basics/natural-resource-concerns/soil",
        kind: "video",
      },
      {
        title: "Discover Dairy Videos",
        url: "https://www.discoverdairy.com/",
        kind: "video",
      },
      {
        title: "How Corn Is Grown",
        url: "https://agclassroom.org/matrix/",
        kind: "video",
      },
      {
        title: "Soil Erosion Demonstrations",
        url: "https://www.nrcs.usda.gov/conservation-basics/natural-resource-concerns/soil",
        kind: "video",
      },
    ],
    printables: [
      {
        title: "Pumpkin Activity Sheets",
        url: "https://www.tnfarmbureau.org/",
        kind: "printable",
      },
      {
        title: "Pig Activity Sheets",
        url: "https://www.tnfarmbureau.org/",
        kind: "printable",
      },
      {
        title: "USDA Soil Health Resources",
        url: "https://www.nrcs.usda.gov/conservation-basics/natural-resource-concerns/soil",
        kind: "printable",
      },
      {
        title: "My American Farm Agricultural Activities",
        url: "https://www.myamericanfarm.org/",
        kind: "printable",
      },
    ],
  },
  {
    slug: "third-grade",
    name: "Third Grade",
    shortName: "3rd Grade",
    theme: "The Science Behind Agriculture",
    shortDescription:
      "Investigate the science behind agriculture through ecosystems, soil, pollination, engineering, and technology.",
    learningFocus:
      "Ecosystems, pollination, soil properties, animal adaptations, agricultural technology, engineering, and environmental science.",
    illustration: "/images/grade-3.png",
    illustrationAlt:
      "Watercolor illustration of a golden honeybee pollinating meadow wildflowers",
    accentTone: "gold",
    moreActivities: [
      {
        activity: "Soil Permeability Test",
        matchingPrintable: "Soil Comparison Chart",
        relatedLessonSlug: "the-secret-life-of-soil",
      },
      {
        activity: "Pollinator Garden Design",
        matchingPrintable: "Garden Planning Sheet",
        relatedLessonSlug: "bee-healthy-farm",
      },
      {
        activity: "Farm Food Web",
        matchingPrintable: "Food Web Cards and Diagram",
        relatedLessonSlug: "the-farm-food-web",
      },
      {
        activity: "Build an Irrigation System",
        matchingPrintable: "Engineering Design Sheet",
        relatedLessonSlug: "build-an-irrigation-system",
      },
      {
        activity: "Cotton to Fabric",
        matchingPrintable: "Production Sequence Worksheet",
        relatedLessonSlug: "from-cotton-to-t-shirt",
      },
      {
        activity: "Compost Investigation",
        matchingPrintable: "Decomposition Journal",
        relatedLessonSlug: "what-happens-when-we-compost",
      },
      {
        activity: "Farm Machinery Challenge",
        matchingPrintable: "Machine Design Sheet",
        relatedLessonSlug: "agricultural-engineering-design-a-farm-machine",
      },
      {
        activity: "Weather and Crop Growth",
        matchingPrintable: "Weather Tracking Chart",
        relatedLessonSlug: "build-an-irrigation-system",
      },
      {
        activity: "Create a Mini Greenhouse",
        matchingPrintable: "Plant Growth Data Sheet",
        relatedLessonSlug: "the-secret-life-of-soil",
      },
      {
        activity: "Farm Packaging Challenge",
        matchingPrintable: "Product Design Worksheet",
        relatedLessonSlug: "from-cotton-to-t-shirt",
      },
    ],
    books: [
      {
        title: "The Honeybee",
        author: "Kirsten Hall",
        url: "https://openlibrary.org/search?q=The+Honeybee+Kirsten+Hall",
      },
      {
        title: "A Drop of Water",
        author: "Walter Wick",
        url: "https://openlibrary.org/search?q=A+Drop+of+Water+Walter+Wick",
      },
      {
        title: "The Vegetables We Eat",
        author: "Gail Gibbons",
        url: "https://openlibrary.org/search?q=The+Vegetables+We+Eat+Gail+Gibbons",
      },
      {
        title: "The Story of Seeds",
        author: "Nancy F. Castaldo",
        url: "https://openlibrary.org/search?q=The+Story+of+Seeds+Nancy+Castaldo",
      },
      {
        title: "The Milk Makers",
        author: "Gail Gibbons",
        url: "https://openlibrary.org/search?q=The+Milk+Makers+Gail+Gibbons",
      },
      {
        title: "A Log's Life",
        author: "Wendy Pfeffer",
        url: "https://openlibrary.org/search?q=A+Logs+Life+Wendy+Pfeffer",
      },
      {
        title: "The Bee Book",
        author: "Charlotte Milner",
        url: "https://openlibrary.org/search?q=The+Bee+Book+Charlotte+Milner",
      },
      {
        title: "The Boy Who Harnessed the Wind",
        author: "William Kamkwamba and Bryan Mealer",
        url: "https://openlibrary.org/search?q=The+Boy+Who+Harnessed+the+Wind+William+Kamkwamba",
      },
    ],
    videos: [
      {
        title: "How Pollination Works",
        url: "https://kidsgardening.org/",
        kind: "video",
      },
      {
        title: "My American Farm STEM Games",
        url: "https://www.myamericanfarm.org/",
        kind: "video",
      },
      {
        title: "USDA Soil Health Resources",
        url: "https://www.nrcs.usda.gov/conservation-basics/natural-resource-concerns/soil",
        kind: "video",
      },
      {
        title: "Precision Agriculture Videos",
        url: "https://agclassroom.org/matrix/",
        kind: "video",
      },
      {
        title: "Agricultural Irrigation Videos",
        url: "https://agclassroom.org/matrix/",
        kind: "video",
      },
    ],
    printables: [
      {
        title: "USDA Soil Health Resources",
        url: "https://www.nrcs.usda.gov/conservation-basics/natural-resource-concerns/soil",
        kind: "printable",
      },
      {
        title: "KidsGardening Pollinator Lesson Kit",
        url: "https://kidsgardening.org/",
        kind: "printable",
      },
      {
        title: "Tennessee Farm Bureau Cotton Activity Sheets",
        url: "https://www.tnfarmbureau.org/",
        kind: "printable",
      },
      {
        title: "My American Farm Agriculture and STEM Resources",
        url: "https://www.myamericanfarm.org/",
        kind: "printable",
      },
    ],
  },
  {
    slug: "fourth-grade",
    name: "Fourth Grade",
    shortName: "4th Grade",
    theme: "Agriculture, Innovation, and Conservation",
    shortDescription:
      "Discover how farmers use science, engineering, and conservation to protect resources and produce food.",
    learningFocus:
      "Natural resource management, ecosystems, agricultural engineering, renewable energy, soil conservation, and food systems.",
    illustration: "/images/grade-4.png",
    illustrationAlt:
      "Watercolor illustration of a vintage sage-green farm tractor beside sunflowers and sprouting crops",
    accentTone: "sage",
    moreActivities: [
      {
        activity: "Soil Erosion Challenge",
        matchingPrintable: "Soil Conservation Data Sheet",
        relatedLessonSlug: "protecting-our-soil",
      },
      {
        activity: "Water Filtration Challenge",
        matchingPrintable: "Water Filtration Recording Sheet",
        relatedLessonSlug: "water-conservation-in-agriculture",
      },
      {
        activity: "Renewable Energy Farm",
        matchingPrintable: "Energy Comparison Worksheet",
        relatedLessonSlug: "renewable-energy-on-the-farm",
      },
      {
        activity: "Design a Smart Farm",
        matchingPrintable: "Farm Engineering Blueprint",
        relatedLessonSlug: "agricultural-technology-farming-in-the-future",
      },
      {
        activity: "Pollinator Garden Design",
        matchingPrintable: "Garden Planning Worksheet",
        relatedLessonSlug: "designing-a-sustainable-farm",
      },
      {
        activity: "Food Miles Investigation",
        matchingPrintable: "Food Transportation Map",
        relatedLessonSlug: "designing-a-sustainable-farm",
      },
      {
        activity: "Make Recycled Paper",
        matchingPrintable: "Paper-Making Observation Sheet",
        relatedLessonSlug: "from-tree-to-paper",
      },
      {
        activity: "Farm Sustainability Challenge",
        matchingPrintable: "Farm Sustainability Checklist",
        relatedLessonSlug: "designing-a-sustainable-farm",
      },
      {
        activity: "Crop Protection Investigation",
        matchingPrintable: "Pest Management Research Sheet",
        relatedLessonSlug: "agricultural-technology-farming-in-the-future",
      },
      {
        activity: "Compost vs. Soil",
        matchingPrintable: "Soil Comparison Data Sheet",
        relatedLessonSlug: "protecting-our-soil",
      },
    ],
    books: [
      {
        title: "The Boy Who Harnessed the Wind",
        author: "William Kamkwamba and Bryan Mealer",
        url: "https://openlibrary.org/search?q=The+Boy+Who+Harnessed+the+Wind+William+Kamkwamba",
      },
      {
        title: "One Well: The Story of Water on Earth",
        author: "Rochelle Strauss",
        url: "https://openlibrary.org/search?q=One+Well+The+Story+of+Water+on+Earth+Rochelle+Strauss",
      },
      {
        title: "The Great Kapok Tree",
        author: "Lynne Cherry",
        url: "https://openlibrary.org/search?q=The+Great+Kapok+Tree+Lynne+Cherry",
      },
      {
        title: "The Tree Farmer",
        author: "Chuck Leavell and Nicholas Cravotta",
        url: "https://openlibrary.org/search?q=The+Tree+Farmer+Chuck+Leavell",
      },
      {
        title: "The Story of Seeds",
        author: "Nancy F. Castaldo",
        url: "https://openlibrary.org/search?q=The+Story+of+Seeds+Nancy+Castaldo",
      },
      {
        title: "The Omnivore's Dilemma: Young Readers Edition",
        author: "Michael Pollan",
        url: "https://openlibrary.org/search?q=The+Omnivores+Dilemma+Young+Readers+Edition+Michael+Pollan",
      },
      {
        title: "A Log's Life",
        author: "Wendy Pfeffer",
        url: "https://openlibrary.org/search?q=A+Logs+Life+Wendy+Pfeffer",
      },
    ],
    videos: [
      {
        title: "Precision Agriculture and Technology",
        url: "https://agclassroom.org/matrix/",
        kind: "video",
      },
      {
        title: "Soil Conservation Videos",
        url: "https://www.nrcs.usda.gov/conservation-basics/natural-resource-concerns/soil",
        kind: "video",
      },
      {
        title: "Renewable Energy on Farms",
        url: "https://www.myamericanfarm.org/",
        kind: "video",
      },
      {
        title: "How Paper Is Made",
        url: "https://agclassroom.org/matrix/",
        kind: "video",
      },
      {
        title: "My American Farm Educational Games",
        url: "https://www.myamericanfarm.org/",
        kind: "video",
      },
    ],
    printables: [
      {
        title: "Tennessee Fourth Grade Agriculture Curriculum and Worksheets",
        url: "https://www.tnfarmbureau.org/",
        kind: "printable",
      },
      {
        title: "USDA Soil Health Resources",
        url: "https://www.nrcs.usda.gov/conservation-basics/natural-resource-concerns/soil",
        kind: "printable",
      },
      {
        title: "My American Farm Agricultural Activity Sheets",
        url: "https://www.myamericanfarm.org/",
        kind: "printable",
      },
      {
        title: "KidsGardening Garden and Conservation Resources",
        url: "https://kidsgardening.org/",
        kind: "printable",
      },
    ],
  },
];

export function getGradeBySlug(slug: string): GradeInfo | undefined {
  return GRADES.find((g) => g.slug === slug);
}
