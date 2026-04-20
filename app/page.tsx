'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import confetti from 'canvas-confetti';

type PersonalityKey = 'bold' | 'zen' | 'owl' | 'indulgent';

const personalities: Record<PersonalityKey, {
  name: string;
  coffee: string;
  tagline: string;
  description: string;
  image: string;
  emoji: string;
  color: string;
}> = {
  bold: {
    name: 'Bold Adventurer',
    coffee: 'Double Espresso',
    tagline: 'You live for intensity',
    description: "You don't do anything halfway. You're the first to try a new thing, the loudest in the room, and you probably already had two coffees before everyone else woke up. Life is short — go hard.",
    image: '/espresso.jpg',
    emoji: '⚡',
    color: '#FF6B6B',
  },
  zen: {
    name: 'Zen Minimalist',
    coffee: 'Black Coffee, Single Origin',
    tagline: 'Simple. Clean. Perfect.',
    description: "You've curated your life down to exactly what matters. No clutter, no noise, no syrup. You appreciate the craft behind things and find peace in simplicity. Your ideal morning involves silence, good light, and a perfect cup.",
    image: '/pour-over.jpg',
    emoji: '🧘',
    color: '#4ECDC4',
  },
  owl: {
    name: 'Night Owl',
    coffee: 'Red Eye',
    tagline: 'Sleep is optional',
    description: "You come alive after dark. Your best ideas happen at midnight, your best work happens at 2am, and your relationship with sleep is... complicated. Coffee isn't a morning ritual — it's a survival mechanism.",
    image: '/night-coffee.jpg',
    emoji: '🌙',
    color: '#6C5CE7',
  },
  indulgent: {
    name: 'Indulgent Treat',
    coffee: 'Mocha with Whip',
    tagline: 'Coffee is dessert',
    description: "Why have ordinary when you can have extraordinary? You believe coffee should be an experience — something warm, rich, and a little over the top. You're the person who orders the seasonal special and makes everyone else jealous.",
    image: '/mocha.jpg',
    emoji: '🍫',
    color: '#FDCB6E',
  },
};

const questions: {
  question: string;
  options: { emoji: string; text: string; personality: PersonalityKey }[];
}[] = [
  {
    question: "It's Friday night. What are you doing?",
    options: [
      { emoji: '🎸', text: 'Out at a concert or event — the louder, the better', personality: 'bold' },
      { emoji: '📚', text: 'Home alone with a book and zero regrets', personality: 'zen' },
      { emoji: '🌙', text: 'Still working. Sleep is for the weekend', personality: 'owl' },
      { emoji: '🍫', text: 'Hosting friends with way too much dessert', personality: 'indulgent' },
    ],
  },
  {
    question: 'Pick a Harry Potter house:',
    options: [
      { emoji: '⚡', text: 'Gryffindor — brave and bold', personality: 'bold' },
      { emoji: '🦡', text: 'Hufflepuff — loyal and steady', personality: 'zen' },
      { emoji: '🐍', text: 'Slytherin — up late plotting world domination', personality: 'owl' },
      { emoji: '🦅', text: 'Ravenclaw — clever and a little extra', personality: 'indulgent' },
    ],
  },
  {
    question: 'Your ideal weekend morning looks like:',
    options: [
      { emoji: '🏃', text: 'Early run before anyone else is awake', personality: 'bold' },
      { emoji: '🧘', text: 'Slow, quiet, no plans', personality: 'zen' },
      { emoji: '😴', text: "What morning? You woke up at noon", personality: 'owl' },
      { emoji: '🥐', text: 'Brunch with all the pastries', personality: 'indulgent' },
    ],
  },
  {
    question: 'Pick a vacation:',
    options: [
      { emoji: '🧗', text: 'Hiking a challenging mountain trail', personality: 'bold' },
      { emoji: '🏯', text: 'A quiet temple stay in Japan', personality: 'zen' },
      { emoji: '🌆', text: 'A city that never sleeps — NYC or Tokyo', personality: 'owl' },
      { emoji: '🛳️', text: 'A luxury cruise with unlimited dessert', personality: 'indulgent' },
    ],
  },
  {
    question: 'Your phone screen time is mostly:',
    options: [
      { emoji: '📰', text: 'News and podcasts', personality: 'bold' },
      { emoji: '🎵', text: 'One playlist, on repeat', personality: 'zen' },
      { emoji: '🐦', text: 'Doom-scrolling at 2am', personality: 'owl' },
      { emoji: '📸', text: 'Instagram food photos', personality: 'indulgent' },
    ],
  },
  {
    question: 'Choose a superpower:',
    options: [
      { emoji: '⚡', text: 'Super speed — always first', personality: 'bold' },
      { emoji: '🧠', text: 'Mind reading — total clarity', personality: 'zen' },
      { emoji: '👁️', text: 'Never need sleep', personality: 'owl' },
      { emoji: '✨', text: 'Everything you touch turns delicious', personality: 'indulgent' },
    ],
  },
];

