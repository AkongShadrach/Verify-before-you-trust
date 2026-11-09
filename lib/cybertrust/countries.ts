const countryCodes = `
AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ
BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ
CA CC CD CF CG CH CI CL CM CN CO CR CU CV CW CX CY CZ
DE DJ DK DM DO DZ EC EE EG ES FI FJ FK FO FR
GA GB GD GE GF GH GI GL GM GN GQ GR GT GU GW GY
HK HN HR HT HU ID IE IL IN IQ IR IS IT JM JO JP
KE KG KH KI KM KN KR KW KZ LA LB LC LI LK LR LS LT LU LV LY
MA MC MD ME MF MG MH MK ML MM MN MO MQ MR MT MU MV MW MX MY MZ
NA NC NE NG NI NL NO NP NZ OM
PA PE PF PG PH PK PL PT PW PY QA
RE RO RS RW SA SC SD SE SG SI SK SL SM SN SO SR SS ST SV SY SZ
TC TD TG TH TJ TL TM TN TO TR TT TW TZ
UA UG US UY UZ VC VE VN VU WS
YE ZA ZM ZW
`.trim().split(/\s+/);

const regionNames = new Intl.DisplayNames(["en"], { type: "region" });

export const CYBERTRUST_COUNTRIES = countryCodes
  .map((code) => [code, regionNames.of(code) ?? code] as const)
  .filter(([, name]) => name.length > 2)
  .sort((a, b) => a[1].localeCompare(b[1]));
