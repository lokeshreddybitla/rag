// pages/index.tsx
import { useState, useRef, useEffect, useCallback } from 'react';
import Head from 'next/head';

// ── Types ─────────────────────────────────────────────────────────────────────
interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: Source[];
  provider?: string;
  model?: string;
  timestamp: number;
  isLoading?: boolean;
}

interface Source {
  title: string;
  field: string;
  score: number;
}

interface Settings {
  openaiKey: string;
  groqKey: string;
  provider: 'openai' | 'groq';
}

interface EvalData {
  summary: {
    totalDocuments: number;
    totalWords: number;
    avgRetrievalScore: number;
    avgContextCoverage: number;
    avgLatencyMs: number;
    avgPrecisionAtK: number;
    queriesEvaluated: number;
  };
  fieldDistribution: Record<string, number>;
  queryResults: {
    query: string;
    topScore: number;
    coverage: number;
    latencyMs: number;
    retrievedFields: string[];
    retrievedDocs: string[];
  }[];
}

// ── Field color map ───────────────────────────────────────────────────────────
const FIELD_COLORS: Record<string, string> = {
  'Artificial Intelligence': '#6c63ff',
  'Physics': '#38bdf8',
  'Biology': '#34d399',
  'Environmental Science': '#4ade80',
  'Medicine': '#f472b6',
  'Technology': '#fb923c',
  'History': '#fbbf24',
  'Economics': '#a78bfa',
  'Philosophy': '#c084fc',
  'Mathematics': '#60a5fa',
  'Literature': '#f59e0b',
  'Geography': '#2dd4bf',
  'Psychology': '#e879f9',
  'Arts': '#f9a8d4',
  'Engineering': '#94a3b8',
  'Astronomy': '#818cf8',
  'Health': '#86efac',
  'Sociology': '#fca5a5',
  'Business': '#fdba74',
  'Finance': '#67e8f9',
  'Architecture': '#d9f99d',
  'Sports Science': '#fde68a',
  'Linguistics': '#c4b5fd',
  'Food & Cooking': '#fecdd3',
  'Education': '#a5f3fc',
  'Law': '#fef08a',
  'Religion': '#ddd6fe',
  'Computer Science': '#7dd3fc',
};

function fieldColor(field: string): string {
  return FIELD_COLORS[field] || '#9ba3b8';
}

// ── Simple markdown renderer ──────────────────────────────────────────────────
function renderMarkdown(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code>$1</code>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br/>');
}

// ── Components ────────────────────────────────────────────────────────────────

function TypingDots() {
  return (
    <span style={{ display: 'inline-flex', gap: 4, alignItems: 'center', padding: '4px 0' }}>
      {[0, 1, 2].map(i => (
        <span key={i} style={{
          width: 7, height: 7, borderRadius: '50%',
          background: 'var(--accent)',
          animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
          display: 'inline-block',
        }} />
      ))}
    </span>
  );
}

function SourceBadge({ source }: { source: Source }) {
  const color = fieldColor(source.field);
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '3px 10px', borderRadius: 20,
      background: `${color}15`,
      border: `1px solid ${color}40`,
      color: color, fontSize: 11, fontWeight: 500,
      cursor: 'default',
      transition: 'all 0.2s',
    }}
      title={`${source.title} (relevance: ${(source.score * 100).toFixed(0)}%)`}
    >
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: color, flexShrink: 0 }} />
      {source.field}
      <span style={{ opacity: 0.6, fontSize: 10 }}>
        {(source.score * 100).toFixed(0)}%
      </span>
    </span>
  );
}

