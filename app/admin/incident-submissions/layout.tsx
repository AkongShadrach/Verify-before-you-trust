export default function IncidentSubmissionReviewLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <style>{`
        .incident-review-page,
        .incident-review-shell {
          width: 100% !important;
          max-width: 100% !important;
          min-width: 0 !important;
          overflow-x: hidden;
        }
        .incident-review-layout {
          display: grid !important;
          grid-template-columns: minmax(0, 1fr) minmax(0, 2fr) !important;
          width: 100% !important;
          min-width: 0 !important;
          gap: 1.25rem !important;
          align-items: start;
        }
        .incident-review-layout > * {
          min-width: 0 !important;
          max-width: 100% !important;
        }
        .incident-review-detail,
        .incident-review-queue,
        .incident-detail-card,
        .incident-review-controls {
          min-width: 0 !important;
          max-width: 100% !important;
          overflow-wrap: anywhere;
        }
        .incident-detail-card p,
        .incident-detail-card small,
        .incident-review-item small,
        .incident-review-item strong {
          overflow-wrap: anywhere;
          word-break: break-word;
        }
        .incident-review-controls select,
        .incident-review-controls input,
        .incident-review-controls textarea {
          width: 100% !important;
          max-width: 100% !important;
          min-width: 0 !important;
          box-sizing: border-box !important;
        }
        @media (max-width: 800px) {
          .incident-review-shell {
            padding-left: 15px !important;
            padding-right: 15px !important;
          }
          .incident-review-layout {
            grid-template-columns: minmax(0, 1fr) !important;
            gap: 1rem !important;
          }
        }
      `}</style>
    </>
  );
}
