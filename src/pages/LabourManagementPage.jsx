import '../assets/styles/LabourManagementPage.css';


export default function LabourManagementPage() {
  
  return (
<div id={"panel-labour"} className={"panel active"}>

<div className={"kpi-grid"}>

<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Workers Today"}
</div>
{' '}
<div className={"kpi-value"}>
{"284"}
</div>
{' '}
<div className={"kpi-sub"}>
{"across 3 shifts"}
</div>

</div>
{' '}
<div className={"kpi-card teal"}>

<div className={"kpi-label"}>
{"Avg Productivity"}
</div>
{' '}
<div className={"kpi-value"}>
{"41.0 kg"}
</div>
{' '}
<div className={"kpi-sub"}>
{"per worker per shift"}
</div>

</div>
{' '}
<div className={"kpi-card gold"}>

<div className={"kpi-label"}>
{"Daily Wage Bill"}
</div>
{' '}
<div className={"kpi-value"}>
{"₹2.84 L"}
</div>
{' '}
<div className={"kpi-sub"}>
{"today"}
</div>

</div>
{' '}
<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Incentives Earned"}
</div>
{' '}
<div className={"kpi-value"}>
{"₹18,200"}
</div>
{' '}
<div className={"kpi-sub"}>
{"productivity bonuses today"}
</div>

</div>

</div>
{' '}
<div className={"two-col"}>

<div className={"card"}>

<div className={"card-head"}>

<div className={"card-title"}>
{"👷 Worker Productivity — Shift 1"}
</div>
{' '}
<span className={"chip chip-green"}>
{"Morning Shift"}
</span>

</div>
{' '}
<div className={"card-body labour-management-1"}>

<table >

<thead >
<tr >

<th >
{"Worker ID"}
</th>
<th >
{"Name"}
</th>
<th >
{"Batch"}
</th>
<th >
{"Kg Processed"}
</th>
<th >
{"Wage Type"}
</th>
<th >
{"Amount"}
</th>
<th >
{"Incentive"}
</th>

</tr>
</thead>

<tbody >

<tr >

<td className={"mono"}>
{"WRK-0481"}
</td>

<td >
{"Meena R."}
</td>

<td className={"mono"}>
{"PRD-0290"}
</td>

<td className={"mono"}>
{"480 kg"}
</td>

<td >
{"Piece-rate"}
</td>

<td className={"mono"}>
{"₹960"}
</td>

<td className={"mono labour-management-2"}>
{"₹120"}
</td>

</tr>

<tr >

<td className={"mono"}>
{"WRK-0482"}
</td>

<td >
{"Selvi K."}
</td>

<td className={"mono"}>
{"PRD-0290"}
</td>

<td className={"mono"}>
{"420 kg"}
</td>

<td >
{"Piece-rate"}
</td>

<td className={"mono"}>
{"₹840"}
</td>

<td className={"mono"}>
{"—"}
</td>

</tr>

<tr >

<td className={"mono"}>
{"WRK-0483"}
</td>

<td >
{"Ravi M."}
</td>

<td className={"mono"}>
{"PRD-0289"}
</td>

<td className={"mono"}>
{"390 kg"}
</td>

<td >
{"Daily"}
</td>

<td className={"mono"}>
{"₹650"}
</td>

<td className={"mono"}>
{"—"}
</td>

</tr>

<tr >

<td className={"mono"}>
{"WRK-0484"}
</td>

<td >
{"Lakshmi A."}
</td>

<td className={"mono"}>
{"PRD-0289"}
</td>

<td className={"mono"}>
{"510 kg"}
</td>

<td >
{"Piece-rate"}
</td>

<td className={"mono"}>
{"₹1,020"}
</td>

<td className={"mono labour-management-2"}>
{"₹180"}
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
{"📊 Shift Productivity Comparison"}
</div>
</div>
{' '}
<div className={"card-body"}>

<div className="labour-management-3">

<div className="labour-management-4">
<span >
{"Shift 1 (Morning)"}
</span>
<span className={"mono"}>
{"41.0 kg/worker"}
</span>
</div>
{' '}
<div className={"progress-wrap"}>
<div className={"progress-fill labour-management-5"} />
</div>

</div>
{' '}
<div className="labour-management-3">

<div className="labour-management-4">
<span >
{"Shift 2 (Afternoon)"}
</span>
<span className={"mono"}>
{"38.2 kg/worker"}
</span>
</div>
{' '}
<div className={"progress-wrap"}>
<div className={"progress-fill labour-management-6"} />
</div>

</div>
{' '}
<div >

<div className="labour-management-4">
<span >
{"Shift 3 (Night)"}
</span>
<span className={"mono"}>
{"34.8 kg/worker"}
</span>
</div>
{' '}
<div className={"progress-wrap"}>
<div className={"progress-fill labour-management-7"} />
</div>

</div>
{' '}
<hr className={"divider"} />
{' '}
<div className="labour-management-8">
{"Target: 50 kg/worker/shift"}
</div>

</div>

</div>

</div>

</div>
  );
}
