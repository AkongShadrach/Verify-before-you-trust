import SecurityHubViewSelector from "@/components/SecurityHubViewSelector";
import AssessmentReport from "../page";

export default function SecurityHubAssessmentPage() {
  return (
    <>
      <section className="section" style={{ paddingTop: "1.25rem", paddingBottom: 0 }}>
        <SecurityHubViewSelector active="assessment" />
      </section>
      <AssessmentReport />
    </>
  );
}
