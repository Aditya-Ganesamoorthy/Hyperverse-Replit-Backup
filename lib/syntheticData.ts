export interface Learner {
  id: number;
  name: string;
  email: string;
  cohortId: number;
  cohortName: string;
  overallScore: number;
  completionRate: number;
  totalAttempts: number;
  totalRetries: number;
  timeSpentHours: number;
  lastActiveAt: string;
  riskLevel: "low" | "medium" | "high" | "critical";
  stuckModules: string[];
}

export interface LearnerModulePerformance {
  moduleId: number;
  moduleName: string;
  score: number;
  attempts: number;
  retries: number;
  completed: boolean;
  timeSpentHours: number;
}

export interface WeeklyActivity {
  week: string;
  hoursSpent: number;
  modulesCompleted: number;
  attemptsCount: number;
}

export interface FeedbackLog {
  id: number;
  type: "ai" | "human";
  message: string;
  sentiment: "positive" | "neutral" | "negative";
  createdAt: string;
}

export interface LearnerDetail extends Learner {
  modulePerformance: LearnerModulePerformance[];
  weeklyActivity: WeeklyActivity[];
  feedbackLogs: FeedbackLog[];
}

export interface Module {
  id: number;
  name: string;
  topic: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  avgScore: number;
  passRate: number;
  failRate: number;
  avgRetries: number;
  totalAttempts: number;
  stuckLearnerCount: number;
  errorPatterns: string[];
  hasSystemicIssue: boolean;
  weekOverWeekChange: number;
}

export interface Cohort {
  id: number;
  name: string;
  startDate: string;
  learnerCount: number;
  avgCompletionRate: number;
  avgScore: number;
  engagementScore: number;
  weekOverWeekEngagement: number;
  atRiskCount: number;
  status: "on_track" | "at_risk" | "critical";
}

export interface EngagementWeek {
  week: string;
  avgHoursSpent: number;
  activeLearnersCount: number;
  completionsCount: number;
  engagementScore: number;
}

export interface CohortEngagementTrend {
  cohortId: number;
  cohortName: string;
  weeks: EngagementWeek[];
}

export interface Action {
  id: number;
  persona: "mentor" | "creator" | "operator";
  priority: "low" | "medium" | "high" | "critical";
  title: string;
  description: string;
  targetType: "learner" | "module" | "cohort";
  targetId: number;
  targetName: string;
  actionType: string;
  completed: boolean;
  createdAt: string;
}

export interface MentorInsight {
  id: number;
  type: "stuck_learner" | "low_engagement" | "multiple_retries" | "inactive";
  priority: "low" | "medium" | "high" | "critical";
  learnerId: number;
  learnerName: string;
  cohortName: string;
  message: string;
  details: string;
  suggestedActions: string[];
  moduleAffected?: string | null;
  retryCount?: number | null;
  daysSinceActive?: number | null;
}

export interface CreatorInsight {
  id: number;
  type: "high_fail_rate" | "error_pattern" | "prerequisite_gap" | "low_engagement_module";
  priority: "low" | "medium" | "high" | "critical";
  moduleId: number;
  moduleName: string;
  message: string;
  details: string;
  affectedLearnerCount: number;
  affectedPercentage: number;
  suggestedActions: string[];
  errorPatterns: string[];
  isSystemic: boolean;
}

export interface OperatorInsight {
  id: number;
  type: "engagement_drop" | "completion_lag" | "cohort_at_risk" | "high_attrition";
  priority: "low" | "medium" | "high" | "critical";
  cohortId: number;
  cohortName: string;
  message: string;
  details: string;
  metric: string;
  metricValue: number;
  weekOverWeekChange: number;
  suggestedActions: string[];
}

