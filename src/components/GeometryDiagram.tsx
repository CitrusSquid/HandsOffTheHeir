import React from 'react';
import type { QuestionDiagram } from '../game/types';

interface GeometryDiagramProps {
  diagram: QuestionDiagram;
}

export const GeometryDiagram: React.FC<GeometryDiagramProps> = ({ diagram }) => {
  const { kind, a = '', b = '', c = '' } = diagram;

  return (
    <svg
      viewBox="0 0 180 86"
      className="mx-auto h-20 w-44 shrink-0 text-[var(--t-ink)]"
      role="img"
      aria-label={`Diagram for ${kind}`}
    >
      {kind === 'rectangle' && (
        <>
          <rect
            x="40"
            y="18"
            width="100"
            height="48"
            fill="var(--t-diagram-fill)"
            stroke="var(--t-accent)"
            strokeWidth="2.5"
          />
          <text x="90" y="13" textAnchor="middle" fill="var(--t-accent)" fontSize="11" fontWeight="700">
            {a}
          </text>
          <text x="148" y="45" textAnchor="start" fill="var(--t-soft)" fontSize="11" fontWeight="700">
            {b}
          </text>
        </>
      )}

      {kind === 'triangle' && (
        <>
          <polygon
            points="34,68 146,68 96,14"
            fill="var(--t-diagram-fill)"
            stroke="var(--t-accent)"
            strokeWidth="2.5"
          />
          <line
            x1="96"
            y1="14"
            x2="96"
            y2="68"
            stroke="var(--t-soft)"
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />
          <rect x="96" y="60" width="8" height="8" fill="none" stroke="var(--t-soft)" strokeWidth="1.5" />
          <text x="90" y="82" textAnchor="middle" fill="var(--t-accent)" fontSize="10" fontWeight="700">
            {a}
          </text>
          <text x="103" y="44" textAnchor="start" fill="var(--t-soft)" fontSize="10" fontWeight="700">
            {b}
          </text>
        </>
      )}

      {kind === 'straight-line' && (
        <>
          <line x1="16" y1="66" x2="164" y2="66" stroke="var(--t-accent)" strokeWidth="2.5" />
          <line x1="90" y1="66" x2="132" y2="18" stroke="var(--t-soft)" strokeWidth="2.5" />
          <path d="M 106 66 A 16 16 0 0 0 101 54" fill="none" stroke="var(--t-ink)" strokeWidth="1.6" />
          <text x="118" y="57" fill="var(--t-accent)" fontSize="11" fontWeight="700">
            {a}
          </text>
          <text x="54" y="54" fill="var(--t-soft)" fontSize="11" fontWeight="700">
            {b}
          </text>
        </>
      )}

      {kind === 'triangle-angles' && (
        <>
          <polygon
            points="30,72 150,72 90,14"
            fill="var(--t-diagram-fill)"
            stroke="var(--t-accent)"
            strokeWidth="2.5"
          />
          <text x="52" y="66" fill="var(--t-accent)" fontSize="10" fontWeight="700">
            {a}
          </text>
          <text x="116" y="66" fill="var(--t-accent)" fontSize="10" fontWeight="700">
            {b}
          </text>
          <text x="90" y="34" textAnchor="middle" fill="var(--t-soft)" fontSize="10" fontWeight="700">
            {c}
          </text>
        </>
      )}

      {kind === 'parallel' && (
        <>
          <line x1="20" y1="24" x2="160" y2="24" stroke="var(--t-accent)" strokeWidth="2.5" />
          <line x1="20" y1="62" x2="160" y2="62" stroke="var(--t-accent)" strokeWidth="2.5" />
          <polygon points="44,20 52,24 44,28" fill="var(--t-accent)" />
          <polygon points="44,58 52,62 44,66" fill="var(--t-accent)" />
          <line x1="68" y1="8" x2="114" y2="78" stroke="var(--t-soft)" strokeWidth="2.5" />
          <text x="94" y="38" fill="var(--t-accent)" fontSize="10" fontWeight="700">
            {a}
          </text>
          <text x="108" y="56" fill="var(--t-soft)" fontSize="10" fontWeight="700">
            {b}
          </text>
        </>
      )}

      {kind === 'perpendicular' && (
        <>
          <line x1="48" y1="14" x2="48" y2="70" stroke="var(--t-accent)" strokeWidth="2.5" />
          <line x1="48" y1="70" x2="144" y2="70" stroke="var(--t-accent)" strokeWidth="2.5" />
          <rect x="48" y="58" width="12" height="12" fill="none" stroke="var(--t-ink)" strokeWidth="1.8" />
          {b && <line x1="48" y1="70" x2="122" y2="24" stroke="var(--t-soft)" strokeWidth="2.2" />}
          <text x="64" y="40" fill="var(--t-accent)" fontSize="11" fontWeight="700">
            {a}
          </text>
          {b && (
            <text x="92" y="61" fill="var(--t-soft)" fontSize="11" fontWeight="700">
              {b}
            </text>
          )}
        </>
      )}

      {kind === 'right-triangle' && (
        <>
          <polygon
            points="44,70 144,70 44,16"
            fill="var(--t-diagram-fill)"
            stroke="var(--t-accent)"
            strokeWidth="2.5"
          />
          <rect x="44" y="58" width="12" height="12" fill="none" stroke="var(--t-ink)" strokeWidth="1.8" />
          <text x="52" y="38" fill="var(--t-accent)" fontSize="10" fontWeight="700">
            {a}
          </text>
          <text x="104" y="64" fill="var(--t-soft)" fontSize="10" fontWeight="700">
            {b}
          </text>
        </>
      )}

      {kind === 'circle-radius' && (
        <>
          <circle cx="90" cy="43" r="32" fill="var(--t-diagram-fill)" stroke="var(--t-accent)" strokeWidth="2.5" />
          <circle cx="90" cy="43" r="2.5" fill="var(--t-ink)" />
          <line x1="90" y1="43" x2="122" y2="43" stroke="var(--t-soft)" strokeWidth="2.2" />
          <text x="90" y="34" textAnchor="middle" fill="var(--t-soft)" fontSize="11" fontWeight="700">
            {a}
          </text>
        </>
      )}

      {kind === 'circle-diameter' && (
        <>
          <circle cx="90" cy="43" r="32" fill="var(--t-diagram-fill)" stroke="var(--t-accent)" strokeWidth="2.5" />
          <line x1="58" y1="43" x2="122" y2="43" stroke="var(--t-soft)" strokeWidth="2.2" />
          <circle cx="90" cy="43" r="2.2" fill="var(--t-ink)" />
          <text x="90" y="34" textAnchor="middle" fill="var(--t-soft)" fontSize="11" fontWeight="700">
            {a}
          </text>
        </>
      )}

      {kind === 'pythag' && (
        <>
          <polygon
            points="44,70 140,70 44,16"
            fill="var(--t-diagram-fill)"
            stroke="var(--t-accent)"
            strokeWidth="2.5"
          />
          <rect x="44" y="59" width="11" height="11" fill="none" stroke="var(--t-ink)" strokeWidth="1.8" />
          <text x="38" y="46" textAnchor="end" fill="var(--t-accent)" fontSize="10" fontWeight="700">
            {a}
          </text>
          <text x="92" y="83" textAnchor="middle" fill="var(--t-accent)" fontSize="10" fontWeight="700">
            {b}
          </text>
          <text x="102" y="38" fill="var(--t-soft)" fontSize="11" fontWeight="700">
            {c}
          </text>
        </>
      )}
    </svg>
  );
};
