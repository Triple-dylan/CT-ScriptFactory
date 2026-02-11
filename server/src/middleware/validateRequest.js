const VALID_LENGTHS = [15, 30, 60, 90];
const VALID_CATEGORIES = ['Business Acquisition', 'Mindset', 'Finance', 'Case Studies'];
const VALID_HOOK_STYLES = ['Curiosity', 'Bold Claim', 'Storytelling', 'Controversial'];
const VALID_TONES = ['Educational', 'Motivational', 'Provocative', 'Casual'];

export default function validateRequest(req, res, next) {
  const { length, category, topic, hookStyle, tone } = req.body;

  const errors = [];

  const numLength = parseInt(length, 10);
  if (!numLength || !VALID_LENGTHS.includes(numLength)) {
    errors.push(`length must be one of: ${VALID_LENGTHS.join(', ')}`);
  }

  if (!category || !VALID_CATEGORIES.includes(category)) {
    errors.push(`category must be one of: ${VALID_CATEGORIES.join(', ')}`);
  }

  if (!topic || typeof topic !== 'string' || !topic.trim()) {
    errors.push('topic is required and must be a non-empty string');
  } else if (topic.length > 500) {
    errors.push('topic must be 500 characters or less');
  }

  if (hookStyle && !VALID_HOOK_STYLES.includes(hookStyle)) {
    errors.push(`hookStyle must be one of: ${VALID_HOOK_STYLES.join(', ')}`);
  }

  if (tone && !VALID_TONES.includes(tone)) {
    errors.push(`tone must be one of: ${VALID_TONES.join(', ')}`);
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  req.body.length = numLength;
  req.body.hookStyle = hookStyle || 'Curiosity';
  req.body.tone = tone || 'Educational';
  req.body.topic = topic.trim();

  next();
}
