import { useRef } from 'react';
import { useScrollProgress } from '../hooks/useScrollProgress.js';
import { CitrusSlice } from './art/Art.jsx';
import './SignatureMoment.css';

const LINES = [
  { text: 'GOOD FOOD', style: { fontStyle: 'normal' } },
  { text: 'GOOD PEOPLE', style: { fontStyle: 'italic' } },
  { text: 'GOOD DAYS', style: { fontStyle: 'normal' } },
];

/** Map a 0→1 scroll progress to the opacity for one line in a stagger. */
function lineOpacity(progress, index) {
  const start = index * 0.16 + 0.02;
  const end = start + 0.2;
  const ramp = Math.min(1, Math.max(0, (progress - start) / 0.06));
  const settle = Math.min(1, Math.max(0, (end - progress) / 0.06 + 1));
  return Math.min(ramp, settle);
}

export default function SignatureMoment() {
  const sectionRef = useRef(null);
  const progress = useScrollProgress(sectionRef);

  return (
    <section className="signature" ref={sectionRef} aria-labelledby="signature-heading">
      <div className="signature-sticky">
        <p id="signature-heading" className="sr-only">
          Good food, good people, good days.
        </p>

        {/* Ambient ring behind the type */}
        <div className="signature-ring" aria-hidden="true">
          <CitrusSlice scale={0.9} />
        </div>

        <h2 className="signature-heading">
          {LINES.map((line, i) => {
            const opacity = lineOpacity(progress, i);
            const translateY = (1 - opacity) * 46;
            return (
              <span
                key={line.text}
                className="signature-line"
                style={{
                  opacity,
                  transform: `translateY(${translateY.toFixed(2)}px)`,
                }}
              >
                {line.text}
              </span>
            );
          })}
        </h2>

        <span
          className="signature-progress"
          style={{ transform: `scaleX(${progress.toFixed(3)})` }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}