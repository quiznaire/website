export const subjectGroups = [
  { name: "Sciences", hue: "#1769e0", items: ["Physics", "Chemistry", "Biology", "Astronomy", "Earth Science", "Environmental Science", "Genetics", "Ecology", "Biochemistry", "Microbiology", "Neuroscience", "Quantum Physics", "Organic Chemistry", "Thermodynamics", "Oceanography"] },
  { name: "Mathematics & Logic", hue: "#7a4dff", items: ["Algebra", "Calculus", "Geometry", "Trigonometry", "Statistics", "Probability", "Number Theory", "Linear Algebra", "Discrete Maths", "Logical Reasoning", "Quantitative Aptitude", "Data Interpretation", "Puzzles"] },
  { name: "Technology & Computing", hue: "#00a3c4", items: ["Data Structures", "Algorithms", "Databases", "Operating Systems", "Computer Networks", "Machine Learning", "Cybersecurity", "Cloud Computing", "Web Development", "Python", "Java", "C & C++", "System Design", "Electronics", "Robotics"] },
  { name: "Engineering", hue: "#e08a00", items: ["Mechanical", "Civil", "Electrical", "Chemical", "Aerospace", "Materials Science", "Fluid Mechanics", "Control Systems", "Thermal Engineering", "Structural Design", "Manufacturing"] },
  { name: "Medicine & Health", hue: "#e5484d", items: ["Anatomy", "Physiology", "Pharmacology", "Pathology", "Nursing", "Public Health", "Nutrition", "Psychology", "Dentistry", "Biomedical Science", "First Aid"] },
  { name: "History & Politics", hue: "#b4651f", items: ["Ancient History", "Medieval History", "Modern History", "World Wars", "Indian Freedom Struggle", "Political Science", "Indian Polity", "International Relations", "Public Administration", "Civilisations", "Constitutions"] },
  { name: "Geography & Nature", hue: "#12b886", items: ["Physical Geography", "Human Geography", "Indian Geography", "World Capitals", "Climate", "Maps & Landmarks", "Wildlife", "Botany", "Zoology", "Natural Disasters", "Rivers & Mountains"] },
  { name: "Business & Economics", hue: "#0b8a63", items: ["Economics", "Accounting", "Finance", "Marketing", "Management", "Entrepreneurship", "Banking", "Stock Markets", "Business Law", "Taxation", "Supply Chain", "Startups"] },
  { name: "Law & Governance", hue: "#5b3cc4", items: ["Constitutional Law", "Criminal Law", "Contract Law", "Corporate Law", "Intellectual Property", "Human Rights", "Legal Reasoning", "Civil Procedure"] },
  { name: "Languages & Literature", hue: "#d6336c", items: ["English Grammar", "Vocabulary", "Hindi", "Sanskrit", "Spanish", "French", "German", "Japanese", "Poetry", "World Literature", "Reading Comprehension", "Mythology"] },
  { name: "Arts, Culture & Design", hue: "#f06595", items: ["Art History", "Music Theory", "Cinema", "Architecture", "Photography", "Dance", "Fashion", "Design Thinking", "Theatre", "Painting", "Heritage & Festivals"] },
  { name: "Exams & Careers", hue: "#003e7e", items: ["JEE", "NEET", "UPSC", "GATE", "CAT", "CLAT", "SSC", "Banking Exams", "Olympiads", "Board Exams", "GRE & GMAT", "Placement Prep"] },
  { name: "Current Affairs & GK", hue: "#1769e0", items: ["General Knowledge", "Current Affairs", "Awards & Honours", "Inventions", "Famous Personalities", "Space Missions", "Books & Authors", "Organisations", "Static GK", "Science & Tech News"] },
  { name: "Sports & Games", hue: "#e8590c", items: ["Cricket", "Football", "Olympics", "Tennis", "Chess", "Formula 1", "Kabaddi", "Esports", "Athletics", "Badminton", "Board Games"] },
  { name: "Life & Society", hue: "#339af0", items: ["Philosophy", "Sociology", "Anthropology", "Religion & Beliefs", "Ethics", "Food & Cuisine", "Travel", "Mythology & Folklore", "Pop Culture", "Personal Finance"] },
];

export const allSubjects = subjectGroups.flatMap((g) =>
  g.items.map((name) => ({ name, group: g.name, hue: g.hue })),
);
