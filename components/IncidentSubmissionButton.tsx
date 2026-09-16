import Link from "next/link";

export default function IncidentSubmissionButton() {
  return <Link href="/incidents/submit" className="incident-submit-cta">Submit an Incident for Review</Link>;
}
