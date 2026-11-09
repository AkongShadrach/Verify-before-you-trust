"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Globe2, MapPin, Languages, ShieldCheck, ChevronDown } from "lucide-react";

const countryCodes = `
AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ
BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ
CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ
DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR
GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY
HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP
KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY
MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ
NA NC NE NF NG NI NL NO NP NR NU NZ OM
PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA
RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ
TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ
UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS
XK YE YT ZA ZM ZW
`.trim().split(/\s+/);
const countryNames = new Intl.DisplayNames(["en"], { type: "region" });
const countries = countryCodes
  .map((code) => [code, countryNames.of(code) ?? code] as const)
  .filter(([, name]) => name.length > 2)
  .sort((a, b) => a[1].localeCompare(b[1]));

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

  async function submit(event: FormEvent<HTMLFormElement>) {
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