function ChatMessage({ msg }: { msg: Message }) {
  const isUser = msg.role === 'user';
  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      alignItems: isUser ? 'flex-end' : 'flex-start',
      animation: 'fadeUp 0.3s ease',
      marginBottom: 20,
    }}>
      {/* Label */}
      <div style={{
        fontSize: 11, color: 'var(--text3)', marginBottom: 5,
        display: 'flex', gap: 8, alignItems: 'center',
        flexDirection: isUser ? 'row-reverse' : 'row',
      }}>
        <span style={{
          width: 22, height: 22, borderRadius: '50%',
          background: isUser ? 'var(--accent)' : 'var(--bg3)',
          border: isUser ? 'none' : '1px solid var(--border2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 11,
        }}>
          {isUser ? '👤' : '🤖'}
        </span>
        <span>{isUser ? 'You' : 'RAG Assistant'}</span>
        {msg.model && (
          <span style={{
            padding: '1px 7px', borderRadius: 20,
            background: 'var(--bg3)', border: '1px solid var(--border)',
            fontSize: 10, color: 'var(--text3)',
          }}>{msg.model}</span>
        )}
        <span style={{ fontSize: 10 }}>
          {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>

      {/* Bubble */}
      <div style={{
        maxWidth: '78%',
        padding: '14px 18px',
        borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
        background: isUser
          ? 'linear-gradient(135deg, var(--accent) 0%, #8b5cf6 100%)'
          : 'var(--bg3)',
        border: isUser ? 'none' : '1px solid var(--border)',
        boxShadow: isUser ? '0 4px 20px rgba(108,99,255,0.3)' : 'var(--shadow)',
        color: isUser ? '#fff' : 'var(--text)',
        lineHeight: 1.65,
        fontSize: 14.5,
      }}>
        {msg.isLoading ? (
          <TypingDots />
        ) : (
          <div
            className="chat-content"
            dangerouslySetInnerHTML={{
              __html: `<p>${renderMarkdown(msg.content)}</p>`,
            }}
          />
        )}
      </div>

      {/* Sources */}
      {msg.sources && msg.sources.length > 0 && (
        <div style={{
          marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 5,
          maxWidth: '78%',
        }}>
          <span style={{ fontSize: 10, color: 'var(--text3)', alignSelf: 'center', marginRight: 2 }}>
            📚 Sources:
          </span>
          {msg.sources.map((s, i) => <SourceBadge key={i} source={s} />)}
        </div>
      )}
    </div>
  );
}

