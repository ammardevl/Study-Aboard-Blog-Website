// A transparent, explainable scoring engine. No black box: every point
// awarded to a scholarship is traceable to a reason we can show the user.

const LEVEL_RANK = { Bachelor: 1, Master: 2, PhD: 3, Certificate: 2 };

function normalizeGPA(gpa, scale) {
  if (!gpa) return null;
  const n = Number(gpa);
  if (Number.isNaN(n)) return null;
  if (scale === '100') return (n / 100) * 4;
  if (scale === '10') return (n / 10) * 4;
  return n; // already on a 4.0 scale
}

export function scoreScholarship(scholarship, profile) {
  let score = 0;
  const reasons = [];
  const cautions = [];

  // --- Degree level match (max 25) ---
  if (profile.degreeLevel) {
    if (scholarship.level.includes(profile.degreeLevel)) {
      score += 25;
      reasons.push(`Funds ${profile.degreeLevel}'s degrees, matching your target level.`);
    } else {
      cautions.push(`Typically funds ${scholarship.level.join('/')}, not ${profile.degreeLevel}.`);
      score -= 10;
    }
  }

  // --- Destination match (max 25) ---
  if (profile.destination && profile.destination !== 'any') {
    if (scholarship.countrySlug === profile.destination) {
      score += 25;
      reasons.push(`Available in your preferred destination, ${scholarship.country}.`);
    } else if (scholarship.countrySlug === 'europe' && profile.destinationRegion === 'europe') {
      score += 12;
      reasons.push('Covers study across multiple European countries, including your region of interest.');
    } else {
      score -= 5;
    }
  } else {
    score += 8; // open to any destination — most flexible-friendly
  }

  // --- Field of study match (max 15) ---
  if (profile.field) {
    if (scholarship.fields.includes('Any')) {
      score += 12;
      reasons.push('Open to all fields of study, including yours.');
    } else if (
      scholarship.fields.some((f) => f.toLowerCase().includes(profile.field.toLowerCase()))
    ) {
      score += 15;
      reasons.push(`Directly supports your field: ${profile.field}.`);
    } else {
      cautions.push(`Focused on ${scholarship.fields.join(', ')} rather than ${profile.field}.`);
    }
  }

  // --- GPA match (max 15) ---
  const gpa4 = normalizeGPA(profile.gpa, profile.gpaScale);
  if (gpa4 !== null && scholarship.minGPA) {
    if (gpa4 >= scholarship.minGPA) {
      score += 15;
      reasons.push(`Your academic record clears the typical competitive threshold (~${scholarship.minGPA.toFixed(1)}/4.0).`);
    } else if (gpa4 >= scholarship.minGPA - 0.3) {
      score += 5;
      cautions.push('Your GPA is slightly below the typical competitive range — a strong personal statement can help.');
    } else {
      cautions.push('Your GPA is meaningfully below the typical competitive range for this award.');
      score -= 10;
    }
  }

  // --- English proficiency (max 10) ---
  if (profile.english === 'yes') {
    score += 10;
    reasons.push('You already meet common English test expectations for this destination.');
  } else if (profile.english === 'planning') {
    score += 4;
    cautions.push('You will need to complete an English proficiency test before applying.');
  }

  // --- Funding / budget fit (max 15) ---
  if (profile.budget === 'need-full') {
    if (scholarship.fundingType === 'Full') {
      score += 15;
      reasons.push('Fully funded — covers tuition and living costs, matching your budget needs.');
    } else {
      cautions.push('Only partial funding — you would need to cover the remaining costs.');
      score -= 12;
    }
  } else if (profile.budget === 'partial-ok') {
    score += scholarship.fundingType === 'Full' ? 10 : 6;
  } else {
    score += 6;
  }

  // --- Work experience bonus (max 10) ---
  const exp = Number(profile.workExperience) || 0;
  const leadershipAwards = ['chevening', 'rhodes', 'knight-hennessy', 'rotary-peace'];
  if (leadershipAwards.includes(scholarship.id)) {
    if (exp >= 2) {
      score += 10;
      reasons.push('Your work experience aligns with this award\'s leadership/professional-experience expectations.');
    } else {
      cautions.push('This award favors candidates with 2+ years of relevant work or leadership experience.');
    }
  }

  // --- Nationality note (informational only, not scored) ---
  if (
    profile.residence &&
    typeof scholarship.eligibleNationalities === 'string' &&
    /developing|Commonwealth|Indo-Pacific|Pacific|partner countr/i.test(scholarship.eligibleNationalities)
  ) {
    cautions.push('Eligibility may be restricted to specific nationalities or partner countries — verify on the official site.');
  }

  score = Math.max(0, Math.min(100, Math.round(score)));

  return { scholarship, score, reasons, cautions };
}

export function recommendScholarships(allScholarships, profile, limit = 8) {
  const scored = allScholarships.map((s) => scoreScholarship(s, profile));
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).filter((r) => r.score > 0);
}
