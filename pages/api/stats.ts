// pages/api/stats.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { getKnowledgeBaseStats } from '../../lib/rag-engine';
import { KNOWLEDGE_BASE } from '../../lib/knowledge-base';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const stats = getKnowledgeBaseStats();
  const docList = KNOWLEDGE_BASE.map(d => ({
    id: d.id,
    title: d.title,
    field: d.field,
    keywords: d.keywords,
    wordCount: d.content.split(/\s+/).length,
  }));

  return res.status(200).json({ ...stats, documents: docList });
}
