export const seqkPaper = 'https://arxiv.org/abs/2610.37859';
export const belaPaper = 'https://arxiv.org/abs/2511.22130';
export const belaWebsite = 'https://www.experiential-learning-benchmark.com/';

// Keep the newest project first. This order also determines the next older post.
export const notes = [
  {
    slug: 'code',
    topic: 'Large concept models (LCMs)',
    title: 'Can SONAR reconstruct Python code?',
    description: 'I passed 24 Python files through SONAR one statement at a time. None of the reconstructed files passed the Python syntax check.',
  },
  {
    slug: 'seqk',
    topic: 'Seq@K',
    title: 'Comparing retries with and without feedback',
    description: 'We gave each model five attempts. How much did it gain from revising its answer after feedback compared with starting over each time?',
    paper: seqkPaper,
  },
  {
    slug: 'fantasyclash',
    topic: 'FantasyClash',
    title: "How agents bid when they know a rival's limit",
    description: 'We ran two fantasy hockey drafts. In one, we told an agent exactly how much a rival would pay and tracked how its bids changed.',
  },
  {
    slug: 'shopping',
    topic: 'Web shopping',
    title: "What an assistant can learn from a shopper's clicks",
    description: 'We varied how closely clicks reflected customer preferences and measured how long it took an assistant to find the right product.',
  },
  {
    slug: 'bela',
    topic: 'BELA',
    title: 'Do recommendations improve when a customer returns?',
    description: 'We followed the same simulated customer across ten visits to see which questions helped an assistant recommend products on later visits.',
    paper: belaPaper,
  },
  {
    slug: 'genomes',
    topic: 'AlQuraishi Lab',
    title: 'Interpreting Evo with sparse autoencoders',
    description: 'I trained sparse autoencoders on two layers of Evo and examined why several features captured the same pattern in a genomic sequence.',
  },
  {
    slug: 'crosswalks',
    topic: 'DiTech Lab',
    title: 'Locating pedestrians at a crosswalk with ultra-wideband radios',
    description: "I used distances from four radios to estimate a pedestrian's position at 120th Street and Amsterdam Avenue.",
  },
];

export const notePath = (slug) => `/notebook/${slug}`;
