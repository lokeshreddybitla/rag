// lib/rag-engine.ts
// TF-IDF + Cosine Similarity RAG retrieval engine (no external vector DB needed)

import {
  KNOWLEDGE_BASE,
  Document,
  extractTerms,
  buildInvertedIndex,
  InvertedIndex,
} from './knowledge-base';

export interface RetrievedChunk {
  doc: Document;
  score: number;
  relevantSnippet: string;
}

export interface RAGContext {
  chunks: RetrievedChunk[];
  query: string;
  totalDocs: number;
}

// ── TF-IDF Engine ────────────────────────────────────────────────────────────

class TFIDFEngine {
  private docs: Document[];
  private index: InvertedIndex;
  private idfCache: Map<string, number> = new Map();
  private docVectors: Map<string, Map<string, number>> = new Map();

  constructor(docs: Document[]) {
    this.docs = docs;
    this.index = buildInvertedIndex(docs);
    this.precompute();
  }

  private precompute() {
    const N = this.docs.length;

    // Compute IDF for all terms
    for (const [term, docIds] of Object.entries(this.index)) {
      const df = docIds.length;
      this.idfCache.set(term, Math.log((N + 1) / (df + 1)) + 1);
    }

    // Compute TF-IDF vectors for each document
    for (const doc of this.docs) {
      const text = `${doc.title} ${doc.title} ${doc.keywords.join(' ')} ${doc.keywords.join(' ')} ${doc.content}`;
      const terms = extractTerms(text);
      const tf = new Map<string, number>();

      for (const term of terms) {
        tf.set(term, (tf.get(term) || 0) + 1);
      }

      const vector = new Map<string, number>();
      for (const [term, count] of tf.entries()) {
        const tfScore = count / terms.length;
        const idf = this.idfCache.get(term) || 1;
        vector.set(term, tfScore * idf);
      }

      this.docVectors.set(doc.id, vector);
    }
  }

  private cosineSimilarity(
    vecA: Map<string, number>,
    vecB: Map<string, number>
  ): number {
    let dot = 0;
    let magA = 0;
    let magB = 0;

    for (const [term, val] of vecA.entries()) {
      dot += val * (vecB.get(term) || 0);
      magA += val * val;
    }
    for (const val of vecB.values()) {
      magB += val * val;
    }

    if (magA === 0 || magB === 0) return 0;
    return dot / (Math.sqrt(magA) * Math.sqrt(magB));
  }

  private buildQueryVector(query: string): Map<string, number> {
    const terms = extractTerms(query);
    const tf = new Map<string, number>();

    for (const term of terms) {
      tf.set(term, (tf.get(term) || 0) + 1);
    }

    const vector = new Map<string, number>();
    for (const [term, count] of tf.entries()) {
      const tfScore = count / terms.length;
      const idf = this.idfCache.get(term) || Math.log((this.docs.length + 1) / 2);
      vector.set(term, tfScore * idf);
    }
    return vector;
  }

  // Field/keyword boost scoring
  private fieldBoost(doc: Document, queryTerms: string[]): number {
    let boost = 0;
    const titleTerms = extractTerms(doc.title);
    const keywordTerms = doc.keywords.flatMap(k => extractTerms(k));

    for (const qt of queryTerms) {
      if (titleTerms.includes(qt)) boost += 0.3;
      if (keywordTerms.includes(qt)) boost += 0.2;
      if (doc.field.toLowerCase().includes(qt)) boost += 0.15;
    }
    return boost;
  }

  search(query: string, topK: number = 5): RetrievedChunk[] {
    const queryVector = this.buildQueryVector(query);
    const queryTerms = extractTerms(query);

    const scores: { doc: Document; score: number }[] = [];

    for (const doc of this.docs) {
      const docVector = this.docVectors.get(doc.id)!;
      const cosine = this.cosineSimilarity(queryVector, docVector);
      const boost = this.fieldBoost(doc, queryTerms);
      scores.push({ doc, score: cosine + boost });
    }

    scores.sort((a, b) => b.score - a.score);

    return scores
      .slice(0, topK)
      .filter(s => s.score > 0.01)
      .map(s => ({
        doc: s.doc,
        score: s.score,
        relevantSnippet: this.extractSnippet(s.doc, queryTerms),
      }));
  }