function SettingsPanel({
  settings, onChange, onClose,
}: {
  settings: Settings;
  onChange: (s: Settings) => void;
  onClose: () => void;
}) {
  const [local, setLocal] = useState(settings);

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '10px 14px',
    background: 'var(--bg)', border: '1px solid var(--border2)',
    borderRadius: 8, color: 'var(--text)', fontSize: 13,
    fontFamily: "'JetBrains Mono', monospace",
    outline: 'none', transition: 'border-color 0.2s',
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={{
        background: 'var(--bg2)', border: '1px solid var(--border)',
        borderRadius: var_radius_lg(), padding: 32, width: 480,
        boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
        animation: 'fadeUp 0.25s ease',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 style={{ fontSize: 18, fontWeight: 600 }}>⚙️ Settings</h2>
          <button onClick={onClose} style={{
            background: 'none', border: 'none', color: 'var(--text3)',
            cursor: 'pointer', fontSize: 20, lineHeight: 1,
          }}>×</button>
        </div>

        {/* Provider toggle */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontSize: 12, color: 'var(--text2)', display: 'block', marginBottom: 8, fontWeight: 500 }}>
            LLM PROVIDER
          </label>
          <div style={{ display: 'flex', gap: 8 }}>
            {(['openai', 'groq'] as const).map(p => (
              <button key={p} onClick={() => setLocal(prev => ({ ...prev, provider: p }))}
                style={{
                  flex: 1, padding: '10px', borderRadius: 8,
                  border: `1px solid ${local.provider === p ? 'var(--accent)' : 'var(--border)'}`,
                  background: local.provider === p ? 'rgba(108,99,255,0.15)' : 'var(--bg)',
                  color: local.provider === p ? 'var(--accent2)' : 'var(--text2)',
                  cursor: 'pointer', fontSize: 13, fontWeight: 500,
                  transition: 'all 0.2s',
                }}>
                {p === 'openai' ? '🟢 OpenAI' : '⚡ Groq'}
              </button>
            ))}
          </div>
          <p style={{ fontSize: 11, color: 'var(--text3)', marginTop: 6 }}>
            {local.provider === 'openai'
              ? 'Uses gpt-4o-mini — reliable, high quality'
              : 'Uses llama-3.3-70b-versatile — ultra-fast inference'}
          </p>
        </div>

        {/* OpenAI Key */}
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 12, color: 'var(--text2)', display: 'block', marginBottom: 6, fontWeight: 500 }}>
            OPENAI API KEY
          </label>
          <input
            type="password"
            placeholder="sk-..."
            value={local.openaiKey}
            onChange={e => setLocal(prev => ({ ...prev, openaiKey: e.target.value }))}
            style={inputStyle}
          />
          <p style={{ fontSize: 11, color: 'var(--text3)', marginTop: 4 }}>
            Get yours at{' '}
            <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer"
              style={{ color: 'var(--accent2)' }}>
              platform.openai.com
            </a>
          </p>
        </div>

        {/* Groq Key */}
        <div style={{ marginBottom: 28 }}>
          <label style={{ fontSize: 12, color: 'var(--text2)', display: 'block', marginBottom: 6, fontWeight: 500 }}>
            GROQ API KEY
          </label>
          <input
            type="password"
            placeholder="gsk_..."
            value={local.groqKey}
            onChange={e => setLocal(prev => ({ ...prev, groqKey: e.target.value }))}
            style={inputStyle}
          />
          <p style={{ fontSize: 11, color: 'var(--text3)', marginTop: 4 }}>
            Get yours at{' '}
            <a href="https://console.groq.com/keys" target="_blank" rel="noopener noreferrer"
              style={{ color: 'var(--accent2)' }}>
              console.groq.com
            </a>
            {' '}— Free tier available
          </p>
        </div>

        <button onClick={() => { onChange(local); onClose(); }} style={{
          width: '100%', padding: '12px', borderRadius: 10,
          background: 'linear-gradient(135deg, var(--accent) 0%, #8b5cf6 100%)',
          border: 'none', color: '#fff', fontSize: 14, fontWeight: 600,
          cursor: 'pointer', transition: 'opacity 0.2s',
        }}>
          Save Settings
        </button>
      </div>
    </div>
  );
}

