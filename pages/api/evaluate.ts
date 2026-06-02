// pages/api/evaluate.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { evaluateRetrieval, getKnowledgeBaseStats } from '../../lib/rag-engine';

const EVAL_QUERIES = [
  'How does machine learning work?',
  'What is quantum entanglement?',
  'Explain the human immune system',
  'What caused World War II?',
  'How does blockchain work?',
  'What is behavioral economics?',
  'Explain DNA and genetics',
  'What is the Maillard reaction?',
  'How do neural networks learn?',
  'What is the greenhouse effect?',
  'Explain utilitarianism and deontology',
  'How does memory work in the brain?',
  'What is the space race?',
  'Explain general relativity',
  'What is the CRISPR technology?',
];

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const results = EVAL_QUERIES.map(q => evaluateRetrieval(q));
    const stats = getKnowledgeBaseStats();

    const avgTopScore = results.reduce((a, b) => a + b.topScore, 0) / results.length;
    const avgCoverage = results.reduce((a, b) => a + b.contextCoverage, 0) / results.length;
    const avgLatency = results.reduce((a, b) => a + b.retrievalLatencyMs, 0) / results.length;

    // Compute precision@k (relevant if score > 0.05)
    const precisionAtK = results.map(r => {
      const relevant = r.retrievedDocs.filter((_, i) =>
        (r as EvalWithScores).topScore > 0.05
      ).length;
      return relevant / Math.max(r.retrievedDocs.length, 1);
    });
    const avgPrecision = precisionAtK.reduce((a, b) => a + b, 0) / precisionAtK.length;

    return res.status(200).json({
      summary: {
        totalDocuments: stats.totalDocuments,
        totalWords: stats.totalWords,
        avgRetrievalScore: Math.round(avgTopScore * 1000) / 1000,
        avgContextCoverage: Math.round(avgCoverage * 1000) / 1000,
        avgLatencyMs: Math.round(avgLatency),
        avgPrecisionAtK: Math.round(avgPrecision * 1000) / 1000,
        queriesEvaluated: results.length,
      },
      fieldDistribution: stats.fields,
      queryResults: results.map(r => ({
        query: r.query,
        topScore: Math.round(r.topScore * 1000) / 1000,
        coverage: Math.round(r.contextCoverage * 1000) / 1000,
        latencyMs: r.retrievalLatencyMs,
        retrievedFields: r.retrievedFields,
        retrievedDocs: r.retrievedDocs,
      })),
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Evaluation failed' });
  }
}

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface EvalWithScores {
  topScore: number;
}
