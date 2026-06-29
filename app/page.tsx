'use client';

import { useState } from 'react';

export default function Home() {
  const [mode, setMode] = useState<'country' | 'chair'>('country');
  const [myCountry, setMyCountry] = useState('');
  const [opponentCountry, setOpponentCountry] = useState('');
  const [position, setPosition] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResponse('');

    try {
      const res = await fetch('/api/stress-test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ position, myCountry, opponentCountry, mode }),
      });

      if (!res.ok) throw new Error('Failed to generate stress test');

      const data = await res.json();
      setResponse(data.response);
    } catch (error) {
      console.error(error);
      alert('Something went wrong. Check the console.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResponse('');
  };

  const responseTitle = mode === 'chair' ? 'The Chair Responds' : `${opponentCountry} Responds`;

  if (response) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: '#031B28' }}>
        <div className="w-full max-w-2xl rounded-2xl shadow-xl p-8" style={{ backgroundColor: '#0B2838', border: '1px solid #083248' }}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#E89C31' }}>
              MUN StressTest
            </span>
            <button
              onClick={handleReset}
              className="text-sm hover:underline"
              style={{ color: '#DBA858' }}
            >
              New Stress Test
            </button>
          </div>
          <h1 className="text-2xl font-semibold mb-6" style={{ color: '#8C0E0F' }}>
            {responseTitle}
          </h1>
          <p className="whitespace-pre-wrap leading-relaxed" style={{ color: '#E5E5E5' }}>
            {response}
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: '#031B28' }}>
      <div className="w-full max-w-2xl rounded-2xl shadow-xl p-8" style={{ backgroundColor: '#0B2838', border: '1px solid #083248' }}>
        <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#E89C31' }}>
          MUN StressTest
        </span>
        <h1 className="text-2xl font-semibold mt-1 mb-1" style={{ color: '#FFFFFF' }}>
          Test Your Position
        </h1>
        <p className="mb-6" style={{ color: '#9BB4C0' }}>
          Get attacked before your real committee does.
        </p>

        <div className="flex gap-2 mb-6 p-1 rounded-lg" style={{ backgroundColor: '#083248' }}>
          <button
            type="button"
            onClick={() => setMode('country')}
            className="flex-1 py-2 rounded-lg text-sm font-medium transition-colors"
            style={{
              backgroundColor: mode === 'country' ? '#8C0E0F' : 'transparent',
              color: mode === 'country' ? '#FFFFFF' : '#9BB4C0',
            }}
          >
            Specific Opponent
          </button>
          <button
            type="button"
            onClick={() => setMode('chair')}
            className="flex-1 py-2 rounded-lg text-sm font-medium transition-colors"
            style={{
              backgroundColor: mode === 'chair' ? '#8C0E0F' : 'transparent',
              color: mode === 'chair' ? '#FFFFFF' : '#9BB4C0',
            }}
          >
            Chair Mode
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: '#DBA858' }}>
              Your Country / Party
            </label>
            <input
              type="text"
              value={myCountry}
              onChange={(e) => setMyCountry(e.target.value)}
              className="w-full rounded-lg px-3 py-2 focus:outline-none"
              style={{ backgroundColor: '#083248', border: '1px solid #0B2838', color: '#FFFFFF' }}
              placeholder="e.g. Oman"
              required
            />
          </div>

          {mode === 'country' && (
            <div>
              <label className="block text-sm font-medium mb-1" style={{ color: '#DBA858' }}>
                Opposing Country / Party
              </label>
              <input
                type="text"
                value={opponentCountry}
                onChange={(e) => setOpponentCountry(e.target.value)}
                className="w-full rounded-lg px-3 py-2 focus:outline-none"
                style={{ backgroundColor: '#083248', border: '1px solid #0B2838', color: '#FFFFFF' }}
                placeholder="e.g. United States"
                required
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-1" style={{ color: '#DBA858' }}>
              Your Position
            </label>
            <textarea
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              className="w-full rounded-lg px-3 py-2 focus:outline-none"
              style={{ backgroundColor: '#083248', border: '1px solid #0B2838', color: '#FFFFFF' }}
              rows={6}
              placeholder="Paste your speech draft, position paper excerpt, or just describe your stance in a few sentences"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full font-medium py-2.5 rounded-lg transition-colors disabled:opacity-50"
            style={{ backgroundColor: '#8C0E0F', color: '#FFFFFF' }}
          >
            {loading ? 'Generating attack...' : 'Stress Test My Position'}
          </button>
        </form>
      </div>
    </main>
  );
}