/**
 * Learning roadmap generator that maps missing skills to
 * structured learning resources categorized by level.
 */

export interface LearningResource {
  title: string;
  provider: string;
  url: string;
  level: "beginner" | "intermediate" | "advanced";
  skill: string;
  duration: string;
}

/**
 * Predefined learning resources database mapped by skill name.
 * Each skill may have multiple resources across different levels.
 */
const SKILL_RESOURCES: Record<string, LearningResource[]> = {
  "JavaScript": [
    { title: "JavaScript Algorithms and Data Structures", provider: "freeCodeCamp", url: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/", level: "beginner", skill: "JavaScript", duration: "30 hours" },
    { title: "The Complete JavaScript Course", provider: "Udemy", url: "https://www.udemy.com/course/the-complete-javascript-course/", level: "intermediate", skill: "JavaScript", duration: "69 hours" },
  ],
  "TypeScript": [
    { title: "TypeScript for Beginners", provider: "freeCodeCamp", url: "https://www.freecodecamp.org/news/learn-typescript-beginners-guide/", level: "beginner", skill: "TypeScript", duration: "5 hours" },
    { title: "Understanding TypeScript", provider: "Udemy", url: "https://www.udemy.com/course/understanding-typescript/", level: "intermediate", skill: "TypeScript", duration: "22 hours" },
  ],
  "Python": [
    { title: "Python for Everybody", provider: "Coursera", url: "https://www.coursera.org/specializations/python", level: "beginner", skill: "Python", duration: "8 months" },
    { title: "Python Crash Course", provider: "freeCodeCamp", url: "https://www.freecodecamp.org/news/python-crash-course/", level: "beginner", skill: "Python", duration: "4 hours" },
    { title: "Intermediate Python", provider: "Real Python", url: "https://realpython.com/", level: "intermediate", skill: "Python", duration: "Self-paced" },
  ],
  "React": [
    { title: "React - The Complete Guide", provider: "Udemy", url: "https://www.udemy.com/course/react-the-complete-guide-incl-redux/", level: "beginner", skill: "React", duration: "48 hours" },
    { title: "React Docs Tutorial", provider: "React.dev", url: "https://react.dev/learn", level: "beginner", skill: "React", duration: "Self-paced" },
  ],
  "Node.js": [
    { title: "Node.js and Express.js - Full Course", provider: "freeCodeCamp", url: "https://www.youtube.com/watch?v=Oe421EPjeBE", level: "beginner", skill: "Node.js", duration: "8 hours" },
    { title: "The Complete Node.js Developer Course", provider: "Udemy", url: "https://www.udemy.com/course/the-complete-nodejs-developer-course-2/", level: "intermediate", skill: "Node.js", duration: "35 hours" },
  ],
  "SQL": [
    { title: "SQL for Beginners", provider: "Khan Academy", url: "https://www.khanacademy.org/computing/computer-programming/sql", level: "beginner", skill: "SQL", duration: "Self-paced" },
    { title: "The Complete SQL Bootcamp", provider: "Udemy", url: "https://www.udemy.com/course/the-complete-sql-bootcamp/", level: "intermediate", skill: "SQL", duration: "9 hours" },
  ],
  "Machine Learning": [
    { title: "Machine Learning Specialization", provider: "Coursera (Andrew Ng)", url: "https://www.coursera.org/specializations/machine-learning-introduction", level: "beginner", skill: "Machine Learning", duration: "3 months" },
    { title: "Hands-On Machine Learning with Scikit-Learn", provider: "O'Reilly", url: "https://www.oreilly.com/library/view/hands-on-machine-learning/9781492032632/", level: "intermediate", skill: "Machine Learning", duration: "Self-paced" },
  ],
  "Deep Learning": [
    { title: "Deep Learning Specialization", provider: "Coursera (Andrew Ng)", url: "https://www.coursera.org/specializations/deep-learning", level: "intermediate", skill: "Deep Learning", duration: "4 months" },
    { title: "Fast.ai Practical Deep Learning", provider: "Fast.ai", url: "https://course.fast.ai/", level: "intermediate", skill: "Deep Learning", duration: "Self-paced" },
  ],
  "Docker": [
    { title: "Docker Tutorial for Beginners", provider: "freeCodeCamp", url: "https://www.youtube.com/watch?v=fqMOX6JJhGo", level: "beginner", skill: "Docker", duration: "2 hours" },
    { title: "Docker and Kubernetes: The Complete Guide", provider: "Udemy", url: "https://www.udemy.com/course/docker-and-kubernetes-the-complete-guide/", level: "intermediate", skill: "Docker", duration: "22 hours" },
  ],
  "Kubernetes": [
    { title: "Kubernetes for Absolute Beginners", provider: "Udemy", url: "https://www.udemy.com/course/learn-kubernetes/", level: "beginner", skill: "Kubernetes", duration: "6 hours" },
    { title: "Kubernetes the Hard Way", provider: "Kelsey Hightower (GitHub)", url: "https://github.com/kelseyhightower/kubernetes-the-hard-way", level: "advanced", skill: "Kubernetes", duration: "Self-paced" },
  ],
  "AWS": [
    { title: "AWS Cloud Practitioner Essentials", provider: "AWS", url: "https://aws.amazon.com/training/learn-about/cloud-practitioner/", level: "beginner", skill: "AWS", duration: "6 hours" },
    { title: "Ultimate AWS Certified Solutions Architect", provider: "Udemy", url: "https://www.udemy.com/course/aws-certified-solutions-architect-associate-saa-c03/", level: "intermediate", skill: "AWS", duration: "27 hours" },
  ],
  "Data Structures": [
    { title: "Data Structures and Algorithms", provider: "freeCodeCamp", url: "https://www.freecodecamp.org/learn/coding-interview-prep/", level: "beginner", skill: "Data Structures", duration: "Self-paced" },
    { title: "CS50: Introduction to Computer Science", provider: "Harvard/edX", url: "https://www.edx.org/course/introduction-computer-science-harvardx-cs50x", level: "beginner", skill: "Data Structures", duration: "12 weeks" },
  ],
  "Git": [
    { title: "Git and GitHub for Beginners", provider: "freeCodeCamp", url: "https://www.youtube.com/watch?v=RGOj5yH7evk", level: "beginner", skill: "Git", duration: "1 hour" },
    { title: "Pro Git Book", provider: "git-scm.com (Free)", url: "https://git-scm.com/book/en/v2", level: "intermediate", skill: "Git", duration: "Self-paced" },
  ],
  "Statistics": [
    { title: "Statistics and Probability", provider: "Khan Academy", url: "https://www.khanacademy.org/math/statistics-probability", level: "beginner", skill: "Statistics", duration: "Self-paced" },
    { title: "Statistics with Python Specialization", provider: "Coursera", url: "https://www.coursera.org/specializations/statistics-with-python", level: "intermediate", skill: "Statistics", duration: "3 months" },
  ],
  "Pandas": [
    { title: "Pandas Tutorial", provider: "Kaggle", url: "https://www.kaggle.com/learn/pandas", level: "beginner", skill: "Pandas", duration: "4 hours" },
    { title: "Data Analysis with Python", provider: "freeCodeCamp", url: "https://www.freecodecamp.org/learn/data-analysis-with-python/", level: "intermediate", skill: "Pandas", duration: "Self-paced" },
  ],
  "Scikit-learn": [
    { title: "Introduction to Machine Learning with scikit-learn", provider: "DataSchool (YouTube)", url: "https://www.youtube.com/watch?v=elojMnjn4kk&list=PL5-da3qGB5ICeMbQuqbbCOQWcS6OYBr5A", level: "beginner", skill: "Scikit-learn", duration: "4 hours" },
  ],
  "TensorFlow": [
    { title: "TensorFlow Developer Professional Certificate", provider: "Coursera", url: "https://www.coursera.org/professional-certificates/tensorflow-in-practice", level: "intermediate", skill: "TensorFlow", duration: "4 months" },
  ],
  "PyTorch": [
    { title: "PyTorch for Deep Learning", provider: "freeCodeCamp", url: "https://www.youtube.com/watch?v=V_xro1bcAuA", level: "intermediate", skill: "PyTorch", duration: "25 hours" },
  ],
  "CI/CD": [
    { title: "GitHub Actions Tutorial", provider: "GitHub Docs", url: "https://docs.github.com/en/actions", level: "beginner", skill: "CI/CD", duration: "Self-paced" },
    { title: "DevOps Bootcamp", provider: "TechWorld with Nana (YouTube)", url: "https://www.youtube.com/c/TechWorldwithNana", level: "intermediate", skill: "CI/CD", duration: "Self-paced" },
  ],
  "Linux": [
    { title: "Linux Command Line Basics", provider: "Udacity", url: "https://www.udacity.com/course/linux-command-line-basics--ud595", level: "beginner", skill: "Linux", duration: "3 weeks" },
    { title: "The Linux Command Line", provider: "No Starch Press (Free PDF)", url: "https://linuxcommand.org/tlcl.php", level: "beginner", skill: "Linux", duration: "Self-paced" },
  ],
  "Agile": [
    { title: "Agile Fundamentals", provider: "Agile Alliance", url: "https://www.agilealliance.org/agile101/", level: "beginner", skill: "Agile", duration: "Self-paced" },
    { title: "Professional Scrum Master Certification", provider: "Scrum.org", url: "https://www.scrum.org/professional-scrum-master-i-certification", level: "intermediate", skill: "Agile", duration: "Self-paced" },
  ],
  "Network Security": [
    { title: "CompTIA Security+ Study Guide", provider: "CompTIA", url: "https://www.comptia.org/certifications/security", level: "beginner", skill: "Network Security", duration: "Self-paced" },
    { title: "Cybersecurity Fundamentals", provider: "IBM/Coursera", url: "https://www.coursera.org/learn/ibm-cybersecurity-analyst", level: "beginner", skill: "Network Security", duration: "10 hours" },
  ],
  "User Research": [
    { title: "Introduction to UX Design", provider: "Google/Coursera", url: "https://www.coursera.org/professional-certificates/google-ux-design", level: "beginner", skill: "User Research", duration: "6 months" },
  ],
  "Figma": [
    { title: "Figma for Beginners", provider: "Figma Community", url: "https://www.figma.com/resources/learn-design/", level: "beginner", skill: "Figma", duration: "Self-paced" },
  ],
  "Communication": [
    { title: "Improve Your English Communication Skills", provider: "Coursera", url: "https://www.coursera.org/specializations/improve-english", level: "beginner", skill: "Communication", duration: "4 months" },
    { title: "Dynamic Public Speaking", provider: "Coursera (UW)", url: "https://www.coursera.org/specializations/public-speaking", level: "intermediate", skill: "Communication", duration: "4 months" },
  ],
  "Leadership": [
    { title: "Leadership and Emotional Intelligence", provider: "Coursera", url: "https://www.coursera.org/learn/leadership-skills", level: "beginner", skill: "Leadership", duration: "4 weeks" },
    { title: "Everyday Leadership", provider: "TED Talks", url: "https://www.ted.com/talks/drew_dudley_everyday_leadership", level: "beginner", skill: "Leadership", duration: "30 minutes" },
  ],
};

/** Default resource for skills not in our database */
function createDefaultResource(skill: string): LearningResource {
  return {
    title: `Learn ${skill} - Comprehensive Guide`,
    provider: "freeCodeCamp",
    url: `https://www.freecodecamp.org/news/search/?query=${encodeURIComponent(skill)}`,
    level: "beginner",
    skill,
    duration: "Self-paced",
  };
}

/**
 * Generate a learning roadmap for missing skills.
 * Returns resources sorted by priority: required missing skills first,
 * categorized from beginner to advanced.
 */
export function generateLearningRoadmap(
  missingSkills: string[],
  maxResources: number = 12
): LearningResource[] {
  const roadmap: LearningResource[] = [];

  for (const skill of missingSkills) {
    // Try exact match first, then case-insensitive match
    let resources = SKILL_RESOURCES[skill];
    if (!resources) {
      const key = Object.keys(SKILL_RESOURCES).find(
        k => k.toLowerCase() === skill.toLowerCase()
      );
      resources = key ? SKILL_RESOURCES[key] : undefined;
    }

    if (resources && resources.length > 0) {
      // Add one resource per skill (prefer beginner for missing skills)
      const beginner = resources.find(r => r.level === "beginner") || resources[0];
      roadmap.push(beginner);
    } else {
      // Fallback for skills not in our database
      roadmap.push(createDefaultResource(skill));
    }

    if (roadmap.length >= maxResources) break;
  }

  // Sort: beginner → intermediate → advanced
  const levelOrder: Record<string, number> = { beginner: 0, intermediate: 1, advanced: 2 };
  roadmap.sort((a, b) => levelOrder[a.level] - levelOrder[b.level]);

  return roadmap;
}
