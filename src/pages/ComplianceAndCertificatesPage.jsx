import '../assets/styles/ComplianceAndCertificatesPage.css';


export default function ComplianceAndCertificatesPage() {
  
  return (
<div id={"panel-compliance"} className={"panel active"}>

<div className={"alert-strip critical"}>

<span >
{"🚨"}
</span>
{' '}
<strong >
{"3 certificates require urgent attention:"}
</strong>
{" BRCGS (28 days), EIA Approval (45 days), Boiler Certificate (52 days) "}
</div>
{' '}
<div className={"kpi-grid"}>

<div className={"kpi-card teal"}>

<div className={"kpi-label"}>
{"Valid Certificates"}
</div>
{' '}
<div className={"kpi-value"}>
{"8"}
</div>
{' '}
<div className={"kpi-sub"}>
{"of 11 total"}
</div>

</div>
{' '}
<div className={"kpi-card red"}>

<div className={"kpi-label"}>
{"Expiring < 60 Days"}
</div>
{' '}
<div className={"kpi-value"}>
{"3"}
</div>
{' '}
<div className={"kpi-sub"}>
{"action required"}
</div>

</div>
{' '}
<div className={"kpi-card gold"}>

<div className={"kpi-label"}>
{"Expiring < 90 Days"}
</div>
{' '}
<div className={"kpi-value"}>
{"5"}
</div>
{' '}
<div className={"kpi-sub"}>
{"plan renewals"}
</div>

</div>

</div>
{' '}
<div className={"card"}>

<div className={"card-head"}>

<div className={"card-title"}>
{"📋 Certificate Validity Tracker"}
</div>
{' '}
<button className={"btn btn-primary btn-sm"}>
{"+ Add Certificate"}
</button>

</div>
{' '}
<div className={"card-body"}>

<div className={"cert-card"}>

<div >

<div className={"cert-name"}>
{"🏅 HACCP Certification"}
</div>
{' '}
<div className={"cert-date"}>
{"Issued: 12 Jan 2024 · Expires: 11 Jan 2027"}
</div>

</div>
{' '}
<span className={"chip chip-green"}>
{"Valid · 575 days"}
</span>

</div>
{' '}
<div className={"cert-card"}>

<div >

<div className={"cert-name"}>
{"🏅 BRCGS Food Safety"}
</div>
{' '}
<div className={"cert-date"}>
{"Issued: 15 Jul 2024 · Expires: 13 Jul 2025"}
</div>

</div>
{' '}
<span className={"chip chip-red"}>
{"⚠ Expires in 28 days"}
</span>

</div>
{' '}
<div className={"cert-card"}>

<div >

<div className={"cert-name"}>
{"🏅 ISO 22000:2018"}
</div>
{' '}
<div className={"cert-date"}>
{"Issued: 22 Mar 2023 · Expires: 21 Mar 2026"}
</div>

</div>
{' '}
<span className={"chip chip-green"}>
{"Valid · 279 days"}
</span>

</div>
{' '}
<div className={"cert-card"}>

<div >

<div className={"cert-name"}>
{"🏅 FSSAI License"}
</div>
{' '}
<div className={"cert-date"}>
{"Issued: 1 Apr 2022 · Expires: 31 Mar 2027"}
</div>

</div>
{' '}
<span className={"chip chip-green"}>
{"Valid · 288 days"}
</span>

</div>
{' '}
<div className={"cert-card"}>

<div >

<div className={"cert-name"}>
{"🏅 MPEDA Registration"}
</div>
{' '}
<div className={"cert-date"}>
{"Issued: 10 Aug 2023 · Expires: 9 Aug 2026"}
</div>

</div>
{' '}
<span className={"chip chip-teal"}>
{"Valid · 55 days"}
</span>

</div>
{' '}
<div className={"cert-card"}>

<div >

<div className={"cert-name"}>
{"🏅 EIA Environmental Approval"}
</div>
{' '}
<div className={"cert-date"}>
{"Issued: 28 Apr 2021 · Expires: 30 Jul 2025"}
</div>

</div>
{' '}
<span className={"chip chip-red"}>
{"⚠ Expires in 45 days"}
</span>

</div>
{' '}
<div className={"cert-card"}>

<div >

<div className={"cert-name"}>
{"🏅 Export License (DGFT)"}
</div>
{' '}
<div className={"cert-date"}>
{"Issued: 1 Apr 2025 · Expires: 31 Mar 2026"}
</div>

</div>
{' '}
<span className={"chip chip-green"}>
{"Valid · 289 days"}
</span>

</div>
{' '}
<div className={"cert-card"}>

<div >

<div className={"cert-name"}>
{"🏅 Pollution Control Certificate"}
</div>
{' '}
<div className={"cert-date"}>
{"Issued: 15 Feb 2024 · Expires: 14 Feb 2026"}
</div>

</div>
{' '}
<span className={"chip chip-green"}>
{"Valid · 244 days"}
</span>

</div>
{' '}
<div className={"cert-card"}>

<div >

<div className={"cert-name"}>
{"🏅 Boiler Certificate"}
</div>
{' '}
<div className={"cert-date"}>
{"Issued: 6 Aug 2023 · Expires: 7 Aug 2025"}
</div>

</div>
{' '}
<span className={"chip chip-red"}>
{"⚠ Expires in 52 days"}
</span>

</div>

</div>

</div>

</div>
  );
}
