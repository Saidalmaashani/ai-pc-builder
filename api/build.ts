import type { VercelRequest, VercelResponse } from '@vercel/node';
import { searchBuilds } from '../src/services/searchService';

type Purpose = 'gaming' | 'office' | 'content-creation' | 'ai-ml' | 'budget' | 'high-end';
type Algorithm = 'BFS' | 'DFS' | 'UCS' | 'A*';

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { budget, purpose, algorithm } = req.body;
  if (budget === undefined || purpose === undefined || algorithm === undefined) {
    return res.status(400).json({ error: 'Missing required parameters' });
  }

  const numericBudget = typeof budget === 'string' ? Number(budget) : budget;
  if (Number.isNaN(numericBudget)) {
    return res.status(400).json({ error: 'Budget must be a number' });
  }

  try {
    const results = searchBuilds(numericBudget, purpose as Purpose, algorithm as Algorithm);
    return res.status(200).json(results);
  } catch (error) {
    console.error('Search error:', error);
    return res.status(500).json({ error: 'Internal server error during search' });
  }
}
