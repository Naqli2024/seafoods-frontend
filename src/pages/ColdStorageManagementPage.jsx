import { useRecords, ChatRow } from '../components/chat/Records';
import '../assets/styles/ColdStorageManagementPage.css';


export default function ColdStorageManagementPage() {
  const { records: chatRecords } = useRecords();
  
  return (
<div id={"panel-coldstorage"} className={"panel active"}>

<div className={"alert-strip critical"}>

<span >
{"⚠️"}
</span>
{' '}
<strong >
{"Chamber 3 temperature deviation"}
</strong>
{" detected at 03:14 AM — current temp -18.2°C (target -22°C). Supervisor notified. "}
</div>
{' '}
<div className={"kpi-grid"}>

<div className={"kpi-card teal"}>

<div className={"kpi-label"}>
{"Total Capacity"}
</div>
{' '}
<div className={"kpi-value"}>
{"115 MT"}
</div>
{' '}
<div className={"kpi-sub"}>
{"across 4 chambers"}
</div>

</div>
{' '}
<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Current Stock"}
</div>
{' '}
<div className={"kpi-value"}>
{"94.2 MT"}
</div>
{' '}
<div className={"kpi-sub"}>
{"81.9% utilization"}
</div>

</div>
{' '}
<div className={"kpi-card gold"}>

<div className={"kpi-label"}>
{"Power Consumption"}
</div>
{' '}
<div className={"kpi-value"}>
{"1,840 kWh"}
</div>
{' '}
<div className={"kpi-sub"}>
{"today · ₹18,400 cost"}
</div>

</div>
{' '}
<div className={"kpi-card red"}>

<div className={"kpi-label"}>
{"Active Alerts"}
</div>
{' '}
<div className={"kpi-value"}>
{"1"}
</div>
{' '}
<div className={"kpi-sub"}>
{"Chamber 3 temp deviation"}
</div>

</div>
{' '}
<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Expiring ≤ 30 Days"}
</div>
{' '}
<div className={"kpi-value"}>
{"4.2 MT"}
</div>
{' '}
<div className={"kpi-sub"}>
{"priority dispatch needed"}
</div>

</div>
{' '}
<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Door Opens Today"}
</div>
{' '}
<div className={"kpi-value"}>
{"38"}
</div>
{' '}
<div className={"kpi-sub"}>
{"across all chambers"}
</div>

</div>

</div>
{' '}

{' '}
<div className="cold-storage-management-1">

<div className={"card cold-storage-management-2"}>

<div className={"card-body cold-storage-management-3"}>

<div className="cold-storage-management-4">
{"Chamber 1"}
</div>
{' '}
<div className="cold-storage-management-5">
{"-22.1°C"}
</div>
{' '}
<div className="cold-storage-management-6">
{"● Normal"}
</div>
{' '}
<hr className={"divider cold-storage-management-7"} />
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Stock"}
</span>
<span className={"stat-val"}>
{"34.0 MT"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Capacity"}
</span>
<span className={"stat-val"}>
{"40 MT"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Utilization"}
</span>
<span className={"stat-val"}>
{"85%"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Door Opens"}
</span>
<span className={"stat-val"}>
{"12 today"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Power"}
</span>
<span className={"stat-val"}>
{"480 kWh"}
</span>
</div>
{' '}
<div className="cold-storage-management-8">

<div className="cold-storage-management-9">
{"Utilization"}
</div>
{' '}
<div className={"progress-wrap"}>
<div className={"progress-fill cold-storage-management-10"} />
</div>

</div>

</div>

</div>
{' '}
<div className={"card cold-storage-management-2"}>

<div className={"card-body cold-storage-management-3"}>

<div className="cold-storage-management-4">
{"Chamber 2"}
</div>
{' '}
<div className="cold-storage-management-5">
{"-23.0°C"}
</div>
{' '}
<div className="cold-storage-management-6">
{"● Normal"}
</div>
{' '}
<hr className={"divider cold-storage-management-7"} />
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Stock"}
</span>
<span className={"stat-val"}>
{"16.4 MT"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Capacity"}
</span>
<span className={"stat-val"}>
{"30 MT"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Utilization"}
</span>
<span className={"stat-val"}>
{"55%"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Door Opens"}
</span>
<span className={"stat-val"}>
{"8 today"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Power"}
</span>
<span className={"stat-val"}>
{"390 kWh"}
</span>
</div>
{' '}
<div className="cold-storage-management-8">

<div className="cold-storage-management-9">
{"Utilization"}
</div>
{' '}
<div className={"progress-wrap"}>
<div className={"progress-fill cold-storage-management-11"} />
</div>

</div>

</div>

</div>
{' '}
<div className={"card cold-storage-management-12"}>

<div className={"card-body cold-storage-management-3"}>

<div className="cold-storage-management-4">
{"Chamber 3 ⚠"}
</div>
{' '}
<div className="cold-storage-management-13">
{"-18.2°C"}
</div>
{' '}
<div className="cold-storage-management-14">
{"● Deviation Alert"}
</div>
{' '}
<hr className={"divider cold-storage-management-7"} />
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Stock"}
</span>
<span className={"stat-val"}>
{"19.6 MT"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Capacity"}
</span>
<span className={"stat-val"}>
{"25 MT"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Utilization"}
</span>
<span className={"stat-val"}>
{"78%"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Door Opens"}
</span>
<span className={"stat-val"}>
{"11 today"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Power"}
</span>
<span className={"stat-val"}>
{"560 kWh"}
</span>
</div>
{' '}
<div className="cold-storage-management-8">

<div className="cold-storage-management-9">
{"Utilization"}
</div>
{' '}
<div className={"progress-wrap"}>
<div className={"progress-fill cold-storage-management-15"} />
</div>

</div>

</div>

</div>
{' '}
<div className={"card cold-storage-management-2"}>

<div className={"card-body cold-storage-management-3"}>

<div className="cold-storage-management-4">
{"Chamber 4"}
</div>
{' '}
<div className="cold-storage-management-5">
{"-21.8°C"}
</div>
{' '}
<div className="cold-storage-management-6">
{"● Normal"}
</div>
{' '}
<hr className={"divider cold-storage-management-7"} />
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Stock"}
</span>
<span className={"stat-val"}>
{"12.4 MT"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Capacity"}
</span>
<span className={"stat-val"}>
{"20 MT"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Utilization"}
</span>
<span className={"stat-val"}>
{"62%"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Door Opens"}
</span>
<span className={"stat-val"}>
{"7 today"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Power"}
</span>
<span className={"stat-val"}>
{"410 kWh"}
</span>
</div>
{' '}
<div className="cold-storage-management-8">

<div className="cold-storage-management-9">
{"Utilization"}
</div>
{' '}
<div className={"progress-wrap"}>
<div className={"progress-fill cold-storage-management-16"} />
</div>

</div>

</div>

</div>

</div>
{' '}
<div className={"two-col"}>

<div className={"card"}>

<div className={"card-head"}>

<div className={"card-title"}>
{"🌡️ Temperature Log — Chamber 3 (Last 24 hrs)"}
</div>
{' '}
<span className={"chip chip-red"}>
{"Deviation Active"}
</span>

</div>
{' '}
<div className={"card-body"}>

<div className="cold-storage-management-17">


{' '}
<div className="cold-storage-management-18">

<div className="cold-storage-management-19" />
{' '}
<div className="cold-storage-management-20">
{"00:00"}
</div>

</div>
{' '}
<div className="cold-storage-management-18">

<div className="cold-storage-management-21" />
{' '}
<div className="cold-storage-management-20">
{"03:00"}
</div>

</div>
{' '}
<div className="cold-storage-management-18">

<div className="cold-storage-management-22" />
{' '}
<div className="cold-storage-management-23">
{"03:14⚠"}
</div>

</div>
{' '}
<div className="cold-storage-management-18">

<div className="cold-storage-management-24" />
{' '}
<div className="cold-storage-management-23">
{"06:00"}
</div>

</div>
{' '}
<div className="cold-storage-management-18">

<div className="cold-storage-management-25" />
{' '}
<div className="cold-storage-management-20">
{"09:00"}
</div>

</div>
{' '}
<div className="cold-storage-management-18">

<div className="cold-storage-management-26" />
{' '}
<div className="cold-storage-management-20">
{"12:00"}
</div>

</div>
{' '}
<div className="cold-storage-management-18">

<div className="cold-storage-management-27" />
{' '}
<div className="cold-storage-management-20">
{"Now"}
</div>

</div>

</div>
{' '}
<div className="cold-storage-management-28">

<span >
<span className="cold-storage-management-29">
{"■"}
</span>
{" Normal (-22°C)"}
</span>
{' '}
<span >
<span className="cold-storage-management-30">
{"■"}
</span>
{" Deviation"}
</span>
{' '}
<span >
<span className="cold-storage-management-31">
{"■"}
</span>
{" Recovering"}
</span>

</div>

</div>

</div>
{' '}
<div className={"card"}>

<div className={"card-head"}>
<div className={"card-title"}>
{"⚡ Temperature Alert Log"}
</div>
</div>
{' '}
<div className={"card-body cold-storage-management-32"}>

<table >

<thead >
<tr >
<th >
{"Date/Time"}
</th>
<th >
{"Chamber"}
</th>
<th >
{"Trigger Temp"}
</th>
<th >
{"Target"}
</th>
<th >
{"Duration"}
</th>
<th >
{"Status"}
</th>
</tr>
</thead>

<tbody >
{chatRecords.temps.map((row) => <ChatRow key={row.id} cells={row.cells} />)}

<tr >

<td className={"mono"}>
{"15 Jun 03:14"}
</td>

<td className={"mono"}>
{"CH-03"}
</td>

<td className={"mono cold-storage-management-30"}>
{"-18.2°C"}
</td>

<td className={"mono"}>
{"-22°C"}
</td>

<td className={"mono"}>
{"7h 30m"}
</td>

<td >
<span className={"chip chip-amber"}>
{"Ongoing"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"10 Jun 14:22"}
</td>

<td className={"mono"}>
{"CH-01"}
</td>

<td className={"mono cold-storage-management-30"}>
{"-19.5°C"}
</td>

<td className={"mono"}>
{"-22°C"}
</td>

<td className={"mono"}>
{"45 min"}
</td>

<td >
<span className={"chip chip-green"}>
{"Resolved"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"5 Jun 22:10"}
</td>

<td className={"mono"}>
{"CH-02"}
</td>

<td className={"mono cold-storage-management-30"}>
{"-20.1°C"}
</td>

<td className={"mono"}>
{"-22°C"}
</td>

<td className={"mono"}>
{"20 min"}
</td>

<td >
<span className={"chip chip-green"}>
{"Resolved"}
</span>
</td>

</tr>

</tbody>

</table>

</div>

</div>

</div>
{' '}
<div className={"two-col"}>

<div className={"card"}>

<div className={"card-head"}>

<div className={"card-title"}>
{"📦 Products Nearing Expiry"}
</div>
{' '}
<span className={"chip chip-amber"}>
{"Requires Dispatch Priority"}
</span>

</div>
{' '}
<div className={"card-body cold-storage-management-32"}>

<table >

<thead >
<tr >

<th >
{"Batch"}
</th>
<th >
{"Product"}
</th>
<th >
{"Chamber"}
</th>
<th >
{"Qty (MT)"}
</th>
<th >
{"MFG Date"}
</th>
<th >
{"Best Before"}
</th>
<th >
{"Days Left"}
</th>

</tr>
</thead>

<tbody >

<tr >

<td className={"mono"}>
{"PRD-0271"}
</td>

<td >
{"Vannamei HLSO 31/40"}
</td>

<td className={"mono"}>
{"CH-03"}
</td>

<td className={"mono"}>
{"2.4"}
</td>

<td className={"mono"}>
{"16 Jun 2024"}
</td>

<td className={"mono"}>
{"16 Jun 2025"}
</td>

<td >
<span className={"chip chip-red"}>
{"1 day!"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"PRD-0275"}
</td>

<td >
{"Tiger Prawn PD"}
</td>

<td className={"mono"}>
{"CH-02"}
</td>

<td className={"mono"}>
{"0.8"}
</td>

<td className={"mono"}>
{"25 Jun 2024"}
</td>

<td className={"mono"}>
{"25 Jun 2025"}
</td>

<td >
<span className={"chip chip-amber"}>
{"10 days"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"PRD-0278"}
</td>

<td >
{"Squid Rings IQF"}
</td>

<td className={"mono"}>
{"CH-01"}
</td>

<td className={"mono"}>
{"1.0"}
</td>

<td className={"mono"}>
{"1 Jul 2024"}
</td>

<td className={"mono"}>
{"1 Jul 2025"}
</td>

<td >
<span className={"chip chip-amber"}>
{"16 days"}
</span>
</td>

</tr>

</tbody>

</table>

</div>

</div>
{' '}
<div className={"card"}>

<div className={"card-head"}>
<div className={"card-title"}>
{"🚪 Door Opening Log"}
</div>
</div>
{' '}
<div className={"card-body cold-storage-management-32"}>

<table >

<thead >
<tr >
<th >
{"Time"}
</th>
<th >
{"Chamber"}
</th>
<th >
{"Opened By"}
</th>
<th >
{"Purpose"}
</th>
<th >
{"Duration"}
</th>
</tr>
</thead>

<tbody >

<tr >

<td className={"mono"}>
{"10:44 AM"}
</td>

<td className={"mono"}>
{"CH-01"}
</td>

<td >
{"Store Keeper"}
</td>

<td >
{"Stock In — PRD-0290"}
</td>

<td className={"mono"}>
{"4 min"}
</td>

</tr>

<tr >

<td className={"mono"}>
{"08:20 AM"}
</td>

<td className={"mono"}>
{"CH-02"}
</td>

<td >
{"Dispatch Team"}
</td>

<td >
{"Dispatch ORD-1041"}
</td>

<td className={"mono"}>
{"22 min"}
</td>

</tr>

<tr >

<td className={"mono"}>
{"07:05 AM"}
</td>

<td className={"mono"}>
{"CH-03"}
</td>

<td >
{"QA Team"}
</td>

<td >
{"Sample for QC test"}
</td>

<td className={"mono"}>
{"3 min"}
</td>

</tr>

</tbody>

</table>

</div>

</div>

</div>
{' '}
<div className={"card"}>

<div className={"card-head"}>
<div className={"card-title"}>
{"⚡ Daily Power Consumption by Chamber"}
</div>
</div>
{' '}
<div className={"card-body"}>

<div className="cold-storage-management-33">

<div className="cold-storage-management-34">

<div className="cold-storage-management-35">
{"480"}
</div>
{' '}
<div className="cold-storage-management-36" />
{' '}
<div className="cold-storage-management-37">
{"CH-01"}
</div>

</div>
{' '}
<div className="cold-storage-management-34">

<div className="cold-storage-management-35">
{"390"}
</div>
{' '}
<div className="cold-storage-management-38" />
{' '}
<div className="cold-storage-management-37">
{"CH-02"}
</div>

</div>
{' '}
<div className="cold-storage-management-34">

<div className="cold-storage-management-39">
{"560"}
</div>
{' '}
<div className="cold-storage-management-40" />
{' '}
<div className="cold-storage-management-41">
{"CH-03 ⚠"}
</div>

</div>
{' '}
<div className="cold-storage-management-34">

<div className="cold-storage-management-35">
{"410"}
</div>
{' '}
<div className="cold-storage-management-42" />
{' '}
<div className="cold-storage-management-37">
{"CH-04"}
</div>

</div>

</div>
{' '}
<div className="cold-storage-management-43">
{"kWh consumed today · CH-03 elevated due to compressor compensating for deviation"}
</div>

</div>

</div>

</div>
  );
}
