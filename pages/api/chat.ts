// pages/api/chat.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { retrieveContext, buildSystemPrompt } from '../../lib/rag-engine';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { messages, apiKey, provider = 'openai' } = req.body;

  if (!apiKey) {
    return res.status(400).json({ error: 'API key is required. Please add your API key in the settings panel.' });
  }

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'Messages array is required.' });
  }

  const lastUserMessage = [...messages].reverse().find((m: { role: string }) => m.role === 'user');
  if (!lastUserMessage) {
    return res.status(400).json({ error: 'No user message found.' });
  }

  // RAG retrieval
  const ctx = retrieveContext(lastUserMessage.content, 4);
  const systemPrompt = buildSystemPrompt(ctx);

  try {
    if (provider === 'groq') {
      return await handleGroq(req, res, messages, systemPrompt, apiKey, ctx);
    } else {
      return await handleOpenAI(req, res, messages, systemPrompt, apiKey, ctx);
    }
  } catch (err: unknown) {
    const error = err as Error & { status?: number; response?: { data?: unknown } };
    console.error('LLM API error:', error);

    if (error?.status === 401) {
      return res.status(401).json({ error: 'Invalid API key. Please check your key and try again.' });
    }
    if (error?.status === 429) {
      return res.status(429).json({ error: 'Rate limit exceeded. Please wait a moment and try again.' });
    }
    return res.status(500).json({
      error: error?.message || 'An error occurred while processing your request.',
    });
  }
}

async function handleOpenAI(
  req: NextApiRequest,
  res: NextApiResponse,
  messages: { role: string; content: string }[],
  systemPrompt: string,
  apiKey: string,
  ctx: ReturnType<typeof retrieveContext>
) {
  const { OpenAI } = await import('openai');
  const openai = new OpenAI({ apiKey });

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: systemPrompt },
      ...messages.map((m: { role: string; content: string }) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
    ],
    max_tokens: 1200,
    temperature: 0.7,
  });

  const answer = completion.choices[0]?.message?.content || 'No response generated.';

  return res.status(200).json({
    answer,
    sources: ctx.chunks.map(c => ({
      title: c.doc.title,
      field: c.doc.field,
      score: Math.round(c.score * 100) / 100,
    })),
    retrievedCount: ctx.chunks.length,
    provider: 'openai',
    model: 'gpt-4o-mini',
  });
}

async function handleGroq(
  req: NextApiRequest,
  res: NextApiResponse,
  messages: { role: string; content: string }[],
  systemPrompt: string,
  apiKey: string,
  ctx: ReturnType<typeof retrieveContext>
) {
  const Groq = (await import('groq-sdk')).default;
  const groq = new Groq({ apiKey });

  const completion = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [
      { role: 'system', content: systemPrompt },
      ...messages.map((m: { role: string; content: string }) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
    ],
    max_tokens: 1200,
    temperature: 0.7,
  });

  const answer = completion.choices[0]?.message?.content || 'No response generated.';

  return res.status(200).json({
    answer,
    sources: ctx.chunks.map(c => ({
      title: c.doc.title,
      field: c.doc.field,
      score: Math.round(c.score * 100) / 100,
    })),
    retrievedCount: ctx.chunks.length,
    provider: 'groq',
    model: 'llama-3.3-70b-versatile',
  });
}
