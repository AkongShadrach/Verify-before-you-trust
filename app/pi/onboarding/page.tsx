"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Globe2, MapPin, Languages, ShieldCheck, ChevronDown } from "lucide-react";

const countries = [
  ["AF","Afghanistan"],["AL","Albania"],["DZ","Algeria"],["AR","Argentina"],["AU","Australia"],["AT","Austria"],["BD","Bangladesh"],["BE","Belgium"],["BJ","Benin"],["BR","Brazil"],["BG","Bulgaria"],["BF","Burkina Faso"],["BI","Burundi"],["KH","Cambodia"],["CM","Cameroon"],["CA","Canada"],["CL","Chile"],["CN","China"],["CO","Colombia"],["CD","DR Congo"],["DK","Denmark"],["EG","Egypt"],["ET","Ethiopia"],["FI","Finland"],["FR","France"],["DE","Germany"],["GH","Ghana"],["GR","Greece"],["IN","India"],["ID","Indonesia"],["IR","Iran"],["IQ","Iraq"],["IE","Ireland"],["IL","Israel"],["IT","Italy"],["CI","Ivory Coast"],["JP","Japan"],["KE","Kenya"],["MY","Malaysia"],["MX","Mexico"],["MA","Morocco"],["MZ","Mozambique"],["NP","Nepal"],["NL","Netherlands"],["NZ","New Zealand"],["NG","Nigeria"],["NO","Norway"],["PK","Pakistan"],["PE","Peru"],["PH","Philippines"],["PL","Poland"],["PT","Portugal"],["QA","Qatar"],["RO","Romania"],["RW","Rwanda"],["SA","Saudi Arabia"],["SN","Senegal"],["SG","Singapore"],["ZA","South Africa"],["KR","South Korea"],["ES","Spain"],["LK","Sri Lanka"],["SE","Sweden"],["CH","Switzerland"],["TZ","Tanzania"],["TH","Thailand"],["TR","Turkey"],["UG","Uganda"],["UA","Ukraine"],["AE","United Arab Emirates"],["GB","United Kingdom"],["US","United States"],["VN","Vietnam"],["ZM","Zambia"],["ZW","Zimbabwe"]
] as const;

export default function CyberTrustOnboardingPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [countryCode, setCountryCode] = useState("");
  const [region, setRegion] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const selectedCountry = useMemo(() => countries.find(([code]) => code === countryCode), [countryCode]);

  useEffect(() => {
    let active = true;
    fetch("/api/pi/auth", { method: "GET", cache: "no-store", credentials: "same-origin" })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (!response.ok || !data.authenticated || !data.user?.username) {
          window.location.replace("/");
          return;
        }
        if (!active) return;
        if (data.profile?.onboardingComplete) {
          router.replace("/pi/dashboard");
          return;
        }
        setUsername(data.user.username);
      })
      .catch(() => window.location.replace("/"))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [router]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedCountry) {
      setError("Please select your country to continue.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/pi/onboarding", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          countryCode: selectedCountry[0],
          countryName: selectedCountry[1],
          region,
          preferredLanguage: "en",
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "We could not save your preferences. Please try again.");
      router.replace("/pi/dashboard");
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Something went wrong. Please try again.");
      setSaving(false);
    }
  }

  if (loading) return <main className="ct-dashboard-loading"><div className="ct-loading-mark">C</div><p>Preparing your global CyberTrust experience…</p></main>;

  return (
    <main className="ct-dashboard-app ct-onboarding-app">
      <section className="ct-main-area ct-onboarding-main">
        <header className="ct-dashboard-topbar ct-onboarding-topbar">
          <a className="ct-logo" href="/pi"><span className="ct-logo-mark">C</span><span>Cyber<span>Trust</span></span></a>
          <span className="ct-network-pill"><i/> PI NETWORK · TESTNET</span>
        </header>
        <div className="ct-dashboard-content ct-onboarding-content">
          <div className="ct-onboarding-visual"><span><Globe2 size={30}/></span><i/><i/><i/></div>
          <div className="ct-onboarding-heading">
            <span className="ct-eyebrow">LET'S PERSONALISE YOUR EXPERIENCE</span>
            <h1>Welcome to CyberTrust<span>{username ? `, ${username}` : ""}.</span></h1>
            <p>Cyber threats are global, but the examples and guidance that help us stay safe can be local. Tell us where you want your learning experience to be centred.</p>
          </div>
          <form className="ct-onboarding-form" onSubmit={submit}>
            <label className="ct-onboarding-field">
              <span><Globe2 size={17}/> Country or territory</span>
              <div className="ct-onboarding-select-wrap">
                <select value={countryCode} onChange={(event) => setCountryCode(event.target.value)} required>
                  <option value="">Choose your country</option>
                  {countries.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
                </select>
                <ChevronDown size={18}/>
              </div>
              <small>Select the country you want CyberTrust to use for regional examples and case studies.</small>
            </label>
            <label className="ct-onboarding-field">
              <span><MapPin size={17}/> State, province or region <em>Optional</em></span>
              <input value={region} onChange={(event) => setRegion(event.target.value)} maxLength={100} placeholder="e.g. Rivers State, Ontario, Jakarta"/>
              <small>This helps us make selected examples more locally relevant. You can leave it blank.</small>
            </label>
            <div className="ct-onboarding-language">
              <span className="ct-onboarding-language-icon"><Languages size={19}/></span>
              <div><strong>Preferred language</strong><small>English · More languages will be added later.</small></div>
              <span className="ct-onboarding-language-value">EN</span>
            </div>
            <div className="ct-onboarding-privacy"><ShieldCheck size={17}/><p>Your selection personalises your content. It does not verify your physical location, affect Pi identity verification or limit access to global learning materials.</p></div>
            {error && <p className="ct-settings-error" role="alert">{error}</p>}
            <button className="ct-onboarding-submit" type="submit" disabled={saving || !countryCode}>{saving ? "Saving your preferences…" : "Continue to my Command Centre"} <ArrowRight size={19}/></button>
          </form>
          <p className="ct-onboarding-footer">You can change your country and region later in Settings.</p>
        </div>
      </section>
    </main>
  );
}
