import { useRecords } from '../components/chat/Records';
import '../assets/styles/CEODashboardPage.css';
import { useNavigate } from 'react-router-dom';

export default function CEODashboardPage() {
  const { records: chatRecords } = useRecords();
  const navigate = useNavigate();
  return (
<div id={"panel-dashboard"} className={"panel active"}>

<div className={"alert-strip"}>

<span >
{"⚠️"}
</span>
{' '}
<span >
<strong >
{"BRCGS Certificate"}
</strong>
{" expires in 28 days. "}
<strong >
{"Chamber 3 temperature"}
</strong>
{" deviation logged at 03:14. "}
<strong >
{"LC #LC-0092"}
</strong>
{" expires in 5 days."}
</span>

</div>
{' '}
<div className={"kpi-grid"}>

<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Procurement Today"}
</div>
{' '}
<div className={"kpi-value"}>
{"18,420"}
</div>
{' '}
<div className={"kpi-sub"}>
{"kg raw material · 6 lots"}
</div>
{' '}
<div className={"kpi-trend up"}>
{"↑ 12% vs yesterday"}
</div>

</div>
{' '}
<div className={"kpi-card teal"}>

<div className={"kpi-label"}>
{"Production Output"}
</div>
{' '}
<div className={"kpi-value"}>
{"11,650"}
</div>
{' '}
<div className={"kpi-sub"}>
{"kg finished goods today"}
</div>
{' '}
<div className={"kpi-trend up"}>
{"↑ Yield 63.2%"}
</div>

</div>
{' '}
<div className={"kpi-card gold"}>

<div className={"kpi-label"}>
{"Export Orders Active"}
</div>
{' '}
<div className={"kpi-value"}>
{"₹4.8 Cr"}
</div>
{' '}
<div className={"kpi-sub"}>
{"7 live orders · 3 countries"}
</div>
{' '}
<div className={"kpi-trend up"}>
{"↑ 2 shipped this week"}
</div>

</div>
{' '}
<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Cold Storage Stock"}
</div>
{' '}
<div className={"kpi-value"}>
{"94.2 MT"}
</div>
{' '}
<div className={"kpi-sub"}>
{"across 4 chambers"}
</div>
{' '}
<div className={"kpi-trend"}>
{"Utilization 78%"}
</div>

</div>
{' '}
<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Cash Position"}
</div>
{' '}
<div className={"kpi-value"}>
{"₹1.24 Cr"}
</div>
{' '}
<div className={"kpi-sub"}>
{"Net available"}
</div>
{' '}
<div className={"kpi-trend up"}>
{"↑ ₹18L received today"}
</div>

</div>
{' '}
<div className={"kpi-card red"}>

<div className={"kpi-label"}>
{"Supplier Advances"}
</div>
{' '}
<div className={"kpi-value"}>
{"₹38.5 L"}
</div>
{' '}
<div className={"kpi-sub"}>
{"Outstanding · 12 suppliers"}
</div>
{' '}
<div className={"kpi-trend down"}>
{"↑ 8% vs last week"}
</div>

</div>

</div>
{' '}
<div className={"main-side"}>

<div >

<div className={"card"}>

<div className={"card-head"}>

<div className={"card-title"}>
{"📈 Weekly Procurement vs Production (MT)"}
</div>
{' '}
<span className={"chip chip-teal"}>
{"Last 7 Days"}
</span>

</div>
{' '}
<div className={"card-body"}>

<div className="ceo-dashboard-1">

<span className="ceo-dashboard-2">
{"■ "}
<span className="ceo-dashboard-3">
{"Procurement"}
</span>
</span>
{' '}
<span className="ceo-dashboard-2">
{"■ "}
<span className="ceo-dashboard-4">
{"Production"}
</span>
</span>

</div>
{' '}
<div className="ceo-dashboard-5">

<div className="ceo-dashboard-6">

<div className="ceo-dashboard-7">

<div className="ceo-dashboard-8" />
{' '}
<div className="ceo-dashboard-9" />

</div>
{' '}
<div className="ceo-dashboard-10">
{"Mon"}
</div>

</div>
{' '}
<div className="ceo-dashboard-6">

<div className="ceo-dashboard-7">

<div className="ceo-dashboard-11" />
{' '}
<div className="ceo-dashboard-12" />

</div>
{' '}
<div className="ceo-dashboard-10">
{"Tue"}
</div>

</div>
{' '}
<div className="ceo-dashboard-6">

<div className="ceo-dashboard-7">

<div className="ceo-dashboard-13" />
{' '}
<div className="ceo-dashboard-14" />

</div>
{' '}
<div className="ceo-dashboard-10">
{"Wed"}
</div>

</div>
{' '}
<div className="ceo-dashboard-6">

<div className="ceo-dashboard-7">

<div className="ceo-dashboard-15" />
{' '}
<div className="ceo-dashboard-16" />

</div>
{' '}
<div className="ceo-dashboard-10">
{"Thu"}
</div>

</div>
{' '}
<div className="ceo-dashboard-6">

<div className="ceo-dashboard-7">

<div className="ceo-dashboard-17" />
{' '}
<div className="ceo-dashboard-18" />

</div>
{' '}
<div className="ceo-dashboard-10">
{"Fri"}
</div>

</div>
{' '}
<div className="ceo-dashboard-6">

<div className="ceo-dashboard-7">

<div className="ceo-dashboard-19" />
{' '}
<div className="ceo-dashboard-20" />

</div>
{' '}
<div className="ceo-dashboard-10">
{"Sat"}
</div>

</div>
{' '}
<div className="ceo-dashboard-6">

<div className="ceo-dashboard-7">

<div className="ceo-dashboard-21" />
{' '}
<div className="ceo-dashboard-22" />

</div>
{' '}
<div className="ceo-dashboard-10">
{"Sun"}
</div>

</div>

</div>

</div>

</div>
{' '}
<div className={"card"}>

<div className={"card-head"}>

<div className={"card-title"}>
{"🌍 Active Export Orders"}
</div>
{' '}
<button className={"btn btn-outline btn-sm"} onClick={() => navigate('/orders')}>
{"View All"}
</button>

</div>
{' '}
<div className={"card-body ceo-dashboard-23"}>

<table >

<thead >
<tr >

<th >
{"Order #"}
</th>
<th >
{"Customer"}
</th>
<th >
{"Country"}
</th>
<th >
{"Product"}
</th>
<th >
{"Qty (MT)"}
</th>
<th >
{"Status"}
</th>
<th >
{"P&L"}
</th>

</tr>
</thead>

<tbody >

<tr >

<td className={"mono"}>
{"ORD-1042"}
</td>

<td >
{"Seafresh GmbH"}
</td>

<td >
{"🇩🇪 Germany"}
</td>

<td >
{"Vannamei HLSO"}
</td>

<td className={"mono"}>
{"18.5"}
</td>

<td >
<span className={"chip chip-blue"}>
{"In Production"}
</span>
</td>

<td className={"mono ceo-dashboard-24"}>
{"+19.4%"}
</td>

</tr>

<tr >

<td className={"mono"}>
{"ORD-1041"}
</td>

<td >
{"Bluewaters LLC"}
</td>

<td >
{"🇺🇸 USA"}
</td>

<td >
{"Tiger Prawn PD"}
</td>

<td className={"mono"}>
{"24.0"}
</td>

<td >
<span className={"chip chip-green"}>
{"Shipped"}
</span>
</td>

<td className={"mono ceo-dashboard-24"}>
{"+21.2%"}
</td>

</tr>

<tr >

<td className={"mono"}>
{"ORD-1040"}
</td>

<td >
{"Tokyo Suisan"}
</td>

<td >
{"🇯🇵 Japan"}
</td>

<td >
{"Squid Rings IQF"}
</td>

<td className={"mono"}>
{"9.2"}
</td>

<td >
<span className={"chip chip-amber"}>
{"Awaiting LC"}
</span>
</td>

<td className={"mono ceo-dashboard-25"}>
{"—"}
</td>

</tr>

<tr >

<td className={"mono"}>
{"ORD-1039"}
</td>

<td >
{"Nordic Fish AS"}
</td>

<td >
{"🇳🇴 Norway"}
</td>

<td >
{"Vannamei HLSO"}
</td>

<td className={"mono"}>
{"30.0"}
</td>

<td >
<span className={"chip chip-teal"}>
{"Pre-Production"}
</span>
</td>

<td className={"mono ceo-dashboard-25"}>
{"Projected +17%"}
</td>

</tr>

</tbody>

</table>

</div>

</div>

</div>
{' '}
<div >

<div className={"card"}>

<div className={"card-head"}>
<div className={"card-title"}>
{"⚡ Activity Feed"}
</div>
</div>
{' '}
<div className={"card-body"}>
{chatRecords.feed.map((e) => <div className="timeline-item" key={e.id}><div className={'tl-dot ' + e.tone} /><div><div className="tl-text">{e.text}</div><div className="tl-time">{e.time} · via chat</div></div></div>)}

<div className={"timeline-item"}>

<div className={"tl-dot"} />
{' '}
<div >

<div className={"tl-text"}>
{"Batch PRD-0288 processing complete — 620 kg HLSO frozen"}
</div>
{' '}
<div className={"tl-time"}>
{"10:44 AM"}
</div>

</div>

</div>
{' '}
<div className={"timeline-item"}>

<div className={"tl-dot warn"} />
{' '}
<div >

<div className={"tl-text"}>
{"Chamber 3 temp deviation: -22°C → -18°C. Alert sent to plant supervisor"}
</div>
{' '}
<div className={"tl-time"}>
{"09:31 AM"}
</div>

</div>

</div>
{' '}
<div className={"timeline-item"}>

<div className={"tl-dot"} />
{' '}
<div >

<div className={"tl-text"}>
{"LC #LC-0091 confirmed. Bluewaters LLC · $84,000"}
</div>
{' '}
<div className={"tl-time"}>
{"08:55 AM"}
</div>

</div>

</div>
{' '}
<div className={"timeline-item"}>

<div className={"tl-dot"} />
{' '}
<div >

<div className={"tl-text"}>
{"Procurement Lot PL-0312: 4,200 kg Vannamei landed @ ₹182/kg"}
</div>
{' '}
<div className={"tl-time"}>
{"07:20 AM"}
</div>

</div>

</div>
{' '}
<div className={"timeline-item"}>

<div className={"tl-dot crit"} />
{' '}
<div >

<div className={"tl-text"}>
{"QC Rejection: Lot PL-0309 — microbiological limits exceeded. Quarantined"}
</div>
{' '}
<div className={"tl-time"}>
{"Yesterday 11:50 PM"}
</div>

</div>

</div>
{' '}
<div className={"timeline-item"}>

<div className={"tl-dot"} />
{' '}
<div >

<div className={"tl-text"}>
{"ORD-1041 shipped · BL issued · 2 containers HLSO"}
</div>
{' '}
<div className={"tl-time"}>
{"Yesterday 6:30 PM"}
</div>

</div>

</div>

</div>

</div>
{' '}
<div className={"card"}>

<div className={"card-head"}>
<div className={"card-title"}>
{"🌡 Cold Storage Status"}
</div>
</div>
{' '}
<div className={"card-body"}>

<div className={"stat-row"}>

<span className={"stat-label"}>
{"Chamber 1"}
</span>
{' '}
<span className={"temp-badge temp-ok ceo-dashboard-26"}>
{"-22.1°C ✓"}
</span>

</div>
{' '}
<div className={"stat-row"}>

<span className={"stat-label"}>
{"Chamber 2"}
</span>
{' '}
<span className={"temp-badge temp-ok ceo-dashboard-26"}>
{"-23.0°C ✓"}
</span>

</div>
{' '}
<div className={"stat-row"}>

<span className={"stat-label"}>
{"Chamber 3"}
</span>
{' '}
<span className={"temp-badge temp-warn ceo-dashboard-26"}>
{"-18.2°C ⚠"}
</span>

</div>
{' '}
<div className={"stat-row"}>

<span className={"stat-label"}>
{"Chamber 4"}
</span>
{' '}
<span className={"temp-badge temp-ok ceo-dashboard-26"}>
{"-21.8°C ✓"}
</span>

</div>

</div>

</div>

</div>

</div>

</div>
  );
}
