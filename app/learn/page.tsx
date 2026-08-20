import Link from "next/link";
import {Hero,Card} from "@/components/ui";
const topics=[
["Phishing & malicious links","Recognize pressure, impersonation, suspicious links and requests for secrets.","/knowledge"],
["Payments & POS","Verify the final amount, beneficiary and actual payment—not screenshots.","/simulations"],
["Accounts & identity","MFA, recovery methods, active sessions and compromised accounts.","/assessment"],
["WhatsApp & social engineering","Verify urgent requests through a known channel.","/simulations"],
["Crypto security","Protect recovery phrases, verify transactions and understand wallet/network issues.","/crypto"],
["Business security","Roles, least privilege, payment approvals, backups and offboarding.","/business"],
["Emergency response","What to do when something has already gone wrong.","/emergency"],
["Evidence & lawful reporting","Preserve useful evidence without hacking, threatening, doxxing or unlawful tracking.","/emergency"]
];
export default function Learn(){return <main><Hero eyebrow="LEARN" title="Learn the habit behind the tool.">The learning system turns real-world situations into plain-language lessons, checklists and practice.</Hero><section className="section"><div className="grid">{topics.map(x=><Card key={x[0]} title={x[0]} href={x[2]}>{x[1]}</Card>)}</div></section></main>}