export const cohorts: Cohort[] = [
  {
    id: 1,
    name: "Cohort Alpha - Jan 2025",
    startDate: "2025-01-06",
    learnerCount: 32,
    avgCompletionRate: 72,
    avgScore: 74.2,
    engagementScore: 78,
    weekOverWeekEngagement: -20,
    atRiskCount: 8,
    status: "at_risk",
  },
  {
    id: 2,
    name: "Cohort Beta - Feb 2025",
    startDate: "2025-02-03",
    learnerCount: 28,
    avgCompletionRate: 85,
    avgScore: 81.5,
    engagementScore: 88,
    weekOverWeekEngagement: 5,
    atRiskCount: 3,
    status: "on_track",
  },
  {
    id: 3,
    name: "Cohort Gamma - Mar 2025",
    startDate: "2025-03-03",
    learnerCount: 35,
    avgCompletionRate: 48,
    avgScore: 61.0,
    engagementScore: 52,
    weekOverWeekEngagement: -31,
    atRiskCount: 17,
    status: "critical",
  },
  {
    id: 4,
    name: "Cohort Delta - Apr 2025",
    startDate: "2025-04-01",
    learnerCount: 22,
    avgCompletionRate: 90,
    avgScore: 88.3,
    engagementScore: 94,
    weekOverWeekEngagement: 8,
    atRiskCount: 1,
    status: "on_track",
  },
];

export const modules: Module[] = [
  {
    id: 1,
    name: "Python Fundamentals",
    topic: "Programming Basics",
    difficulty: "beginner",
    avgScore: 82,
    passRate: 88,
    failRate: 12,
    avgRetries: 1.2,
    totalAttempts: 310,
    stuckLearnerCount: 4,
    errorPatterns: ["Variable scoping issues", "List indexing errors"],
    hasSystemicIssue: false,
    weekOverWeekChange: 2,
  },
  {
    id: 2,
    name: "Data Structures - DP Module 2",
    topic: "Dynamic Programming",
    difficulty: "advanced",
    avgScore: 51,
    passRate: 38,
    failRate: 62,
    avgRetries: 3.8,
    totalAttempts: 412,
    stuckLearnerCount: 35,
    errorPatterns: [
      "Memoization not applied correctly",
      "Subproblem overlap missed",
      "Incorrect base cases",
      "Off-by-one in DP table",
    ],
    hasSystemicIssue: true,
    weekOverWeekChange: -8,
  },
  {
    id: 3,
    name: "Algorithms - Graph Traversal",
    topic: "Algorithms",
    difficulty: "advanced",
    avgScore: 64,
    passRate: 59,
    failRate: 41,
    avgRetries: 2.4,
    totalAttempts: 288,
    stuckLearnerCount: 12,
    errorPatterns: ["BFS queue misuse", "Cycle detection confusion"],
    hasSystemicIssue: false,
    weekOverWeekChange: -3,
  },
  {
    id: 4,
    name: "SQL & Databases",
    topic: "Databases",
    difficulty: "intermediate",
    avgScore: 79,
    passRate: 82,
    failRate: 18,
    avgRetries: 1.5,
    totalAttempts: 224,
    stuckLearnerCount: 6,
    errorPatterns: ["JOIN confusion", "GROUP BY misuse"],
    hasSystemicIssue: false,
    weekOverWeekChange: 1,
  },
  {
    id: 5,
    name: "System Design Basics",
    topic: "System Design",
    difficulty: "intermediate",
    avgScore: 69,
    passRate: 65,
    failRate: 35,
    avgRetries: 2.1,
    totalAttempts: 198,
    stuckLearnerCount: 9,
    errorPatterns: ["Scalability concepts unclear", "CAP theorem confusion"],
    hasSystemicIssue: true,
    weekOverWeekChange: -11,
  },
  {
    id: 6,
    name: "OOP & Design Patterns",
    topic: "Object Oriented Programming",
    difficulty: "intermediate",
    avgScore: 75,
    passRate: 76,
    failRate: 24,
    avgRetries: 1.8,
    totalAttempts: 256,
    stuckLearnerCount: 7,
    errorPatterns: ["Inheritance vs composition unclear"],
    hasSystemicIssue: false,
    weekOverWeekChange: -1,
  },
];

