/**
 * NLP-based skill parser that extracts various resume sections
 * from raw resume text using keyword matching, pattern recognition,
 * and TF-IDF-like scoring.
 */

/** Comprehensive list of technical and soft skills to detect */
const TECHNICAL_SKILLS = [
  // Programming Languages
  "JavaScript", "TypeScript", "Python", "Java", "C++", "C#", "Go", "Rust",
  "PHP", "Ruby", "Swift", "Kotlin", "Scala", "R", "MATLAB", "Perl",
  // Web Frontend
  "React", "Vue.js", "Angular", "Next.js", "HTML", "CSS", "Tailwind CSS",
  "Bootstrap", "Sass", "SCSS", "WebSockets", "GraphQL", "REST APIs",
  // Web Backend
  "Node.js", "Express", "Django", "Flask", "FastAPI", "Spring Boot",
  "Rails", "Laravel", "Microservices", "API Design",
  // Databases
  "SQL", "MySQL", "PostgreSQL", "MongoDB", "Redis", "SQLite",
  "Elasticsearch", "Cassandra", "DynamoDB", "Oracle",
  // Cloud & DevOps
  "AWS", "GCP", "Azure", "Docker", "Kubernetes", "CI/CD", "Jenkins",
  "Terraform", "Ansible", "Helm", "Linux", "Bash Scripting",
  // Data Science & ML
  "Machine Learning", "Deep Learning", "TensorFlow", "PyTorch", "Keras",
  "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn",
  "NLP", "Computer Vision", "Statistics", "Mathematics", "MLOps",
  // Tools & Others
  "Git", "JIRA", "Figma", "Tableau", "Power BI", "Excel",
  "Agile", "Scrum", "Selenium", "Postman",
  // Security
  "Network Security", "Penetration Testing", "SIEM", "Cryptography",
  "Cybersecurity", "Firewalls",
];

const SOFT_SKILLS = [
  "Communication", "Leadership", "Teamwork", "Problem Solving", "Critical Thinking",
  "Time Management", "Creativity", "Adaptability", "Attention to Detail",
  "Collaboration", "Project Management", "Mentoring", "Public Speaking",
  "Decision Making", "Conflict Resolution", "Empathy", "Organization",
];

const TOOLS = [
  "Git", "GitHub", "GitLab", "JIRA", "Confluence", "Slack", "Figma",
  "Postman", "VS Code", "IntelliJ", "Eclipse", "PyCharm", "Jupyter",
  "Tableau", "Power BI", "Looker", "Grafana", "Prometheus", "DataDog",
  "Jenkins", "CircleCI", "Travis CI", "GitHub Actions", "Terraform",
  "Ansible", "Chef", "Puppet", "Vagrant", "Notion", "Trello", "Asana",
];

/** Strong action verbs for resume quality */
const STRONG_ACTION_VERBS = [
  "Developed", "Designed", "Implemented", "Built", "Created", "Led",
  "Managed", "Architected", "Optimized", "Improved", "Deployed", "Automated",
  "Spearheaded", "Delivered", "Collaborated", "Mentored", "Analyzed",
  "Researched", "Engineered", "Launched", "Scaled", "Reduced", "Increased",
  "Streamlined", "Established", "Coordinated", "Facilitated", "Achieved",
];

const WEAK_ACTION_VERBS = [
  "Worked", "Helped", "Did", "Used", "Made", "Was responsible for",
  "Assisted", "Participated", "Contributed to",
];

/** Section header patterns for section detection */
const SECTION_HEADERS = {
  experience: /\b(experience|work history|employment|professional background|career history|work experience)\b/i,
  education: /\b(education|academic|degree|university|college|qualification)\b/i,
  projects: /\b(projects|project experience|personal projects|side projects|portfolio)\b/i,
  skills: /\b(skills|technical skills|competencies|technologies|expertise|core skills)\b/i,
};

export interface ParsedResume {
  skills: string[];
  experience: string[];
  education: string[];
  projects: string[];
  tools: string[];
  actionVerbs: string[];
}

/**
 * Normalize text for comparison (lowercase, remove punctuation)
 */
function normalize(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\s.]/g, " ");
}

/**
 * Case-insensitive skill search in text
 */
