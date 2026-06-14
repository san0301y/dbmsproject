const SCORING_RULES = [
  { keyword: ['published', 'journal'], points: 15, description: 'Publication in journal' },
  { keyword: ['conference', 'seminar'], points: 10, description: 'Conference/Seminar participation' },
  { keyword: ['award', 'recognition'], points: 20, description: 'Award/Recognition received' },
  { keyword: ['innovation', 'new'], points: 15, description: 'Innovation/New initiative' },
  { keyword: ['student', 'feedback'], points: 10, description: 'Student feedback/engagement' },
  { keyword: ['international'], points: 10, description: 'International exposure' },
  { keyword: ['patent'], points: 25, description: 'Patent filed/granted' },
  { keyword: ['workshop', 'training'], points: 8, description: 'Workshop/Training conducted' },
  { keyword: ['book', 'chapter'], points: 12, description: 'Book/Chapter published' },
  { keyword: ['grant', 'funding'], points: 18, description: 'Grant/Funding received' },
  { keyword: ['community', 'service'], points: 7, description: 'Community service' },
  { keyword: ['research'], points: 12, description: 'Research activity' },
  { keyword: ['project'], points: 10, description: 'Project completed' },
  { keyword: ['mentor', 'guidance'], points: 8, description: 'Student mentorship' }
];

const BASE_SCORE = 70;

function calculateScore(evidence, comments) {
  const text = ((evidence || '') + ' ' + (comments || '')).toLowerCase();

  if (!text.trim()) return 0;

  let score = BASE_SCORE;

  SCORING_RULES.forEach(rule => {
    const hasKeyword = rule.keyword.some(keyword => text.includes(keyword));
    if (hasKeyword) {
      score += rule.points;
    }
  });

  return Math.min(score, 100);
}

module.exports = { SCORING_RULES, BASE_SCORE, calculateScore };