export const learners: Learner[] = [
  {
    id: 1,
    name: "Arjun Patel",
    email: "arjun.patel@example.com",
    cohortId: 1,
    cohortName: "Cohort Alpha - Jan 2025",
    overallScore: 42,
    completionRate: 35,
    totalAttempts: 48,
    totalRetries: 22,
    timeSpentHours: 18.5,
    lastActiveAt: new Date(Date.now() - 7 * 86400000).toISOString(),
    riskLevel: "critical",
    stuckModules: ["Data Structures - DP Module 2", "Algorithms - Graph Traversal"],
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya.sharma@example.com",
    cohortId: 1,
    cohortName: "Cohort Alpha - Jan 2025",
    overallScore: 55,
    completionRate: 52,
    totalAttempts: 37,
    totalRetries: 15,
    timeSpentHours: 25.2,
    lastActiveAt: new Date(Date.now() - 5 * 86400000).toISOString(),
    riskLevel: "high",
    stuckModules: ["Data Structures - DP Module 2"],
  },
  {
    id: 3,
    name: "Rohan Mehta",
    email: "rohan.mehta@example.com",
    cohortId: 1,
    cohortName: "Cohort Alpha - Jan 2025",
    overallScore: 49,
    completionRate: 41,
    totalAttempts: 52,
    totalRetries: 18,
    timeSpentHours: 22.0,
    lastActiveAt: new Date(Date.now() - 13 * 86400000).toISOString(),
    riskLevel: "critical",
    stuckModules: ["Data Structures - DP Module 2", "System Design Basics"],
  },
  {
    id: 4,
    name: "Sneha Iyer",
    email: "sneha.iyer@example.com",
    cohortId: 1,
    cohortName: "Cohort Alpha - Jan 2025",
    overallScore: 71,
    completionRate: 68,
    totalAttempts: 29,
    totalRetries: 8,
    timeSpentHours: 30.4,
    lastActiveAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    riskLevel: "medium",
    stuckModules: ["Data Structures - DP Module 2"],
  },
  {
    id: 5,
    name: "Vikram Nair",
    email: "vikram.nair@example.com",
    cohortId: 1,
    cohortName: "Cohort Alpha - Jan 2025",
    overallScore: 38,
    completionRate: 28,
    totalAttempts: 19,
    totalRetries: 4,
    timeSpentHours: 8.1,
    lastActiveAt: new Date(Date.now() - 21 * 86400000).toISOString(),
    riskLevel: "critical",
    stuckModules: [],
  },
  {
    id: 6,
    name: "Aisha Khan",
    email: "aisha.khan@example.com",
    cohortId: 2,
    cohortName: "Cohort Beta - Feb 2025",
    overallScore: 88,
    completionRate: 91,
    totalAttempts: 42,
    totalRetries: 5,
    timeSpentHours: 48.6,
    lastActiveAt: new Date(Date.now() - 1 * 86400000).toISOString(),
    riskLevel: "low",
    stuckModules: [],
  },
  {
    id: 7,
    name: "Karan Singh",
    email: "karan.singh@example.com",
    cohortId: 2,
    cohortName: "Cohort Beta - Feb 2025",
    overallScore: 76,
    completionRate: 82,
    totalAttempts: 38,
    totalRetries: 9,
    timeSpentHours: 38.2,
    lastActiveAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    riskLevel: "low",
    stuckModules: [],
  },
  {
    id: 8,
    name: "Deepika Rao",
    email: "deepika.rao@example.com",
    cohortId: 3,
    cohortName: "Cohort Gamma - Mar 2025",
    overallScore: 34,
    completionRate: 22,
    totalAttempts: 15,
    totalRetries: 6,
    timeSpentHours: 6.5,
    lastActiveAt: new Date(Date.now() - 16 * 86400000).toISOString(),
    riskLevel: "critical",
    stuckModules: ["Data Structures - DP Module 2", "OOP & Design Patterns"],
  },
  {
    id: 9,
    name: "Anand Kumar",
    email: "anand.kumar@example.com",
    cohortId: 3,
    cohortName: "Cohort Gamma - Mar 2025",
    overallScore: 47,
    completionRate: 38,
    totalAttempts: 22,
    totalRetries: 10,
    timeSpentHours: 12.8,
    lastActiveAt: new Date(Date.now() - 11 * 86400000).toISOString(),
    riskLevel: "high",
    stuckModules: ["Data Structures - DP Module 2"],
  },
  {
    id: 10,
    name: "Meera Joshi",
    email: "meera.joshi@example.com",
    cohortId: 4,
    cohortName: "Cohort Delta - Apr 2025",
    overallScore: 92,
    completionRate: 95,
    totalAttempts: 55,
    totalRetries: 3,
    timeSpentHours: 62.1,
    lastActiveAt: new Date(Date.now() - 1 * 86400000).toISOString(),
    riskLevel: "low",
    stuckModules: [],
  },
  {
    id: 11,
    name: "Raj Gupta",
    email: "raj.gupta@example.com",
    cohortId: 1,
    cohortName: "Cohort Alpha - Jan 2025",
    overallScore: 63,
    completionRate: 58,
    totalAttempts: 34,
    totalRetries: 12,
    timeSpentHours: 27.3,
    lastActiveAt: new Date(Date.now() - 4 * 86400000).toISOString(),
    riskLevel: "medium",
    stuckModules: ["Data Structures - DP Module 2"],
  },
  {
    id: 12,
    name: "Nisha Verma",
    email: "nisha.verma@example.com",
    cohortId: 3,
    cohortName: "Cohort Gamma - Mar 2025",
    overallScore: 29,
    completionRate: 18,
    totalAttempts: 12,
    totalRetries: 7,
    timeSpentHours: 5.0,
    lastActiveAt: new Date(Date.now() - 23 * 86400000).toISOString(),
    riskLevel: "critical",
    stuckModules: ["Python Fundamentals", "Data Structures - DP Module 2"],
  },
];

