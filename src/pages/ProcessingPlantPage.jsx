import '../assets/styles/ProcessingPlantPage.css';


export default function ProcessingPlantPage() {
  
  return (
<div id={"panel-processing"} className={"panel active"}>

<div className={"kpi-grid"}>

<div className={"kpi-card teal"}>

<div className={"kpi-label"}>
{"Avg Yield Today"}
</div>
{' '}
<div className={"kpi-value"}>
{"63.2%"}
</div>
{' '}
<div className={"kpi-sub"}>
{"vs 61.8% target"}
</div>
{' '}
<div className={"kpi-trend up"}>
{"↑ Above target"}
</div>

</div>
{' '}
<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Active Batches"}
</div>
{' '}
<div className={"kpi-value"}>
{"4"}
</div>
{' '}
<div className={"kpi-sub"}>
{"in progress now"}
</div>

</div>
{' '}
<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Wastage Rate"}
</div>
{' '}
<div className={"kpi-value"}>
{"11.4%"}
</div>
{' '}
<div className={"kpi-sub"}>
{"vs 14% benchmark"}
</div>
{' '}
<div className={"kpi-trend up"}>
{"↑ Better than target"}
</div>

</div>
{' '}
<div className={"kpi-card gold"}>

<div className={"kpi-label"}>
{"Production Cost/kg"}
</div>
{' '}
<div className={"kpi-value"}>
{"₹42.80"}
</div>
{' '}
<div className={"kpi-sub"}>
{"Labour + utilities"}
</div>

</div>

</div>
{' '}
<div className={"two-col"}>

<div className={"card"}>

<div className={"card-head"}>

<div className={"card-title"}>
{"⚙️ Processing Batches"}
</div>
{' '}
<button className={"btn btn-primary btn-sm"}>
{"+ Create Batch"}
</button>

</div>
{' '}
<div className={"card-body processing-plant-1"}>

<table >

<thead >
<tr >

<th >
{"Batch #"}
</th>
<th >
{"Lot"}
</th>
<th >
{"Species"}
</th>
<th >
{"Input"}
</th>
<th >
{"Output"}
</th>
<th >
{"Yield"}
</th>
<th >
{"Status"}
</th>

</tr>
</thead>

<tbody >

<tr >

<td className={"mono"}>
{"PRD-0290"}
</td>

<td className={"mono"}>
{"PL-0312"}
</td>

<td >
{"Vannamei"}
</td>

<td className={"mono"}>
{"1,000 kg"}
</td>

<td className={"mono"}>
{"632 kg"}
</td>

<td >
<span className={"chip chip-green"}>
{"63.2%"}
</span>
</td>

<td >
<span className={"chip chip-blue"}>
{"In Progress"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"PRD-0289"}
</td>

<td className={"mono"}>
{"PL-0311"}
</td>

<td >
{"Tiger Prawn"}
</td>

<td className={"mono"}>
{"800 kg"}
</td>

<td className={"mono"}>
{"488 kg"}
</td>

<td >
<span className={"chip chip-green"}>
{"61.0%"}
</span>
</td>

<td >
<span className={"chip chip-blue"}>
{"In Progress"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"PRD-0288"}
</td>

<td className={"mono"}>
{"PL-0310"}
</td>

<td >
{"Squid"}
</td>

<td className={"mono"}>
{"1,200 kg"}
</td>

<td className={"mono"}>
{"980 kg"}
</td>

<td >
<span className={"chip chip-teal"}>
{"81.7%"}
</span>
</td>

<td >
<span className={"chip chip-green"}>
{"Complete"}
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
{"📊 Batch PRD-0290 — Yield Breakdown"}
</div>
</div>
{' '}
<div className={"card-body"}>

<div className="processing-plant-2">
{"Input: 1,000 kg Vannamei Shrimp"}
</div>
{' '}
<div className={"yield-bar"}>

<div className={"yb-seg processing-plant-3"}>
{"HLSO 620kg"}
</div>
{' '}
<div className={"yb-seg processing-plant-4"}>
{"Waste"}
</div>
{' '}
<div className={"yb-seg processing-plant-5"}>
{"By-prod"}
</div>

</div>
{' '}
<div className="processing-plant-6">

<div className="processing-plant-7">
<span className="processing-plant-8">
{"■"}
</span>
{" HLSO: 620 kg"}
</div>
{' '}
<div className="processing-plant-7">
<span className="processing-plant-9">
{"■"}
</span>
{" Waste: 140 kg"}
</div>
{' '}
<div className="processing-plant-7">
<span className="processing-plant-10">
{"■"}
</span>
{" By-product: 240 kg"}
</div>

</div>
{' '}
<hr className={"divider"} />
{' '}
<div className={"card-title processing-plant-11"}>
{"Cost Per Kg — Finished HLSO"}
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Raw Material Cost"}
</span>
<span className={"stat-val"}>
{"₹192.33"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Processing Labour"}
</span>
<span className={"stat-val"}>
{"₹22.40"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Packaging"}
</span>
<span className={"stat-val"}>
{"₹11.80"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Freezing & Utilities"}
</span>
<span className={"stat-val"}>
{"₹8.60"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Plant Overhead"}
</span>
<span className={"stat-val"}>
{"₹12.20"}
</span>
</div>
{' '}
<hr className={"divider"} />
{' '}
<div className={"stat-row"}>
<span className={"stat-label processing-plant-12"}>
{"Final Cost Per Kg"}
</span>
<span className={"stat-val processing-plant-13"}>
{"₹247.33"}
</span>
</div>

</div>

</div>

</div>

</div>
  );
}