function EvalPanel({ onClose }: { onClose: () => void }) {
  const [data, setData] = useState<EvalData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/evaluate')
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false); });
  }, []);

  const metricCard = (label: string, value: string | number, color: string, sub?: string) => (
    <div style={{
      background: 'var(--bg)', border: '1px solid var(--border)',
      borderRadius: 10, padding: '14px 16px', textAlign: 'center',
    }}>
      <div style={{ fontSize: 22, fontWeight: 700, color, fontFamily: "'JetBrains Mono', monospace" }}>
        {value}
      </div>
      <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 3 }}>{label}</div>
      {sub && <div style={{ fontSize: 10, color: 'var(--text3)', marginTop: 2 }}>{sub}</div>}
    </div>
  );

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 20,
    }} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={{
        background: 'var(--bg2)', border: '1px solid var(--border)',
        borderRadius: 18, padding: 28, width: '100%', maxWidth: 780,
        maxHeight: '85vh', overflowY: 'auto',
        boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
        animation: 'fadeUp 0.25s ease',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h2 style={{ fontSize: 18, fontWeight: 600 }}>📊 RAG Evaluation Report</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer', fontSize: 20 }}>×</button>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: 40, color: 'var(--text2)' }}>
            <div style={{ fontSize: 24, marginBottom: 12 }}>⏳</div>
            Running evaluation on {15} benchmark queries...
          </div>
        ) : data && (
          <>
            {/* Summary metrics */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10, marginBottom: 20 }}>
              {metricCard('Documents', data.summary.totalDocuments, '#6c63ff', 'in knowledge base')}
              {metricCard('Avg Score', data.summary.avgRetrievalScore.toFixed(3), '#34d399', 'TF-IDF relevance')}
              {metricCard('Coverage', `${(data.summary.avgContextCoverage * 100).toFixed(0)}%`, '#38bdf8', 'query term coverage')}
              {metricCard('Latency', `${data.summary.avgLatencyMs}ms`, '#fbbf24', 'avg retrieval time')}
            </div>

            {/* Field distribution */}
            <div style={{ marginBottom: 20 }}>
              <h3 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text2)', marginBottom: 10 }}>KNOWLEDGE BASE DISTRIBUTION</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {Object.entries(data.fieldDistribution)
                  .sort((a, b) => b[1] - a[1])
                  .map(([field, count]) => (
                    <span key={field} style={{
                      padding: '4px 10px', borderRadius: 20, fontSize: 11,
                      background: `${fieldColor(field)}15`,
                      border: `1px solid ${fieldColor(field)}40`,
                      color: fieldColor(field),
                    }}>
                      {field} × {count}
                    </span>
                  ))}
              </div>
            </div>

            {/* Per-query results */}
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text2)', marginBottom: 10 }}>
                BENCHMARK QUERIES ({data.summary.queriesEvaluated} total)
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {data.queryResults.map((r, i) => (
                  <div key={i} style={{
                    background: 'var(--bg)', border: '1px solid var(--border)',
                    borderRadius: 8, padding: '10px 14px',
                    display: 'grid', gridTemplateColumns: '1fr auto auto',
                    gap: 12, alignItems: 'center',
                  }}>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 3 }}>"{r.query}"</div>
                      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                        {r.retrievedFields.slice(0, 3).map((f, j) => (
                          <span key={j} style={{
                            fontSize: 10, padding: '1px 6px', borderRadius: 10,
                            background: `${fieldColor(f)}20`, color: fieldColor(f),
                          }}>{f}</span>
                        ))}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', fontFamily: "'JetBrains Mono', monospace" }}>
                      <div style={{ fontSize: 13, color: r.topScore > 0.1 ? '#34d399' : '#fbbf24', fontWeight: 600 }}>
                        {r.topScore.toFixed(3)}
                      </div>
                      <div style={{ fontSize: 10, color: 'var(--text3)' }}>score</div>
                    </div>
                    <div style={{ textAlign: 'right', fontFamily: "'JetBrains Mono', monospace" }}>
                      <div style={{ fontSize: 13, color: '#38bdf8', fontWeight: 600 }}>{r.latencyMs}ms</div>
                      <div style={{ fontSize: 10, color: 'var(--text3)' }}>latency</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ── Suggested prompts ─────────────────────────────────────────────────────────
const SUGGESTED = [
  'How do neural networks learn?',
  'Explain quantum entanglement',
  'What is the immune system?',
  'How does blockchain work?',
  'Explain behavioral economics',
  'What caused World War II?',
  'How does CRISPR work?',
  'What is the Big Bang Theory?',
];

function var_radius_lg() { return '18px'; }

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showEval, setShowEval] = useState(false);
  const [showKB, setShowKB] = useState(false);
  const [settings, setSettings] = useState<Settings>({
    openaiKey: '',
    groqKey: '',
    provider: 'openai',
  });
  const [kbStats, setKbStats] = useState<{ totalDocuments: number; totalWords: number; fields: Record<string, number> } | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Load settings from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('rag-settings');
      if (saved) setSettings(JSON.parse(saved));
    } catch {}
  }, []);

  // Save settings to localStorage
  const handleSettingsChange = (s: Settings) => {
    setSettings(s);
    try { localStorage.setItem('rag-settings', JSON.stringify(s)); } catch {}
  };

  // Fetch KB stats
  useEffect(() => {
    fetch('/api/stats').then(r => r.json()).then(setKbStats).catch(() => {});
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const activeKey = settings.provider === 'openai' ? settings.openaiKey : settings.groqKey;

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || loading) return;

    if (!activeKey) {
      setShowSettings(true);
      return;
    }

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text.trim(),
      timestamp: Date.now(),
    };
    const loadingMsg: Message = {
      id: Date.now().toString() + '-loading',
      role: 'assistant',
      content: '',
      timestamp: Date.now(),
      isLoading: true,
    };

    setMessages(prev => [...prev, userMsg, loadingMsg]);
    setInput('');
    setLoading(true);

    try {
      const history = [...messages, userMsg].map(m => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: history,
          apiKey: activeKey,
          provider: settings.provider,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessages(prev => prev
          .filter(m => !m.isLoading)
          .concat({
            id: Date.now().toString(),
            role: 'assistant',
            content: `❌ **Error:** ${data.error || 'Request failed'}`,
            timestamp: Date.now(),
          }));
        return;
      }

      setMessages(prev => prev
        .filter(m => !m.isLoading)
        .concat({
          id: Date.now().toString(),
          role: 'assistant',
          content: data.answer,
          sources: data.sources,
          provider: data.provider,
          model: data.model,
          timestamp: Date.now(),
        }));
    } catch {
      setMessages(prev => prev
        .filter(m => !m.isLoading)
        .concat({
          id: Date.now().toString(),
          role: 'assistant',
          content: '❌ Network error. Please check your connection.',
          timestamp: Date.now(),
        }));
    } finally {
      setLoading(false);
    }
  }, [messages, loading, activeKey, settings.provider]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const hasKey = !!activeKey;

  return (
    <>
      <Head>
        <title>RAG Chatbot — Multi-Domain Knowledge Base</title>
        <meta name="description" content="Domain-specific RAG chatbot with 50+ internal documents" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🤖</text></svg>" />
      </Head>

      {showSettings && (
        <SettingsPanel
          settings={settings}
          onChange={handleSettingsChange}
          onClose={() => setShowSettings(false)}
        />
      )}
      {showEval && <EvalPanel onClose={() => setShowEval(false)} />}

      {/* Knowledge Base Modal */}
      {showKB && kbStats && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 100,
          background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
        }} onClick={e => { if (e.target === e.currentTarget) setShowKB(false); }}>
          <div style={{
            background: 'var(--bg2)', border: '1px solid var(--border)',
            borderRadius: 18, padding: 28, width: '100%', maxWidth: 680,
            maxHeight: '80vh', overflowY: 'auto',
            boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
            animation: 'fadeUp 0.25s ease',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
              <h2 style={{ fontSize: 18, fontWeight: 600 }}>📚 Knowledge Base</h2>
              <button onClick={() => setShowKB(false)} style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer', fontSize: 20 }}>×</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: 18 }}>
              {[
                { label: 'Documents', value: kbStats.totalDocuments, color: '#6c63ff' },
                { label: 'Total Words', value: kbStats.totalWords.toLocaleString(), color: '#38bdf8' },
                { label: 'Fields', value: Object.keys(kbStats.fields).length, color: '#34d399' },
              ].map(m => (
                <div key={m.label} style={{
                  background: 'var(--bg)', borderRadius: 10,
                  border: '1px solid var(--border)', padding: '12px 14px', textAlign: 'center',
                }}>
                  <div style={{ fontSize: 20, fontWeight: 700, color: m.color, fontFamily: "'JetBrains Mono', monospace" }}>{m.value}</div>
                  <div style={{ fontSize: 11, color: 'var(--text2)' }}>{m.label}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {Object.entries(kbStats.fields).map(([field, count]) => (
                <span key={field} style={{
                  padding: '5px 12px', borderRadius: 20, fontSize: 12,
                  background: `${fieldColor(field)}15`,
                  border: `1px solid ${fieldColor(field)}40`,
                  color: fieldColor(field),
                }}>
                  {field} <span style={{ opacity: 0.7 }}>({count})</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <div style={{
        display: 'flex', flexDirection: 'column', height: '100vh',
        maxWidth: 860, margin: '0 auto', padding: '0 16px',
      }}>
        {/* Header */}
        <header style={{
          padding: '16px 0',
          borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 10,
              background: 'linear-gradient(135deg, #6c63ff 0%, #a78bfa 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, boxShadow: '0 0 20px rgba(108,99,255,0.4)',
            }}>🧠</div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: '-0.3px' }}>RAG Chatbot</div>
              <div style={{ fontSize: 11, color: 'var(--text3)' }}>
                {kbStats ? `${kbStats.totalDocuments} docs · ${Object.keys(kbStats.fields).length} fields` : 'Loading…'}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 6 }}>
            {[
              { label: '📚 KB', onClick: () => setShowKB(true), title: 'Knowledge Base' },
              { label: '📊 Eval', onClick: () => setShowEval(true), title: 'Evaluation Report' },
              { label: '⚙️ Settings', onClick: () => setShowSettings(true), title: 'API Keys & Settings' },
            ].map(btn => (
              <button key={btn.label} onClick={btn.onClick} title={btn.title} style={{
                padding: '7px 14px', borderRadius: 8,
                background: 'var(--bg3)', border: '1px solid var(--border)',
                color: 'var(--text2)', cursor: 'pointer', fontSize: 12, fontWeight: 500,
                transition: 'all 0.2s',
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--accent)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--accent2)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--text2)'; }}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </header>

        {/* API key banner */}
        {!hasKey && (
          <div style={{
            margin: '12px 0 0',
            padding: '10px 16px',
            background: 'rgba(251,146,60,0.1)',
            border: '1px solid rgba(251,146,60,0.3)',
            borderRadius: 10,
            fontSize: 13, color: '#fdba74',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <span>⚠️ No API key set — click Settings to add your OpenAI or Groq key</span>
            <button onClick={() => setShowSettings(true)} style={{
              padding: '4px 12px', borderRadius: 6,
              background: 'rgba(251,146,60,0.2)', border: '1px solid rgba(251,146,60,0.4)',
              color: '#fdba74', cursor: 'pointer', fontSize: 12,
            }}>Add Key</button>
          </div>
        )}

        {/* Provider pill */}
        {hasKey && (
          <div style={{
            margin: '10px 0 0', display: 'flex', alignItems: 'center', gap: 8,
            fontSize: 11, color: 'var(--text3)',
          }}>
            <span style={{
              padding: '3px 10px', borderRadius: 20, fontSize: 11,
              background: settings.provider === 'groq' ? 'rgba(251,146,60,0.1)' : 'rgba(52,211,153,0.1)',
              border: `1px solid ${settings.provider === 'groq' ? 'rgba(251,146,60,0.3)' : 'rgba(52,211,153,0.3)'}`,
              color: settings.provider === 'groq' ? '#fdba74' : '#34d399',
            }}>
              {settings.provider === 'groq' ? '⚡ Groq · llama-3.3-70b-versatile' : '🟢 OpenAI · gpt-4o-mini'}
            </span>
            <span>active</span>
          </div>
        )}

        {/* Messages */}
        <div style={{
          flex: 1, overflowY: 'auto', padding: '20px 0 8px',
          display: 'flex', flexDirection: 'column',
        }}>
          {messages.length === 0 && (
            <div style={{
              flex: 1, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              textAlign: 'center', gap: 24,
              animation: 'fadeUp 0.5s ease',
            }}>
              <div>
                <div style={{
                  fontSize: 52, marginBottom: 14,
                  filter: 'drop-shadow(0 0 20px rgba(108,99,255,0.5))',
                }}>🧠</div>
                <h1 style={{
                  fontSize: 26, fontWeight: 700, letterSpacing: '-0.5px',
                  background: 'linear-gradient(135deg, #e8eaf0 0%, var(--accent2) 100%)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                  marginBottom: 8,
                }}>
                  Multi-Domain RAG Assistant
                </h1>
                <p style={{ color: 'var(--text2)', fontSize: 14, maxWidth: 420 }}>
                  Powered by {kbStats?.totalDocuments || 50}+ internal documents across AI, Science, Medicine,
                  History, Philosophy, Technology, and more.
                </p>
              </div>

              {/* Suggested prompts */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', maxWidth: 600 }}>
                {SUGGESTED.map(s => (
                  <button key={s} onClick={() => sendMessage(s)} style={{
                    padding: '8px 14px', borderRadius: 20,
                    background: 'var(--bg3)', border: '1px solid var(--border)',
                    color: 'var(--text2)', cursor: 'pointer', fontSize: 12,
                    transition: 'all 0.2s',
                  }}
                    onMouseEnter={e => {
                      const el = e.currentTarget as HTMLButtonElement;
                      el.style.borderColor = 'var(--accent)';
                      el.style.color = 'var(--accent2)';
                      el.style.background = 'rgba(108,99,255,0.08)';
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget as HTMLButtonElement;
                      el.style.borderColor = 'var(--border)';
                      el.style.color = 'var(--text2)';
                      el.style.background = 'var(--bg3)';
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map(msg => <ChatMessage key={msg.id} msg={msg} />)}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div style={{
          padding: '12px 0 20px', flexShrink: 0,
          borderTop: '1px solid var(--border)',
        }}>
          <div style={{
            display: 'flex', gap: 10, alignItems: 'flex-end',
            background: 'var(--bg2)',
            border: `1px solid ${loading ? 'var(--accent)' : 'var(--border)'}`,
            borderRadius: 14, padding: '10px 14px',
            transition: 'border-color 0.3s',
            boxShadow: loading ? 'var(--glow)' : 'none',
          }}>
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={hasKey ? 'Ask anything across 50+ knowledge domains…' : 'Add your API key in Settings to start chatting…'}
              disabled={loading || !hasKey}
              rows={1}
              style={{
                flex: 1, background: 'none', border: 'none', outline: 'none',
                color: 'var(--text)', resize: 'none', fontSize: 14,
                lineHeight: 1.5, maxHeight: 120, overflowY: 'auto',
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
              }}
              onInput={e => {
                const el = e.currentTarget;
                el.style.height = 'auto';
                el.style.height = Math.min(el.scrollHeight, 120) + 'px';
              }}
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={loading || !input.trim() || !hasKey}
              style={{
                width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                background: loading || !input.trim() || !hasKey
                  ? 'var(--bg3)'
                  : 'linear-gradient(135deg, var(--accent) 0%, #8b5cf6 100%)',
                border: loading || !input.trim() || !hasKey
                  ? '1px solid var(--border)'
                  : 'none',
                color: loading || !input.trim() || !hasKey ? 'var(--text3)' : '#fff',
                cursor: loading || !input.trim() || !hasKey ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16, transition: 'all 0.2s',
                boxShadow: !loading && input.trim() && hasKey
                  ? '0 4px 14px rgba(108,99,255,0.4)' : 'none',
              }}
            >
              {loading ? (
                <span style={{
                  width: 16, height: 16, border: '2px solid var(--text3)',
                  borderTopColor: 'transparent', borderRadius: '50%',
                  animation: 'spin 0.8s linear infinite', display: 'block',
                }} />
              ) : '↑'}
            </button>
          </div>
          <div style={{ fontSize: 10, color: 'var(--text3)', textAlign: 'center', marginTop: 7 }}>
            RAG retrieval powered by TF-IDF · {kbStats?.totalDocuments || 50} documents · Press Enter to send
          </div>
        </div>
      </div>
    </>
  );
}
