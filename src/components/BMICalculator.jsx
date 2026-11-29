import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MagneticButton } from './MagneticButton';

export function BMICalculator() {
  const navigate = useNavigate();
  const [unit, setUnit] = useState('metric'); // 'metric' | 'imperial'
  const [heightCm, setHeightCm] = useState(175);
  const [weightKg, setWeightKg] = useState(74);
  const [heightFt, setHeightFt] = useState(5);
  const [heightIn, setHeightIn] = useState(9);
  const [weightLbs, setWeightLbs] = useState(163);

  const result = useMemo(() => {
    const meters =
      unit === 'metric'
        ? Math.max(1.2, heightCm / 100)
        : Math.max(1.2, (heightFt * 12 + heightIn) * 0.0254);

    const kg = unit === 'metric' ? weightKg : weightLbs * 0.453592;
    const bmi = kg / (meters * meters);
    const rounded = Math.round(bmi * 10) / 10;

    const minHealthy = Math.round(18.5 * meters * meters);
    const maxHealthy = Math.round(24.9 * meters * meters);

    let category = 'OPTIMAL WEIGHT';
    let recommendation = 'Strength or Hypertrophy';
    let summary =
      'Balanced baseline for building lean muscle density and progressive barbell output.';

    if (rounded < 18.5) {
      category = 'UNDERWEIGHT';
      recommendation = 'Hypertrophy & Beginner Foundations';
      summary =
        'Focus on controlled compound lifts, steady progressive overload, and caloric surplus coaching.';
    } else if (rounded >= 25 && rounded < 30) {
      category = 'OVERWEIGHT';
      recommendation = 'Fat Loss & Functional Engine';
      summary =
        'Combine compound resistance training with threshold conditioning to drop fat while preserving strength.';
    } else if (rounded >= 30) {
      category = 'HIGH BODY MASS';
      recommendation = 'Beginner Foundations & Conditioning';
      summary =
        'Start with joint-friendly low-impact sleds, ergometers, and coached foundational movement patterns.';
    }

    const gaugePct = Math.max(4, Math.min(96, ((rounded - 14) / (38 - 14)) * 100));

    return {
      bmi: Number.isFinite(rounded) ? rounded.toFixed(1) : '0.0',
      category,
      recommendation,
      summary,
      idealRange: `${minHealthy} – ${maxHealthy} KG`,
      gaugePct,
    };
  }, [unit, heightCm, weightKg, heightFt, heightIn, weightLbs]);

  return (
    <section className="bmi-section" aria-label="Interactive BMI Calculator">
      <div className="bmi-grid">
        <div>
          <span className="mono-label">BODY METRICS TOOL</span>
          <h2
            className="display-font"
            style={{ fontSize: 'clamp(2.6rem, 5.5vw, 4.8rem)', marginTop: '0.45rem' }}
          >
            BMI & TRAINING CALCULATOR
          </h2>
          <p style={{ color: '#4B5563', maxWidth: '42ch', marginTop: '0.9rem' }}>
            Check your current body mass index, healthy target weight bracket, and the ideal FORGE
            training track to start on.
          </p>

          <div className="bmi-unit-switch" role="group" aria-label="Measurement units">
            <button
              type="button"
              className={`bmi-unit-btn ${unit === 'metric' ? 'is-active' : ''}`}
              onClick={() => setUnit('metric')}
            >
              CM / KG
            </button>
            <button
              type="button"
              className={`bmi-unit-btn ${unit === 'imperial' ? 'is-active' : ''}`}
              onClick={() => setUnit('imperial')}
            >
              FT / LBS
            </button>
          </div>

          <div className="bmi-inputs">
            {unit === 'metric' ? (
              <>
                <label className="bmi-field">
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span className="mono-label">HEIGHT (CM)</span>
                    <strong>{heightCm} CM</strong>
                  </div>
                  <input
                    type="range"
                    min={140}
                    max={215}
                    value={heightCm}
                    onChange={(e) => setHeightCm(Number(e.target.value))}
                    className="bmi-range"
                  />
                </label>

                <label className="bmi-field">
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span className="mono-label">WEIGHT (KG)</span>
                    <strong>{weightKg} KG</strong>
                  </div>
                  <input
                    type="range"
                    min={40}
                    max={150}
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="bmi-range"
                  />
                </label>
              </>
            ) : (
              <>
                <div className="bmi-imperial-row">
                  <label className="bmi-field" style={{ flex: 1 }}>
                    <span className="mono-label">FEET</span>
                    <input
                      type="number"
                      min={4}
                      max={7}
                      value={heightFt}
                      onChange={(e) => setHeightFt(Number(e.target.value) || 0)}
                      className="bmi-num-input"
                    />
                  </label>
                  <label className="bmi-field" style={{ flex: 1 }}>
                    <span className="mono-label">INCHES</span>
                    <input
                      type="number"
                      min={0}
                      max={11}
                      value={heightIn}
                      onChange={(e) => setHeightIn(Number(e.target.value) || 0)}
                      className="bmi-num-input"
                    />
                  </label>
                </div>

                <label className="bmi-field">
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span className="mono-label">WEIGHT (LBS)</span>
                    <strong>{weightLbs} LBS</strong>
                  </div>
                  <input
                    type="range"
                    min={90}
                    max={330}
                    value={weightLbs}
                    onChange={(e) => setWeightLbs(Number(e.target.value))}
                    className="bmi-range"
                  />
                </label>
              </>
            )}
          </div>
        </div>

        <div className="bmi-result-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="mono-label" style={{ color: '#A8A8B0' }}>
              CALCULATED INDEX
            </span>
            <span className="bmi-badge">{result.category}</span>
          </div>

          <motion.div
            key={result.bmi}
            initial={{ scale: 0.96, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="display-font"
            style={{
              fontSize: 'clamp(4.2rem, 8vw, 6.8rem)',
              color: '#F2F2F4',
              lineHeight: 0.88,
              marginTop: '1rem',
            }}
          >
            {result.bmi}
          </motion.div>

          <div className="bmi-gauge-wrap" aria-hidden="true">
            <div className="bmi-gauge-track">
              <div className="bmi-gauge-marker" style={{ left: `${result.gaugePct}%` }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.45rem' }}>
              <span className="mono-label" style={{ fontSize: '0.62rem', color: '#8A8A94' }}>
                14 · UNDER
              </span>
              <span className="mono-label" style={{ fontSize: '0.62rem', color: '#8A8A94' }}>
                18.5–24.9 OPTIMAL
              </span>
              <span className="mono-label" style={{ fontSize: '0.62rem', color: '#8A8A94' }}>
                30+ HIGH
              </span>
            </div>
          </div>

          <div
            style={{
              marginTop: '1.5rem',
              borderTop: '1px solid rgba(255,255,255,0.12)',
              paddingTop: '1.15rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.65rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
              <span className="mono-label" style={{ color: '#A8A8B0' }}>
                TARGET WEIGHT
              </span>
              <strong style={{ color: '#F2F2F4' }}>{result.idealRange}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
              <span className="mono-label" style={{ color: '#A8A8B0' }}>
                SUGGESTED TRACK
              </span>
              <strong style={{ color: '#F2F2F4', textAlign: 'right' }}>
                {result.recommendation}
              </strong>
            </div>
            <p style={{ color: '#A8A8B0', fontSize: '0.9rem', marginTop: '0.35rem' }}>
              {result.summary}
            </p>
          </div>

          <div style={{ marginTop: '1.5rem' }}>
            <MagneticButton
              className="editorial-btn editorial-btn--solid"
              onClick={() => navigate('/contact')}
            >
              <span>GET PERSONALIZED ASSESSMENT</span>
              <span>→</span>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