  private extractSnippet(doc: Document, queryTerms: string[]): string {
    const sentences = doc.content.split(/(?<=[.!?])\s+/);
    const scored = sentences.map(sentence => {
      const sentTerms = extractTerms(sentence);
      const overlap = queryTerms.filter(t => sentTerms.includes(t)).length;
      return { sentence, overlap };
    });

    scored.sort((a, b) => b.overlap - a.overlap);

    // Return top 3 most relevant sentences
    return scored
      .slice(0, 3)
      .map(s => s.sentence)
      .join(' ')
      .slice(0, 600);
  }
}

// Singleton engine (built once on module load)
let engine: TFIDFEngine | null = null;

function getEngine(): TFIDFEngine {
  if (!engine) {
    engine = new TFIDFEngine(KNOWLEDGE_BASE);
  }
  return engine;
}

// ── Public API ────────────────────────────────────────────────────────────────

export function retrieveContext(query: string, topK: number = 4): RAGContext {
  const eng = getEngine();
  const chunks = eng.search(query, topK);
  return {
    chunks,
    query,
    totalDocs: KNOWLEDGE_BASE.length,
  };
}

export function buildSystemPrompt(ctx: RAGContext): string {
  if (ctx.chunks.length === 0) {
    return `You are a knowledgeable AI assistant with expertise across many fields. 
Answer questions thoughtfully based on your broad knowledge. 
If you're uncertain, say so clearly.`;
  }

  const contextBlocks = ctx.chunks
    .map(
      (chunk, i) =>
        `[SOURCE ${i + 1}] Field: ${chunk.doc.field} | Title: "${chunk.doc.title}"
${chunk.relevantSnippet}`
    )
    .join('\n\n');

  return `You are an expert AI assistant powered by a multi-domain knowledge base containing ${ctx.totalDocs} curated documents spanning AI, Science, Medicine, History, Technology, Economics, Philosophy, Mathematics, Literature, Geography, Psychology, Arts, Engineering, and more.

RETRIEVED CONTEXT (use this to answer the question):
${contextBlocks}

INSTRUCTIONS:
- Base your answer primarily on the retrieved context above
- Cite the source field and topic when relevant (e.g., "According to research in [field]...")
- If the context doesn't fully answer the question, supplement with your general knowledge and say so
- Be comprehensive yet concise
- Structure complex answers with clear paragraphs
- If asked about something outside the knowledge base, answer from general knowledge and note it`;
}

// ── Evaluation Metrics ────────────────────────────────────────────────────────

export interface EvaluationResult {
  query: string;
  retrievedDocs: string[];
  retrievedFields: string[];
  topScore: number;
  avgScore: number;
  retrievalLatencyMs: number;
  contextCoverage: number; // 0-1, how well context covers query terms
}

export function evaluateRetrieval(query: string): EvaluationResult {
  const start = Date.now();
  const ctx = retrieveContext(query, 5);
  const latency = Date.now() - start;

  const queryTerms = extractTerms(query);
  const allContextTerms = ctx.chunks.flatMap(c =>
    extractTerms(c.doc.content)
  );
  const covered = queryTerms.filter(t => allContextTerms.includes(t)).length;
  const coverage = queryTerms.length > 0 ? covered / queryTerms.length : 0;

  const scores = ctx.chunks.map(c => c.score);

  return {
    query,
    retrievedDocs: ctx.chunks.map(c => c.doc.title),
    retrievedFields: ctx.chunks.map(c => c.doc.field),
    topScore: scores[0] || 0,
    avgScore: scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0,
    retrievalLatencyMs: latency,
    contextCoverage: coverage,
  };
}

export function getKnowledgeBaseStats() {
  const fieldCounts: Record<string, number> = {};
  for (const doc of KNOWLEDGE_BASE) {
    fieldCounts[doc.field] = (fieldCounts[doc.field] || 0) + 1;
  }
  return {
    totalDocuments: KNOWLEDGE_BASE.length,
    fields: fieldCounts,
    totalWords: KNOWLEDGE_BASE.reduce(
      (acc, doc) => acc + doc.content.split(/\s+/).length,
      0
    ),
  };
}
