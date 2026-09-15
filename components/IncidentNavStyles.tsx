export default function IncidentNavStyles() {
  return (
    <style>{`
      .main-nav a[href="/incidents"] {
        background: #b4232d;
        color: #fff !important;
        border-color: #b4232d;
        box-shadow: 0 0 0 2px rgba(180, 35, 45, 0.12);
      }

      .main-nav a[href="/incidents"]:hover {
        background: #8f1d25;
        color: #fff !important;
        border-color: #8f1d25;
      }

      .mobile-nav-primary a[href="/incidents"] {
        background: #b4232d;
        color: #fff;
        border-color: #b4232d;
      }

      .mobile-nav-primary a[href="/incidents"] svg {
        color: #fff;
      }
    `}</style>
  );
}