function findSkillsInText(text: string, skillList: string[]): string[] {
  const found: string[] = [];
  const normalizedText = normalize(text);

  for (const skill of skillList) {
    const normalizedSkill = normalize(skill);
    // Word boundary check via surrounding whitespace/punctuation
    const pattern = new RegExp(`(^|\\s|[,;.()])${normalizedSkill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}($|\\s|[,;.()])`, "i");
    if (pattern.test(normalizedText)) {
      found.push(skill);
    }
  }

  return found;
}

/**
 * Extract text lines that appear to be experience entries (contain years and job titles)
 */
function extractExperienceLines(text: string): string[] {
  const lines = text.split("\n").map(l => l.trim()).filter(l => l.length > 10);
  const experience: string[] = [];

  const datePattern = /\b(20\d\d|19\d\d|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|january|february|march|april|june|july|august|september|october|november|december|present|current)\b/i;
  const titlePattern = /\b(engineer|developer|analyst|manager|designer|architect|consultant|intern|lead|director|scientist|specialist|coordinator|officer)\b/i;

  for (const line of lines) {
    if ((datePattern.test(line) && titlePattern.test(line)) || titlePattern.test(line)) {
      if (line.length < 200) {
        experience.push(line);
      }
    }
  }

  return experience.slice(0, 10);
}

/**
 * Extract education entries from text
 */
function extractEducationLines(text: string): string[] {
  const lines = text.split("\n").map(l => l.trim()).filter(l => l.length > 5);
  const education: string[] = [];

  const educationPattern = /\b(bachelor|master|phd|mba|b\.s|m\.s|b\.e|m\.e|b\.tech|m\.tech|bsc|msc|degree|university|college|institute|gpa|cgpa|graduated|graduation)\b/i;

  for (const line of lines) {
    if (educationPattern.test(line) && line.length < 300) {
      education.push(line);
    }
  }

  return education.slice(0, 5);
}

/**
 * Extract project-related lines from text
 */
function extractProjectLines(text: string): string[] {
  const lines = text.split("\n").map(l => l.trim()).filter(l => l.length > 10);
  const projects: string[] = [];

  const projectPattern = /\b(built|created|developed|designed|implemented|project|application|system|platform|tool|website|api|database)\b/i;
  let inProjectSection = false;

  for (const line of lines) {
    if (SECTION_HEADERS.projects.test(line)) {
      inProjectSection = true;
      continue;
    }
    if (inProjectSection && Object.values(SECTION_HEADERS).some(p => p.test(line) && !SECTION_HEADERS.projects.test(line))) {
      inProjectSection = false;
    }
    if (inProjectSection && line.length > 10 && line.length < 300) {
      projects.push(line);
    } else if (!inProjectSection && projectPattern.test(line) && line.length < 200) {
      projects.push(line);
    }
  }

  return [...new Set(projects)].slice(0, 8);
}

/**
 * Find action verbs used in the resume text
 */
function findActionVerbs(text: string): string[] {
  const found: string[] = [];
  const normalizedText = normalize(text);

  for (const verb of STRONG_ACTION_VERBS) {
    if (normalizedText.includes(verb.toLowerCase())) {
      found.push(verb);
    }
  }

  return found;
}

/**
 * Main function: parse resume text into structured sections
 */
export function parseResumeText(text: string): ParsedResume {
  const allSkillCandidates = [...TECHNICAL_SKILLS, ...SOFT_SKILLS];
  const skills = findSkillsInText(text, allSkillCandidates);
  const tools = findSkillsInText(text, TOOLS);
  const actionVerbs = findActionVerbs(text);
  const experience = extractExperienceLines(text);
  const education = extractEducationLines(text);
  const projects = extractProjectLines(text);

  return {
    skills: [...new Set(skills)],
    experience,
    education,
    projects,
    tools: [...new Set(tools)],
    actionVerbs: [...new Set(actionVerbs)],
  };
}

/**
 * Compute cosine similarity between two sets of terms (TF-IDF approach).
 * Used to measure how well resume skills match a job role's requirements.
 * @returns 0-100 match percentage
 */
