export default function IncidentNavStyles() {
  return (
    <style>{`
      /* Keep the Incidents navigation item visibly distinct everywhere. */
      .main-nav a.nav-link[href="/incidents"] {
        background: #b4232d !important;
        color: #ffffff !important;
        border-color: #b4232d !important;
        box-shadow: 0 0 0 2px rgba(180, 35, 45, 0.12) !important;
      }

      .main-nav a.nav-link[href="/incidents"]:hover {
        background: #8f1d25 !important;
        color: #ffffff !important;
        border-color: #8f1d25 !important;
      }

      .mobile-nav-primary a.mobile-nav-item[href="/incidents"] {
        background: #b4232d !important;
        color: #ffffff !important;
        border-color: #b4232d !important;
      }

      .mobile-nav-primary a.mobile-nav-item[href="/incidents"] svg {
        color: #ffffff !important;
      }

      /* Homepage incident reporting action: danger treatment must win over the generic action card background. */
      .action[href="/incidents/submit"] {
        background: #a93535 !important;
        color: #ffffff !important;
        border-color: #a93535 !important;
      }

      .action[href="/incidents/submit"] b,
      .action[href="/incidents/submit"] em,
      .action[href="/incidents/submit"] span,
      .action[href="/incidents/submit"] svg {
        color: #ffffff !important;
      }

      .action[href="/incidents/submit"]:hover {
        background: #8f2d2d !important;
        border-color: #8f2d2d !important;
      }
    `}</style>
  );
}