export const learnerDetailMap: Record<number, LearnerDetail> = {
  1: {
    ...learners[0],
    modulePerformance: [
      { moduleId: 1, moduleName: "Python Fundamentals", score: 72, attempts: 6, retries: 2, completed: true, timeSpentHours: 5.2 },
      { moduleId: 2, moduleName: "Data Structures - DP Module 2", score: 28, attempts: 14, retries: 11, completed: false, timeSpentHours: 8.8 },
      { moduleId: 3, moduleName: "Algorithms - Graph Traversal", score: 35, attempts: 10, retries: 7, completed: false, timeSpentHours: 4.5 },
      { moduleId: 4, moduleName: "SQL & Databases", score: 68, attempts: 8, retries: 2, completed: true, timeSpentHours: 3.2 },
      { moduleId: 6, moduleName: "OOP & Design Patterns", score: 55, attempts: 10, retries: 3, completed: false, timeSpentHours: 4.8 },
    ],
    weeklyActivity: [
      { week: "Week 1", hoursSpent: 8.2, modulesCompleted: 1, attemptsCount: 12 },
      { week: "Week 2", hoursSpent: 5.5, modulesCompleted: 0, attemptsCount: 8 },
      { week: "Week 3", hoursSpent: 3.0, modulesCompleted: 0, attemptsCount: 6 },
      { week: "Week 4", hoursSpent: 1.8, modulesCompleted: 0, attemptsCount: 4 },
      { week: "Week 5", hoursSpent: 0.0, modulesCompleted: 0, attemptsCount: 2 },
    ],
    feedbackLogs: [
      { id: 1, type: "ai", message: "Arjun, I see you're having trouble with memoization in DP. Let's try a different approach: start with the recursive solution first.", sentiment: "neutral", createdAt: new Date(Date.now() - 8 * 86400000).toISOString() },
      { id: 2, type: "human", message: "Struggled with DP Module 2 again. The explanations aren't clicking for me.", sentiment: "negative", createdAt: new Date(Date.now() - 12 * 86400000).toISOString() },
      { id: 3, type: "ai", message: "Great job completing Python Fundamentals! You showed strong understanding of list comprehensions.", sentiment: "positive", createdAt: new Date(Date.now() - 30 * 86400000).toISOString() },
    ],
  },
  2: {
    ...learners[1],
    modulePerformance: [
      { moduleId: 1, moduleName: "Python Fundamentals", score: 80, attempts: 5, retries: 1, completed: true, timeSpentHours: 6.0 },
      { moduleId: 2, moduleName: "Data Structures - DP Module 2", score: 38, attempts: 12, retries: 9, completed: false, timeSpentHours: 9.5 },
      { moduleId: 4, moduleName: "SQL & Databases", score: 75, attempts: 7, retries: 2, completed: true, timeSpentHours: 4.2 },
      { moduleId: 6, moduleName: "OOP & Design Patterns", score: 65, attempts: 8, retries: 3, completed: true, timeSpentHours: 5.5 },
    ],
    weeklyActivity: [
      { week: "Week 1", hoursSpent: 10.0, modulesCompleted: 2, attemptsCount: 14 },
      { week: "Week 2", hoursSpent: 7.5, modulesCompleted: 1, attemptsCount: 10 },
      { week: "Week 3", hoursSpent: 5.0, modulesCompleted: 0, attemptsCount: 7 },
      { week: "Week 4", hoursSpent: 2.7, modulesCompleted: 0, attemptsCount: 6 },
    ],
    feedbackLogs: [
      { id: 4, type: "ai", message: "You're close on DP problems! Try to identify overlapping subproblems first before writing code.", sentiment: "neutral", createdAt: new Date(Date.now() - 6 * 86400000).toISOString() },
      { id: 5, type: "human", message: "DP Module is really hard. Watched the video 3 times but still can't get the problems right.", sentiment: "negative", createdAt: new Date(Date.now() - 9 * 86400000).toISOString() },
    ],
  },
};

