import type { TeacherOrganization } from "./types";

export const SITE_INFO = {
  title: "Growing Minds",
  tagline: "Growing Knowledge Through Agriculture",
  slogan: "Big Ideas Start with Little Seeds!",
  closingLine: "Growing curious minds, one lesson at a time. 🌱",
  welcomeBannerIntro:
    "Welcome! Growing Minds is a resource designed to help elementary educators bring agriculture into their classrooms through engaging science lessons, hands-on activities, and real-world learning experiences. Explore grade-level resources, discover new activities, and find creative ways to connect what students learn in the classroom to the world around them.",
  welcomeCallout: "Let's grow a little knowledge! 🌱",
  homeAboutSummary:
    "Agriculture is more than just farms—it touches the food we eat, the clothes we wear, and the science students explore every day. Growing Minds was created as a classroom resource library to help elementary teachers spark curiosity and connect students to the world around them.",
  finalWebsiteMessage:
    "Thank you for visiting Growing Minds! I hope these resources help make agriculture an exciting and meaningful part of your classroom. Whether you are planting a seed, exploring a farm ecosystem, or discovering where everyday products come from, there is always something new to learn about agriculture.",
};

export const ABOUT_CONTENT = {
  heading: "About Growing Minds",
  subheading: "The story behind the seeds of this project.",
  storyParagraphs: [
    "I created Growing Minds as my senior capstone project at Columbia Central Collegiate Academy, but the idea behind it is much more personal than just a school assignment.",
    "Throughout my four years in agriculture and FFA, I have been blessed with opportunities that have shaped who I am today. I have made lifelong friendships, learned lessons that reach far beyond the classroom, and discovered a passion for agriculture and education that I never expected to find. Looking back, I realize just how much those experiences have changed the way I see the world.",
    "I did not grow up on a farm or in a family that was deeply involved in agriculture. In fact, growing up in a community that continues to become more developed, I knew very little about where my food came from, how it was produced, or the people and hard work behind the things I use every day. It was not until I became involved in agricultural education and FFA that I began to understand just how much agriculture touches our everyday lives. That realization is something I wish I had experienced much earlier.",
    "It is one of the biggest reasons I wanted to create Growing Minds. I believe every student deserves the opportunity to understand and appreciate agriculture, no matter where they grow up or how much they already know about it. As communities become more developed and students have fewer opportunities to experience agriculture firsthand, bringing those connections into the classroom becomes even more important.",
    "My goal is to help elementary teachers make agriculture a meaningful part of their students' learning through engaging science lessons, hands-on activities, STEM challenges, and real-world connections. I want students to see that agriculture is not just something that happens on a farm. It is connected to the food they eat, the clothes they wear, the environment around them, and so much more.",
    "Most importantly, I hope Growing Minds encourages students to ask questions, explore new ideas, and develop an appreciation for something they may not have had the chance to learn about before. If I can help even one student discover an interest in agriculture or see the world a little differently, then this project will have accomplished something meaningful.",
    "I know firsthand how much learning about agriculture can change a person's perspective because it changed mine. I hope Growing Minds gives other students that same opportunity, starting with something as simple as a little seed of knowledge.",
  ],
  authorName: "Alexis Kilpatrick",
  authorRole: "Founder of Growing Minds",
  purposeHeading: "Why Agriculture Education Matters",
  purposeBody:
    "Agriculture is connected to every part of our daily lives—from the breakfast on our table and the cotton in our shirts to the soil, water, and pollinators that keep ecosystems healthy. Giving elementary students early, hands-on opportunities to explore where their food, clothing, and everyday products come from builds scientific curiosity, environmental stewardship, and a lifelong appreciation for the people and natural systems that sustain our communities.",
};

export const RESOURCES_CONTENT = {
  heading: "The Growing Minds Resource Library",
  intro:
    "Welcome to the Growing Minds Resource Library! Here, you will find agriculture-based lessons, hands-on activities, worksheets, books, videos, and other helpful resources organized by grade level. Each grade-level page includes lessons that connect agriculture to science and STEM concepts. Whenever possible, the lesson, activity, and worksheet are grouped together so teachers can find everything they need in one place.",
  teacherResourcesHeading: "Helpful Resources for Teachers",
  teacherResourcesIntro:
    "These websites provide additional agriculture lessons, activities, worksheets, videos, and classroom materials. Teachers can use them to supplement the grade-level lesson bundles or find new ways to bring agriculture into their classrooms.",
};

export const OFFICIAL_TN_STANDARDS_URL =
  "https://www.tn.gov/education/districts/academic-standards/science-standards.html";

export const TEACHER_ORGANIZATIONS: TeacherOrganization[] = [
  {
    id: "naitc",
    name: "National Agriculture in the Classroom",
    subtitle: "Best Overall Agriculture Education Resource",
    description:
      "A searchable curriculum matrix with agricultural lessons organized by grade, topic, and subject. This is a great place to find additional science lessons and classroom activities.",
    buttonLabel: "Explore the Curriculum Matrix",
    url: "https://agclassroom.org/matrix/",
    badge: "Curriculum Matrix",
  },
  {
    id: "tnfb",
    name: "Tennessee Farm Bureau Federation",
    subtitle: "Tennessee Agriculture Lessons and Activities",
    description:
      "Grade-specific Tennessee agriculture curricula, along with dairy, pumpkin, pig, cotton, and soil activity sheets.",
    buttonLabel: "Explore Teacher Lesson Plans and Downloadable Materials",
    url: "https://www.tnfarmbureau.org/",
    badge: "Tennessee AITC",
  },
  {
    id: "kidsgardening",
    name: "KidsGardening",
    subtitle: "Gardening and Plant Science Activities",
    description:
      "Plant science, pollinators, gardening, composting, and hands-on classroom activities.",
    buttonLabel: "Browse and Download Activities",
    url: "https://kidsgardening.org/",
    badge: "Garden Science",
  },
  {
    id: "usda-nrcs",
    name: "USDA Natural Resources Conservation Service",
    subtitle: "Soil and Natural Resource Education",
    description:
      "Soil lesson plans, downloadable worksheets, posters, educator guides, and experiments.",
    buttonLabel: "Explore Soil Science Materials",
    url: "https://www.nrcs.usda.gov/conservation-basics/natural-resource-concerns/soil",
    badge: "Soil & Conservation",
  },
  {
    id: "my-american-farm",
    name: "My American Farm",
    subtitle: "Agriculture Games and STEM Resources",
    description:
      "Free educational games, activity sheets, comics, and educator resources that introduce students to agriculture.",
    buttonLabel: "Visit the Teacher Resource Library",
    url: "https://www.myamericanfarm.org/",
    badge: "Games & STEM",
  },
  {
    id: "discover-dairy",
    name: "Discover Dairy",
    subtitle: "Dairy Farm Lessons and Videos",
    description:
      "Dairy lesson series with videos, teacher guides, reading materials, and student worksheets. Resources are available for K–2 and grades 3–5.",
    buttonLabel: "Explore Discover Dairy",
    url: "https://www.discoverdairy.com/",
    badge: "Dairy Education",
  },
  {
    id: "nature-lab",
    name: "The Nature Conservancy: Nature Lab",
    subtitle: "Environmental Science and Ecosystem Lessons",
    description:
      "Elementary environmental science lessons, videos, and educator materials that connect students to the natural world.",
    buttonLabel: "Explore Nature Lab",
    url: "https://www.nature.org/en-us/about-us/who-we-are/how-we-work/youth-engagement/nature-lab/",
    badge: "Ecosystems",
  },
];
