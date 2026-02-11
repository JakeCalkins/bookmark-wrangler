// Predefined categories the AI picks from when tagging bookmarks

export const GUIDED_TAXONOMY: Record<string, string[]> = {
  'Technology': ['Programming', 'Web Dev', 'Mobile', 'DevOps', 'Cybersecurity', 'Networking', 'Hardware', 'Open Source', 'Databases', 'Cloud', 'Linux', 'Software', 'CLI Tools', 'Documentation', 'APIs', 'Self Hosting'],
  'AI': ['LLMs', 'Chatbots', 'Machine Learning', 'Prompts', 'Local Models', 'Research', 'Ethics'],
  'Design': ['UI', 'UX', 'Graphics', 'Typography', 'Accessibility', 'CSS', 'Inspiration', 'Portfolios', 'Color', 'Layout'],
  'Careers': ['Job Hunting', 'Interviewing', 'Resumes', 'Networking', 'Referrals', 'Freelancing', 'Remote Work'],
  'Business': ['Startups', 'Marketing', 'Management', 'Strategy'],
  'Finance': ['Investing', 'Banking', 'Budgeting', 'Taxes', 'Retirement', 'Real Estate', 'Crypto', 'Insurance', 'FIRE'],
  'Science': ['Physics', 'Biology', 'Chemistry', 'Space', 'Environment', 'Math', 'Research', 'Astronomy'],
  'Health': ['Fitness', 'Nutrition', 'Mental Health', 'Medicine', 'Wellness', 'Biohacking', 'Mindfulness', 'Supplements', 'Vision'],
  'Sports': ['Baseball', 'Football', 'Fantasy', 'Running', 'Rowing', 'Swimming'],
  'Cycling': ['Bikes', 'Components', 'Routes', 'Bikepacking', 'Maintenance', 'Gravel', 'Gear'],
  'Music': ['Instruments', 'Production', 'Theory', 'Listening', 'Guitar', 'Bass', 'Drums', 'Gear', 'Concerts', 'Reviews'],
  'Food': ['Recipes', 'Restaurants', 'Cooking', 'Baking', 'Drinks', 'Meal Prep'],
  'Travel': ['Destinations', 'Planning', 'Guides', 'Packing', 'Culture', 'One Bag'],
  'Gaming': ['PC', 'Console', 'Board Games', 'Puzzles', 'Retro'],
  'News': ['Politics', 'World', 'Opinion', 'Local', 'Journalism'],
  'Media': ['Podcasts', 'Video', 'Books', 'Film', 'TV', 'Streaming', 'Music Apps'],
  'Education': ['Courses', 'Tutorials', 'Reference', 'Languages', 'Academic', 'Challenges'],
  'Shopping': ['Clothing', 'Electronics', 'Home Goods', 'Outdoor Gear', 'Deals', 'Reviews'],
  'Privacy': ['Tools', 'Guides', 'VPN', 'Email', 'Browsers', 'Data', 'Ad Blocking', 'Encryption'],
  'Security': ['Passwords', 'Firewalls', 'DNS', 'Hardening', 'OSINT'],
  'Pets': ['Dogs', 'Cats', 'Training', 'Care', 'Behavior'],
  'Home': ['Decor', 'Organization', 'DIY', 'Garden', 'Cleaning', 'Smart Home', 'Repairs'],
  'Automotive': ['Cars', 'Maintenance', 'Electric', 'Self Driving'],
  'Photography': ['Cameras', 'Editing', 'Analog', 'Scanning'],
  'Outdoors': ['Hiking', 'Camping', 'Nature', 'Trail Maps'],
  'Entertainment': ['Humor', 'Social Media', 'Events', 'Comics', 'Trivia'],
  'Productivity': ['Apps', 'Workflow', 'Notes', 'Automation', 'Cool Tools'],
  'Writing': ['Blogging', 'Technical', 'Creative'],
  'Art': ['Visual', 'Museums', 'Illustration'],
  'Government': ['Policy', 'Regulations', 'Services'],
  'Fashion': ['Style', 'Accessories', 'Menswear'],
  'Personal': ['Lifestyle', 'Self Care', 'Grooming', 'Routines', 'Minimalism'],
  'Mycology': ['Cultivation', 'Identification', 'Psychedelics'],
};

// All top-level category names (used as enum constraint in JSON schema)
export const CATEGORY_NAMES = Object.keys(GUIDED_TAXONOMY);

export function formatTaxonomyForPrompt(): string {
  return Object.entries(GUIDED_TAXONOMY)
    .map(([cat, subs]) => `${cat}: ${subs.join(', ')}`)
    .join('\n');
}