export const actions: Action[] = [
  {
    id: 1,
    persona: "mentor",
    priority: "critical",
    title: "1:1 Outreach — Arjun Patel",
    description: "Arjun has been stuck on DP Module 2 with 11 retries and hasn't submitted in 7 days. Immediate intervention required.",
    targetType: "learner",
    targetId: 1,
    targetName: "Arjun Patel",
    actionType: "outreach",
    completed: false,
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
  {
    id: 2,
    persona: "mentor",
    priority: "critical",
    title: "Assign Targeted Practice — Rohan Mehta",
    description: "Rohan shows critical pattern of giving up after 1 retry. Assign targeted DP practice set with scaffolded hints.",
    targetType: "learner",
    targetId: 3,
    targetName: "Rohan Mehta",
    actionType: "practice_set",
    completed: false,
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
  {
    id: 3,
    persona: "creator",
    priority: "critical",
    title: "Revise DP Module 2 Explanation",
    description: "62% fail rate with consistent memoization errors. Add alternate explanation videos and worked examples.",
    targetType: "module",
    targetId: 2,
    targetName: "Data Structures - DP Module 2",
    actionType: "content_revision",
    completed: false,
    createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
  },
  {
    id: 4,
    persona: "creator",
    priority: "high",
    title: "Insert Prerequisite Module — Recursion Refresher",
    description: "35 learners stuck on DP Module 2. Root cause: weak recursion foundations. Insert prerequisite refresher module before DP.",
    targetType: "module",
    targetId: 2,
    targetName: "Data Structures - DP Module 2",
    actionType: "prerequisite_module",
    completed: false,
    createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
  },
  {
    id: 5,
    persona: "operator",
    priority: "critical",
    title: "Launch Cohort Gamma Intervention",
    description: "Cohort Gamma engagement dropped 31% week-over-week. Launch a live session + coding challenge to re-engage learners.",
    targetType: "cohort",
    targetId: 3,
    targetName: "Cohort Gamma - Mar 2025",
    actionType: "live_session",
    completed: false,
    createdAt: new Date(Date.now() - 4 * 86400000).toISOString(),
  },
  {
    id: 6,
    persona: "operator",
    priority: "high",
    title: "Re-engagement Campaign — Cohort Alpha",
    description: "Cohort Alpha engagement down 20% WoW. Send motivational outreach and unlock bonus content to reignite momentum.",
    targetType: "cohort",
    targetId: 1,
    targetName: "Cohort Alpha - Jan 2025",
    actionType: "re_engagement",
    completed: false,
    createdAt: new Date(Date.now() - 4 * 86400000).toISOString(),
  },
  {
    id: 7,
    persona: "mentor",
    priority: "high",
    title: "Check-in — Vikram Nair (21 days inactive)",
    description: "Vikram has been inactive for 21 days. Reach out to understand blockers and re-establish learning momentum.",
    targetType: "learner",
    targetId: 5,
    targetName: "Vikram Nair",
    actionType: "outreach",
    completed: false,
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
  {
    id: 8,
    persona: "creator",
    priority: "high",
    title: "Add System Design Visual Explainers",
    description: "System Design Basics shows 35% fail rate with CAP theorem confusion as recurring error. Add visual diagrams and case studies.",
    targetType: "module",
    targetId: 5,
    targetName: "System Design Basics",
    actionType: "content_revision",
    completed: true,
    createdAt: new Date(Date.now() - 9 * 86400000).toISOString(),
  },
];

export function computeMentorInsights() {
  const insights: MentorInsight[] = [];
  let id = 1;

  const stuckLearners = learners.filter(l => l.stuckModules.length > 0 && (l.riskLevel === "critical" || l.riskLevel === "high"));
  for (const l of stuckLearners.slice(0, 5)) {
    insights.push({
      id: id++,
      type: "stuck_learner",
      priority: l.riskLevel === "critical" ? "critical" : "high",
      learnerId: l.id,
      learnerName: l.name,
      cohortName: l.cohortName,
      message: `${l.name} is stuck on ${l.stuckModules[0]} after multiple retries`,
      details: `${l.totalRetries} retries across ${l.stuckModules.length} module(s). Completion rate: ${l.completionRate}%.`,
      suggestedActions: ["Trigger 1:1 outreach", "Assign targeted practice set", "Review error patterns together"],
      moduleAffected: l.stuckModules[0] ?? null,
      retryCount: l.totalRetries,
      daysSinceActive: null,
    });
  }

  const inactiveLearners = learners.filter(l => {
    const daysSince = Math.floor((Date.now() - new Date(l.lastActiveAt).getTime()) / 86400000);
    return daysSince > 10;
  });
  for (const l of inactiveLearners.slice(0, 3)) {
    const daysSince = Math.floor((Date.now() - new Date(l.lastActiveAt).getTime()) / 86400000);
    insights.push({
      id: id++,
      type: "inactive",
      priority: daysSince > 20 ? "critical" : "high",
      learnerId: l.id,
      learnerName: l.name,
      cohortName: l.cohortName,
      message: `${l.name} has been inactive for ${daysSince} days`,
      details: `Last active: ${new Date(l.lastActiveAt).toLocaleDateString()}. Score: ${l.overallScore}%.`,
      suggestedActions: ["Send personal check-in message", "Review blockers in 1:1", "Offer flexible deadline extension"],
      moduleAffected: null,
      retryCount: null,
      daysSinceActive: daysSince,
    });
  }

  const lowEngagement = learners.filter(l => l.overallScore < 50 && l.completionRate < 40 && !stuckLearners.find(s => s.id === l.id));
  for (const l of lowEngagement.slice(0, 2)) {
    insights.push({
      id: id++,
      type: "low_engagement",
      priority: "high",
      learnerId: l.id,
      learnerName: l.name,
      cohortName: l.cohortName,
      message: `${l.name} showing critically low engagement — ${l.completionRate}% completion`,
      details: `Score: ${l.overallScore}%. Time spent: ${l.timeSpentHours}h — significantly below cohort average.`,
      suggestedActions: ["Schedule motivation check-in", "Share success stories from peers", "Break down learning goals into smaller milestones"],
      moduleAffected: null,
      retryCount: l.totalRetries,
      daysSinceActive: null,
    });
  }

  insights.sort((a, b) => {
    const pOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    return pOrder[a.priority] - pOrder[b.priority];
  });

  return {
    insights,
    stats: {
      totalAtRisk: learners.filter(l => l.riskLevel === "critical" || l.riskLevel === "high").length,
      stuckOnModules: learners.filter(l => l.stuckModules.length > 0).length,
      inactiveLearners: learners.filter(l => {
        const daysSince = Math.floor((Date.now() - new Date(l.lastActiveAt).getTime()) / 86400000);
        return daysSince > 7;
      }).length,
      avgResponseTime: 18.4,
    },
  };
}

export function computeCreatorInsights() {
  const insights: CreatorInsight[] = [];
  let id = 1;

  for (const mod of modules) {
    if (mod.failRate >= 30 && mod.hasSystemicIssue) {
      insights.push({
        id: id++,
        type: "high_fail_rate",
        priority: mod.failRate >= 60 ? "critical" : "high",
        moduleId: mod.id,
        moduleName: mod.name,
        message: `${Math.round(mod.failRate)}% of learners failing ${mod.name} with consistent error patterns`,
        details: `Avg retries: ${mod.avgRetries}. Total attempts: ${mod.totalAttempts}. ${mod.stuckLearnerCount} learners stuck.`,
        affectedLearnerCount: mod.stuckLearnerCount,
        affectedPercentage: mod.failRate,
        suggestedActions: [
          "Revise core explanation with alternate approach",
          "Add worked examples with step-by-step breakdown",
          "Insert prerequisite reinforcement module",
          "Add interactive practice exercises with hints",
        ],
        errorPatterns: mod.errorPatterns,
        isSystemic: true,
      });
    } else if (mod.failRate >= 25) {
      insights.push({
        id: id++,
        type: "error_pattern",
        priority: "medium",
        moduleId: mod.id,
        moduleName: mod.name,
        message: `Recurring error patterns detected in ${mod.name}`,
        details: `${mod.stuckLearnerCount} learners making similar mistakes. Avg retries: ${mod.avgRetries}.`,
        affectedLearnerCount: mod.stuckLearnerCount,
        affectedPercentage: mod.failRate,
        suggestedActions: [
          "Add targeted FAQ section addressing common mistakes",
          "Include diagnostic quiz to check prerequisite understanding",
          "Improve error feedback messages in exercises",
        ],
        errorPatterns: mod.errorPatterns,
        isSystemic: false,
      });
    } else if (mod.weekOverWeekChange < -8) {
      insights.push({
        id: id++,
        type: "low_engagement_module",
        priority: "medium",
        moduleId: mod.id,
        moduleName: mod.name,
        message: `${mod.name} engagement dropping ${Math.abs(mod.weekOverWeekChange)}% week-over-week`,
        details: `Pass rate: ${mod.passRate}%. May indicate content relevance or difficulty issues.`,
        affectedLearnerCount: mod.stuckLearnerCount,
        affectedPercentage: Math.abs(mod.weekOverWeekChange),
        suggestedActions: [
          "Add real-world application examples",
          "Introduce peer discussion prompts",
          "Shorten module into digestible chunks",
        ],
        errorPatterns: [],
        isSystemic: false,
      });
    }
  }

  insights.sort((a, b) => {
    const pOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    return pOrder[a.priority] - pOrder[b.priority];
  });

  return {
    insights,
    stats: {
      modulesWithIssues: modules.filter(m => m.failRate >= 25 || m.weekOverWeekChange < -8).length,
      avgPassRate: Math.round(modules.reduce((a, m) => a + m.passRate, 0) / modules.length),
      highRetryModules: modules.filter(m => m.avgRetries >= 2.0).length,
      systemic: modules.filter(m => m.hasSystemicIssue).length,
    },
  };
}

export function computeOperatorInsights() {
  const insights: OperatorInsight[] = [];
  let id = 1;

  for (const c of cohorts) {
    if (c.weekOverWeekEngagement <= -20) {
      insights.push({
        id: id++,
        type: "engagement_drop",
        priority: c.weekOverWeekEngagement <= -30 ? "critical" : "high",
        cohortId: c.id,
        cohortName: c.name,
        message: `${c.name} engagement dropped ${Math.abs(c.weekOverWeekEngagement)}% week-over-week`,
        details: `Current engagement score: ${c.engagementScore}/100. ${c.atRiskCount} learners at risk. Immediate cohort intervention recommended.`,
        metric: "engagement_score",
        metricValue: c.engagementScore,
        weekOverWeekChange: c.weekOverWeekEngagement,
        suggestedActions: [
          "Launch cohort-wide live session with Q&A",
          "Introduce a coding challenge with prizes",
          "Send personalized re-engagement messages",
          "Host peer study groups",
        ],
      });
    }
    if (c.avgCompletionRate < 55) {
      insights.push({
        id: id++,
        type: "completion_lag",
        priority: c.avgCompletionRate < 40 ? "critical" : "high",
        cohortId: c.id,
        cohortName: c.name,
        message: `${c.name} completion rate critically low at ${Math.round(c.avgCompletionRate)}%`,
        details: `${c.atRiskCount} of ${c.learnerCount} learners at risk. Avg score: ${c.avgScore}.`,
        metric: "completion_rate",
        metricValue: c.avgCompletionRate,
        weekOverWeekChange: c.weekOverWeekEngagement,
        suggestedActions: [
          "Schedule cohort checkpoint review session",
          "Extend deadlines for struggling learners",
          "Assign peer mentors from high-performing cohorts",
        ],
      });
    }
    if (c.status === "critical") {
      insights.push({
        id: id++,
        type: "cohort_at_risk",
        priority: "critical",
        cohortId: c.id,
        cohortName: c.name,
        message: `${c.name} is in CRITICAL status — immediate program operator action required`,
        details: `${c.atRiskCount} of ${c.learnerCount} learners (${Math.round(c.atRiskCount / c.learnerCount * 100)}%) flagged at-risk. Program KPIs at risk.`,
        metric: "risk_percentage",
        metricValue: Math.round(c.atRiskCount / c.learnerCount * 100),
        weekOverWeekChange: c.weekOverWeekEngagement,
        suggestedActions: [
          "Escalate to program director",
          "Conduct emergency cohort health review",
          "Deploy additional mentoring resources",
          "Reassess program pacing and content difficulty",
        ],
      });
    }
  }

  insights.sort((a, b) => {
    const pOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    return pOrder[a.priority] - pOrder[b.priority];
  });

  const deduped = insights.filter((v, i, arr) => arr.findIndex(t => t.cohortId === v.cohortId && t.type === v.type) === i);

  return {
    insights: deduped,
    stats: {
      totalCohorts: cohorts.length,
      atRiskCohorts: cohorts.filter(c => c.status === "at_risk" || c.status === "critical").length,
      avgEngagement: Math.round(cohorts.reduce((a, c) => a + c.engagementScore, 0) / cohorts.length),
      avgCompletion: Math.round(cohorts.reduce((a, c) => a + c.avgCompletionRate, 0) / cohorts.length),
    },
  };
}

export function computeDashboardSummary() {
  const mentorData = computeMentorInsights();
  const creatorData = computeCreatorInsights();
  const operatorData = computeOperatorInsights();

  const allInsights = [
    ...mentorData.insights.map(i => ({ persona: "Mentor", message: i.message, priority: i.priority })),
    ...creatorData.insights.map(i => ({ persona: "Creator", message: i.message, priority: i.priority })),
    ...operatorData.insights.map(i => ({ persona: "Operator", message: i.message, priority: i.priority })),
  ];

  const topIssues = allInsights
    .filter(i => i.priority === "critical" || i.priority === "high")
    .slice(0, 5);

  return {
    totalLearners: learners.length,
    atRiskLearners: learners.filter(l => l.riskLevel === "critical" || l.riskLevel === "high").length,
    totalCohorts: cohorts.length,
    atRiskCohorts: cohorts.filter(c => c.status === "at_risk" || c.status === "critical").length,
    totalModules: modules.length,
    modulesWithIssues: modules.filter(m => m.hasSystemicIssue || m.failRate >= 30).length,
    pendingActions: actions.filter(a => !a.completed).length,
    criticalInsights: allInsights.filter(i => i.priority === "critical").length,
    avgEngagementScore: Math.round(cohorts.reduce((a, c) => a + c.engagementScore, 0) / cohorts.length),
    avgCompletionRate: Math.round(cohorts.reduce((a, c) => a + c.avgCompletionRate, 0) / cohorts.length),
    weekOverWeekEngagement: Math.round(cohorts.reduce((a, c) => a + c.weekOverWeekEngagement, 0) / cohorts.length),
    topIssues,
  };
}

export function getCohortEngagementTrend(cohortId: number): CohortEngagementTrend | null {
  const cohort = cohorts.find(c => c.id === cohortId);
  if (!cohort) return null;

  const baseScore = cohort.engagementScore;
  const weeks: EngagementWeek[] = [
    { week: "Week 1", avgHoursSpent: 8.5, activeLearnersCount: Math.round(cohort.learnerCount * 0.95), completionsCount: 4, engagementScore: Math.min(100, baseScore + 22) },
    { week: "Week 2", avgHoursSpent: 7.8, activeLearnersCount: Math.round(cohort.learnerCount * 0.90), completionsCount: 3, engagementScore: Math.min(100, baseScore + 15) },
    { week: "Week 3", avgHoursSpent: 6.2, activeLearnersCount: Math.round(cohort.learnerCount * 0.82), completionsCount: 2, engagementScore: Math.min(100, baseScore + 8) },
    { week: "Week 4", avgHoursSpent: 5.1, activeLearnersCount: Math.round(cohort.learnerCount * 0.75), completionsCount: 2, engagementScore: Math.min(100, baseScore + 3) },
    { week: "Week 5", avgHoursSpent: 4.5, activeLearnersCount: Math.round(cohort.learnerCount * 0.68), completionsCount: 1, engagementScore: baseScore },
    { week: "Week 6", avgHoursSpent: cohort.weekOverWeekEngagement < -15 ? 2.5 : 4.8, activeLearnersCount: Math.round(cohort.learnerCount * (cohort.weekOverWeekEngagement < -15 ? 0.45 : 0.72)), completionsCount: cohort.weekOverWeekEngagement < -15 ? 0 : 2, engagementScore: Math.max(0, baseScore + cohort.weekOverWeekEngagement) },
  ];

  return { cohortId, cohortName: cohort.name, weeks };
}
