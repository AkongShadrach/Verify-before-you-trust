export default function AiCoachLoading() {
  return (
    <main
      aria-label="Loading CybaKong AI Coach"
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "#071521",
        color: "#eaf2f8",
        display: "grid",
        placeItems: "center",
        padding: "24px",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div
          aria-hidden="true"
          style={{
            width: "34px",
            height: "34px",
            margin: "0 auto 14px",
            border: "3px solid rgba(126,219,209,.22)",
            borderTopColor: "#7edbd1",
            borderRadius: "50%",
            animation: "cybaCoachSpin .8s linear infinite",
          }}
        />
        <p style={{ margin: 0, color: "#9fb8c0", fontSize: "13px" }}>
          Opening CybaKong AI Coach…
        </p>
      </div>
      <style>{`@keyframes cybaCoachSpin{to{transform:rotate(360deg)}}`}</style>
    </main>
  );
}