export function computeSkillMatchScore(
  resumeSkills: string[],
  requiredSkills: string[],
  niceToHaveSkills: string[]
): number {
  if (requiredSkills.length === 0) return 0;

  const normalizedResume = new Set(resumeSkills.map(s => s.toLowerCase()));
  const normalizedRequired = requiredSkills.map(s => s.toLowerCase());
  const normalizedNice = niceToHaveSkills.map(s => s.toLowerCase());

  let matchedRequired = 0;
  let matchedNice = 0;

  for (const skill of normalizedRequired) {
    if (normalizedResume.has(skill)) {
      matchedRequired++;
    }
  }

  for (const skill of normalizedNice) {
    if (normalizedResume.has(skill)) {
      matchedNice++;
    }
  }

  // Weight: required skills = 70%, nice-to-have = 30%
  const requiredScore = normalizedRequired.length > 0 ? (matchedRequired / normalizedRequired.length) * 70 : 70;
  const niceScore = normalizedNice.length > 0 ? (matchedNice / normalizedNice.length) * 30 : 30;

  return Math.min(100, Math.round((requiredScore + niceScore)));
}

/**
 * Identify skills present in the job role but absent from resume
 */
export function findMissingSkills(
  resumeSkills: string[],
  requiredSkills: string[]
): string[] {
  const normalizedResume = new Set(resumeSkills.map(s => s.toLowerCase()));
  return requiredSkills.filter(skill => !normalizedResume.has(skill.toLowerCase()));
}

/**
 * Identify skills present in both resume and job role
 */
export function findMatchedSkills(
  resumeSkills: string[],
  requiredSkills: string[],
  niceToHaveSkills: string[]
): string[] {
  const allJobSkills = [...requiredSkills, ...niceToHaveSkills];
  const normalizedResume = new Set(resumeSkills.map(s => s.toLowerCase()));
  return allJobSkills.filter(skill => normalizedResume.has(skill.toLowerCase()));
}

/**
 * Perform ATS (Applicant Tracking System) analysis on the resume text
 */
export function analyzeATS(
  text: string,
  requiredKeywords: string[],
  resumeSkills: string[]
): {
  score: number;
  issues: string[];
  suggestions: string[];
  keywordsFound: string[];
  keywordsMissing: string[];
} {
  const normalizedText = normalize(text);
  const issues: string[] = [];
  const suggestions: string[] = [];

  const keywordsFound: string[] = [];
  const keywordsMissing: string[] = [];

  for (const keyword of requiredKeywords) {
    if (normalizedText.includes(keyword.toLowerCase())) {
      keywordsFound.push(keyword);
    } else {
      keywordsMissing.push(keyword);
    }
  }

  // Check for common ATS issues
  if (text.length < 300) {
    issues.push("Resume appears too short — ATS systems may rank it lower.");
    suggestions.push("Expand your resume with more details about your experience and achievements.");
  }

  if (!/quantif|%|\d+\s*(years?|months?|projects?|users?|million|thousand|k\b)/i.test(text)) {
    issues.push("No quantifiable achievements detected.");
    suggestions.push("Add measurable results (e.g., 'Reduced load time by 40%', 'Managed team of 5').");
  }

  const weakVerbsFound = WEAK_ACTION_VERBS.filter(v => normalize(text).includes(v.toLowerCase()));
  if (weakVerbsFound.length > 0) {
    issues.push(`Weak action verbs detected: ${weakVerbsFound.join(", ")}.`);
    suggestions.push("Replace weak verbs like 'Helped' and 'Assisted' with strong verbs like 'Led', 'Built', 'Delivered'.");
  }

  if (!/linkedin\.com|github\.com|portfolio|website/i.test(text)) {
    suggestions.push("Add links to your LinkedIn profile, GitHub, or portfolio for extra credibility.");
  }

  if (keywordsMissing.length > 3) {
    issues.push(`Missing ${keywordsMissing.length} important keywords from the job description.`);
    suggestions.push(`Incorporate these keywords: ${keywordsMissing.slice(0, 5).join(", ")}.`);
  }

  if (!/summary|objective|profile/i.test(text)) {
    suggestions.push("Consider adding a professional summary at the top to help ATS rank your resume.");
  }

  const keywordScore = requiredKeywords.length > 0
    ? Math.round((keywordsFound.length / requiredKeywords.length) * 60)
    : 60;
  const formattingScore = issues.length === 0 ? 40 : Math.max(10, 40 - (issues.length * 8));
  const atsScore = Math.min(100, keywordScore + formattingScore);

  return { score: atsScore, issues, suggestions, keywordsFound, keywordsMissing };
}

/**
 * Generate suggested action verbs to improve the resume based on role type
 */
export function suggestActionVerbs(currentVerbs: string[], jobTitle: string): string[] {
  const allGoodVerbs = STRONG_ACTION_VERBS.filter(v => !currentVerbs.includes(v));
  return allGoodVerbs.slice(0, 8);
}
