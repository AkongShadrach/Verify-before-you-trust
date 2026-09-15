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
    `}</style>
  );
}
