import { useRecords, ChatRow } from '../components/chat/Records';
import '../assets/styles/ProcurementManagementPage.css';


export default function ProcurementManagementPage() {
  const { records: chatRecords } = useRecords();
  
  return (
<div id={"panel-procurement"} className={"panel active"}>

<div className={"kpi-grid"}>

<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Today's Landings"}
</div>
{' '}
<div className={"kpi-value"}>
{"18,420 kg"}
</div>
{' '}
<div className={"kpi-sub"}>
{"6 procurement lots"}
</div>

</div>
{' '}
<div className={"kpi-card teal"}>

<div className={"kpi-label"}>
{"Avg Landed Cost"}
</div>
{' '}
<div className={"kpi-value"}>
{"₹189.4"}
</div>
{' '}
<div className={"kpi-sub"}>
{"per kg (all-in)"}
</div>

</div>
{' '}
<div className={"kpi-card gold"}>

<div className={"kpi-label"}>
{"Advance Outstanding"}
</div>
{' '}
<div className={"kpi-value"}>
{"₹38.5 L"}
</div>
{' '}
<div className={"kpi-sub"}>
{"12 suppliers"}
</div>

</div>
{' '}
<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Active Suppliers"}
</div>
{' '}
<div className={"kpi-value"}>
{"47"}
</div>
{' '}
<div className={"kpi-sub"}>
{"8 landing centers"}
</div>

</div>

</div>
{' '}
<div className={"two-col"}>

<div className={"card"}>

<div className={"card-head"}>

<div className={"card-title"}>
{"🐟 Recent Procurement Lots"}
</div>
{' '}
<button className={"btn btn-primary btn-sm"}>
{"+ New Purchase"}
</button>

</div>
{' '}
<div className={"card-body procurement-management-1"}>

<table >

<thead >
<tr >

<th >
{"Lot #"}
</th>
<th >
{"Species"}
</th>
<th >
{"Grade"}
</th>
<th >
{"Qty (kg)"}
</th>
<th >
{"Rate ₹/kg"}
</th>
<th >
{"Landed ₹/kg"}
</th>
<th >
{"Status"}
</th>

</tr>
</thead>

<tbody >
{chatRecords.lots.map((row) => <ChatRow key={row.id} cells={row.cells} />)}

<tr >

<td className={"mono"}>
{"PL-0312"}
</td>

<td >
{"Vannamei Shrimp"}
</td>

<td >
<span className={"chip chip-green"}>
{"A+"}
</span>
</td>

<td className={"mono"}>
{"4,200"}
</td>

<td className={"mono"}>
{"182.00"}
</td>

<td className={"mono"}>
{"192.40"}
</td>

<td >
<span className={"chip chip-green"}>
{"Accepted"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"PL-0311"}
</td>

<td >
{"Tiger Prawn"}
</td>

<td >
<span className={"chip chip-blue"}>
{"A"}
</span>
</td>

<td className={"mono"}>
{"2,800"}
</td>

<td className={"mono"}>
{"420.00"}
</td>

<td className={"mono"}>
{"438.20"}
</td>

<td >
<span className={"chip chip-green"}>
{"In Processing"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"PL-0310"}
</td>

<td >
{"Squid"}
</td>

<td >
<span className={"chip chip-blue"}>
{"A"}
</span>
</td>

<td className={"mono"}>
{"5,100"}
</td>

<td className={"mono"}>
{"95.00"}
</td>

<td className={"mono"}>
{"102.80"}
</td>

<td >
<span className={"chip chip-green"}>
{"Accepted"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"PL-0309"}
</td>

<td >
{"Vannamei Shrimp"}
</td>

<td >
<span className={"chip chip-red"}>
{"B"}
</span>
</td>

<td className={"mono"}>
{"1,600"}
</td>

<td className={"mono"}>
{"172.00"}
</td>

<td className={"mono"}>
{"180.50"}
</td>

<td >
<span className={"chip chip-red"}>
{"Quarantined"}
</span>
</td>

</tr>

</tbody>

</table>

</div>

</div>
{' '}
<div >

<div className={"card"}>

<div className={"card-head"}>
<div className={"card-title"}>
{"💰 Landed Cost Breakdown — PL-0312"}
</div>
</div>
{' '}
<div className={"card-body"}>

<div className={"stat-row"}>
<span className={"stat-label"}>
{"Raw Material (₹182 × 4200)"}
</span>
<span className={"stat-val"}>
{"₹7,64,400"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Transportation"}
</span>
<span className={"stat-val"}>
{"₹18,200"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Ice Cost"}
</span>
<span className={"stat-val"}>
{"₹4,200"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Commission (1.5%)"}
</span>
<span className={"stat-val"}>
{"₹11,466"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Labour Unloading"}
</span>
<span className={"stat-val"}>
{"₹6,300"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Handling Charges"}
</span>
<span className={"stat-val"}>
{"₹3,200"}
</span>
</div>
{' '}
<hr className={"divider"} />
{' '}
<div className={"stat-row"}>
<span className={"stat-label procurement-management-2"}>
{"Total Landed Cost"}
</span>
<span className={"stat-val procurement-management-3"}>
{"₹8,07,766"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label procurement-management-2"}>
{"Per Kg Cost"}
</span>
<span className={"stat-val procurement-management-3"}>
{"₹192.33"}
</span>
</div>

</div>

</div>
{' '}
<div className={"card"}>

<div className={"card-head"}>
<div className={"card-title"}>
{"📋 Supplier Ledger"}
</div>
</div>
{' '}
<div className={"card-body procurement-management-1"}>

<table >

<thead >
<tr >
<th >
{"Supplier"}
</th>
<th >
{"Advance"}
</th>
<th >
{"Settled"}
</th>
<th >
{"Balance"}
</th>
</tr>
</thead>

<tbody >

<tr >

<td >
{"Rajan Fisheries"}
</td>

<td className={"mono"}>
{"₹5,00,000"}
</td>

<td className={"mono"}>
{"₹3,20,000"}
</td>

<td className={"mono procurement-management-4"}>
{"₹1,80,000"}
</td>

</tr>

<tr >

<td >
{"Coastal Aqua"}
</td>

<td className={"mono"}>
{"₹8,00,000"}
</td>

<td className={"mono"}>
{"₹8,00,000"}
</td>

<td className={"mono procurement-management-3"}>
{"Nil"}
</td>

</tr>

<tr >

<td >
{"Bay Catchers"}
</td>

<td className={"mono"}>
{"₹3,50,000"}
</td>

<td className={"mono"}>
{"₹1,00,000"}
</td>

<td className={"mono procurement-management-4"}>
{"₹2,50,000"}
</td>

</tr>

</tbody>

</table>

</div>

</div>

</div>

</div>

</div>
  );
}
