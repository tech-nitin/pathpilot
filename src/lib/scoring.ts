export function evaluateInternship(data: {
  stipend: number;
  learning: number;
  interest: number;
  companyType: string;
  workMode: string;
}) {
  let stipendScore = 0;

  if (data.stipend >= 30000)
    stipendScore = 20;

  else if (data.stipend >= 15000)
    stipendScore = 15;

  else
    stipendScore = 10;

  const companyScoreMap = {
    Startup: 8,
    "Mid-size": 9,
    MNC: 10,
  };

  const workModeMap = {
    Remote: 10,
    Hybrid: 9,
    Onsite: 8,
  };

  const total =
    data.learning * 3 +
    data.interest * 3 +
    stipendScore +
    (companyScoreMap[
      data.companyType as keyof typeof companyScoreMap
    ] || 0) +
    (workModeMap[
      data.workMode as keyof typeof workModeMap
    ] || 0);

  let verdict = "";

  if (total >= 85)
    verdict = "Highly Recommended";

  else if (total >= 70)
    verdict = "Recommended";

  else if (total >= 50)
    verdict = "Consider Carefully";

  else
    verdict = "Avoid";

  return {
  score: total,
  verdict,

  pros: [
    "Strong learning opportunity",
    "Good interest alignment",
    "Competitive stipend",
  ],

  cons:
    total > 80
      ? ["High weekly commitment possible"]
      : ["Needs further evaluation"],

  action:
    total >= 85
      ? "Accept this internship"
      : total >= 70
      ? "Shortlist this internship"
      : "Explore other opportunities",

  nextSteps: [
    "Set learning goals",
    "Prepare for interviews",
    "Understand role expectations",
  ],
};
}