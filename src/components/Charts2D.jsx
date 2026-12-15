import React from 'react';

export function DonutChart2D({ present, absent, placed, official }) {
  const total = Math.max(present + absent + placed + official, 1);
  const segments = [
    { label: 'Present (P)', value: present, color: '#10b981' },
    { label: 'Absent (A)', value: absent, color: '#f43f5e' },
    { label: 'Placed (PL)', value: placed, color: '#8b5cf6' },
    { label: 'Official (E)', value: official, color: '#f59e0b' },
  ];

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
      <svg width="150" height="150" viewBox="0 0 150 150">
        <circle cx="75" cy="75" r={radius} fill="transparent" stroke="rgba(255,255,255,0.06)" strokeWidth="16" />
        {segments.map((seg) => {
          const pct = seg.value / total;
          const dashArray = `${pct * circumference} ${circumference}`;
          const dashOffset = -cumulativePercent * circumference;
          cumulativePercent += pct;
          return (
            <circle
              key={seg.label}
              cx="75"
              cy="75"
              r={radius}
              fill="transparent"
              stroke={seg.color}
              strokeWidth="16"
              strokeDasharray={dashArray}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 75 75)"
              style={{ transition: 'stroke-dasharray 0.5s ease' }}
            />
          );
        })}
        <text x="75" y="72" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="700" fontFamily="Space Grotesk">
          {Math.round(((present + placed + official) / total) * 100)}%
        </text>
        <text x="75" y="90" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">
          CREDITED
        </text>
      </svg>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
        {segments.map((seg) => (
          <div key={seg.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.84rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ width: 10, height: 10, borderRadius: 3, background: seg.color }} />
              {seg.label}
            </span>
            <strong style={{ fontFamily: 'var(--font-mono)' }}>{seg.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SubjectBarChart2D({ subjects }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
      {subjects.map((sub) => (
        <div key={sub.subject}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '0.35rem' }}>
            <span>{sub.subject}</span>
            <span style={{ fontFamily: 'var(--font-mono)', color: sub.percentage < 50 ? '#fb7185' : '#00f5d4' }}>
              {sub.percentage}% ({sub.credited}/{sub.total})
            </span>
          </div>
          <div style={{ height: 10, borderRadius: 99, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
            <div
              style={{
                width: `${sub.percentage}%`,
                height: '100%',
                borderRadius: 99,
                background:
                  sub.percentage < 50
                    ? 'linear-gradient(90deg, #f43f5e, #fb7185)'
                    : 'linear-gradient(90deg, #8b5cf6, #00f5d4)',
                transition: 'width 0.5s ease',
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