type Screen = 'intro' | 'quiz' | 'results';

export default function Home() {
  const [screen, setScreen] = useState<Screen>('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<PersonalityKey, number>>({
    bold: 0, zen: 0, owl: 0, indulgent: 0,
  });
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [activeDot, setActiveDot] = useState(0);

  const sortedResults = (Object.keys(scores) as PersonalityKey[])
    .map((key) => ({
      key,
      score: scores[key],
      percentage: Math.round((scores[key] / questions.length) * 100),
    }))
    .sort((a, b) => b.score - a.score);

  useEffect(() => {
    if (screen === 'results') {
      const top = personalities[sortedResults[0].key];
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: [top.color, '#FFE66D', '#4ECDC4', '#FF6B6B', '#ffffff'],
      });
      setTimeout(() => {
        confetti({
          particleCount: 60,
          spread: 120,
          origin: { y: 0.5 },
          colors: [top.color, '#FFE66D', '#4ECDC4'],
        });
      }, 400);
    }
  }, [screen]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (screen === 'quiz') {
      setActiveDot(currentQuestion);
    }
  }, [currentQuestion, screen]);

  const handleAnswer = (personality: PersonalityKey, index: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    setTimeout(() => {
      const newScores = { ...scores, [personality]: scores[personality] + 1 };
      setScores(newScores);
      setSelectedOption(null);
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setScreen('results');
      }
    }, 300);
  };

  const restart = () => {
    setScreen('intro');
    setCurrentQuestion(0);
    setScores({ bold: 0, zen: 0, owl: 0, indulgent: 0 });
    setSelectedOption(null);
    setCopied(false);
    setActiveDot(0);
  };

  const handleShare = () => {
    const top = personalities[sortedResults[0].key];
    const msg = `I'm a ${top.name} ${top.emoji} — my perfect coffee is a ${top.coffee}! Find your coffee personality at Basecamp Coffee ☕`;
    navigator.clipboard.writeText(msg).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const cardStyle: React.CSSProperties = {
    background: 'white',
    borderRadius: '32px',
    padding: '48px',
    maxWidth: '560px',
    width: '100%',
    boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
  };

  const badgeStyle: React.CSSProperties = {
    background: '#FF6B6B',
    color: 'white',
    fontSize: '12px',
    fontWeight: 800,
    padding: '6px 16px',
    borderRadius: '20px',
    display: 'inline-block',
    marginBottom: '20px',
    letterSpacing: '1px',
    textTransform: 'uppercase',
  };

  return (
    <main style={{
      background: 'linear-gradient(135deg, #FF6B6B 0%, #FFE66D 50%, #4ECDC4 100%)',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      fontFamily: "'Nunito', sans-serif",
    }}>
      {screen === 'intro' && (
        <div style={{ ...cardStyle, textAlign: 'center' }}>
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>☕</div>
          <div style={badgeStyle}>Basecamp Coffee</div>
          <h1 style={{ fontSize: '32px', fontWeight: 900, color: '#2D2D2D', marginBottom: '12px', lineHeight: 1.2 }}>
            What&apos;s Your Coffee Personality?
          </h1>
          <p style={{ color: '#888', fontSize: '16px', marginBottom: '36px', lineHeight: 1.5 }}>
            Answer 6 quick questions to discover your perfect Basecamp Coffee match.
          </p>
          <button
            onClick={() => setScreen('quiz')}
            style={{
              background: 'linear-gradient(135deg, #FF6B6B, #FF8E53)',
              color: 'white',
              border: 'none',
              borderRadius: '16px',
              padding: '16px 40px',
              fontSize: '18px',
              fontWeight: 800,
              cursor: 'pointer',
              fontFamily: "'Nunito', sans-serif",
              boxShadow: '0 8px 24px rgba(255,107,107,0.4)',
            }}
          >
            Start the Quiz ✨
          </button>
        </div>
      )}

      {screen === 'quiz' && (
        <div style={cardStyle}>
          <div style={badgeStyle}>
            ☕ Question {currentQuestion + 1} of {questions.length}
          </div>

          {/* Animated progress dots */}
          <div style={{ display: 'flex', gap: '6px', marginBottom: '28px' }}>
            {questions.map((_, i) => (
              <div key={i} style={{
                height: '10px',
                borderRadius: '5px',
                flex: i === activeDot ? 2 : 1,
                background: i < currentQuestion ? '#4ECDC4' : i === currentQuestion ? '#FF6B6B' : '#F0F0F0',
                transition: 'all 0.4s ease',
                boxShadow: i === currentQuestion ? '0 0 8px rgba(255,107,107,0.5)' : 'none',
              }} />
            ))}
          </div>

          <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#2D2D2D', marginBottom: '24px', lineHeight: 1.3 }}>
            {questions[currentQuestion].question}
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {questions[currentQuestion].options.map((option, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(option.personality, i)}
                style={{
                  border: `3px solid ${selectedOption === i ? '#FF6B6B' : '#F0F0F0'}`,
                  borderRadius: '16px',
                  padding: '16px 20px',
                  cursor: selectedOption !== null ? 'default' : 'pointer',
                  fontSize: '15px',
                  fontWeight: 700,
                  color: selectedOption === i ? '#FF6B6B' : '#2D2D2D',
                  background: selectedOption === i ? '#FFF5F5' : 'white',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  textAlign: 'left',
                  fontFamily: "'Nunito', sans-serif",
                  transition: 'all 0.15s',
                  width: '100%',
                  transform: selectedOption === i ? 'scale(0.98)' : 'scale(1)',
                }}
              >
                <span style={{ fontSize: '24px' }}>{option.emoji}</span>
                {option.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {screen === 'results' && (
        <div style={{ ...cardStyle, maxWidth: '620px' }}>
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <div style={{ fontSize: '56px', marginBottom: '8px' }}>
              {personalities[sortedResults[0].key].emoji}
            </div>
            <div style={badgeStyle}>Your Results ✨</div>
            <h2 style={{ fontSize: '28px', fontWeight: 900, color: '#2D2D2D', marginBottom: '8px' }}>
              You&apos;re a {personalities[sortedResults[0].key].name}!
            </h2>
            <p style={{ color: '#666', fontSize: '15px', lineHeight: 1.6, maxWidth: '420px', margin: '0 auto' }}>
              {personalities[sortedResults[0].key].description}
            </p>
          </div>

          {/* Top result — big dramatic card */}
          {(() => {
            const top = sortedResults[0];
            const p = personalities[top.key];
            return (
              <div style={{
                border: `3px solid ${p.color}`,
                borderRadius: '24px',
                overflow: 'hidden',
                background: `${p.color}15`,
                marginBottom: '12px',
              }}>
                <div style={{ position: 'relative', width: '100%', height: '160px' }}>
                  <Image src={p.image} alt={p.coffee} fill style={{ objectFit: 'cover' }} />
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: `linear-gradient(to top, ${p.color}DD, transparent)`,
                  }} />
                  <div style={{
                    position: 'absolute', bottom: '16px', left: '16px', right: '16px',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
                  }}>
                    <div>
                      <div style={{ color: 'white', fontWeight: 900, fontSize: '20px' }}>
                        {p.emoji} {p.name}
                      </div>
                      <div style={{ color: 'rgba(255,255,255,0.85)', fontSize: '13px' }}>
                        ☕ {p.coffee}
                      </div>
                    </div>
                    <div style={{ color: 'white', fontWeight: 900, fontSize: '32px', lineHeight: 1 }}>
                      {top.percentage}%
                    </div>
                  </div>
                </div>
                <div style={{ padding: '12px 16px' }}>
                  <div style={{ background: 'rgba(255,255,255,0.5)', borderRadius: '4px', height: '8px', overflow: 'hidden' }}>
                    <div style={{ background: p.color, width: `${top.percentage}%`, height: '100%', borderRadius: '4px' }} />
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Remaining results — compact */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
            {sortedResults.slice(1).map((result) => {
              const p = personalities[result.key];
              return (
                <div key={result.key} style={{
                  border: '2px solid #F0F0F0',
                  borderRadius: '16px',
                  padding: '12px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  background: 'white',
                }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '10px', overflow: 'hidden', position: 'relative', flexShrink: 0 }}>
                    <Image src={p.image} alt={p.coffee} fill style={{ objectFit: 'cover' }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                      <span style={{ fontWeight: 800, fontSize: '14px', color: '#2D2D2D' }}>{p.emoji} {p.name}</span>
                      <span style={{ fontWeight: 900, fontSize: '16px', color: p.color }}>{result.percentage}%</span>
                    </div>
                    <div style={{ background: '#F0F0F0', borderRadius: '4px', height: '5px', overflow: 'hidden' }}>
                      <div style={{ background: p.color, width: `${result.percentage}%`, height: '100%', borderRadius: '4px' }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={handleShare}
              style={{
                background: copied ? '#4ECDC4' : 'linear-gradient(135deg, #6C5CE7, #a29bfe)',
                color: 'white',
                border: 'none',
                borderRadius: '16px',
                padding: '14px 28px',
                fontSize: '15px',
                fontWeight: 800,
                cursor: 'pointer',
                fontFamily: "'Nunito', sans-serif",
                boxShadow: '0 8px 24px rgba(108,92,231,0.35)',
                transition: 'background 0.2s',
              }}
            >
              {copied ? '✅ Copied!' : '📋 Copy to Share'}
            </button>
            <button
              onClick={restart}
              style={{
                background: 'linear-gradient(135deg, #FF6B6B, #FF8E53)',
                color: 'white',
                border: 'none',
                borderRadius: '16px',
                padding: '14px 28px',
                fontSize: '15px',
                fontWeight: 800,
                cursor: 'pointer',
                fontFamily: "'Nunito', sans-serif",
                boxShadow: '0 8px 24px rgba(255,107,107,0.4)',
              }}
            >
              Take it Again 🔄
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
