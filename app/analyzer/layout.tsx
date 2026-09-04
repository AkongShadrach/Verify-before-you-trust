export default function AnalyzerLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="stylesheet" href="/analyzer-warning-theme.css" />
      {children}
    </>
  );
}
