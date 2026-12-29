import { useRecords, ChatRow } from '../components/chat/Records';
import '../assets/styles/ExportOrdersPage.css';


export default function ExportOrdersPage() {
  const { records: chatRecords } = useRecords();
  
  return (
<div id={"panel-orders"} className={"panel active"}>

<div className={"kpi-grid"}>

<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Total Order Value"}
</div>
{' '}
<div className={"kpi-value"}>
{"₹9.4 Cr"}
</div>
{' '}
<div className={"kpi-sub"}>
{"this quarter"}
</div>

</div>
{' '}
<div className={"kpi-card teal"}>

<div className={"kpi-label"}>
{"Shipped This Month"}
</div>
{' '}
<div className={"kpi-value"}>
{"₹3.2 Cr"}
</div>
{' '}
<div className={"kpi-sub"}>
{"4 containers"}
</div>

</div>
{' '}
<div className={"kpi-card gold"}>

<div className={"kpi-label"}>
{"Pending Dispatch"}
</div>
{' '}
<div className={"kpi-value"}>
{"₹4.8 Cr"}
</div>
{' '}
<div className={"kpi-sub"}>
{"3 orders"}
</div>

</div>
{' '}
<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Avg Margin"}
</div>
{' '}
<div className={"kpi-value"}>
{"18.7%"}
</div>
{' '}
<div className={"kpi-sub"}>
{"across all orders"}
</div>

</div>

</div>
{' '}
<div className={"card"}>

<div className={"card-head"}>

<div className={"card-title"}>
{"📦 Export Order Register"}
</div>
{' '}
<button className={"btn btn-primary btn-sm"}>
{"+ Create Order"}
</button>

</div>
{' '}
<div className={"card-body export-orders-1"}>

<table >

<thead >
<tr >

<th >
{"Order"}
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
{"Qty MT"}
</th>
<th >
{"Rate $/kg"}
</th>
<th >
{"Order Value"}
</th>
<th >
{"Linked LC"}
</th>
<th >
{"Linked Lot"}
</th>
<th >
{"Status"}
</th>
<th >
{"Margin"}
</th>

</tr>
</thead>

<tbody >
{chatRecords.orders.map((row) => <ChatRow key={row.id} cells={row.cells} />)}

<tr >

<td className={"mono"}>
{"ORD-1042"}
</td>

<td >
{"Seafresh GmbH"}
</td>

<td >
{"🇩🇪"}
</td>

<td >
{"Vannamei HLSO 26/30"}
</td>

<td className={"mono"}>
{"18.5"}
</td>

<td className={"mono"}>
{"$5.80"}
</td>

<td className={"mono"}>
{"₹88.4L"}
</td>

<td className={"mono"}>
{"LC-0092"}
</td>

<td className={"mono"}>
{"PL-0312"}
</td>

<td >
<span className={"chip chip-blue"}>
{"In Production"}
</span>
</td>

<td className={"mono export-orders-2"}>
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
{"🇺🇸"}
</td>

<td >
{"Tiger Prawn PD 16/20"}
</td>

<td className={"mono"}>
{"24.0"}
</td>

<td className={"mono"}>
{"$7.20"}
</td>

<td className={"mono"}>
{"₹1.44Cr"}
</td>

<td className={"mono"}>
{"LC-0091"}
</td>

<td className={"mono"}>
{"PL-0311"}
</td>

<td >
<span className={"chip chip-green"}>
{"Shipped"}
</span>
</td>

<td className={"mono export-orders-2"}>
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
{"🇯🇵"}
</td>

<td >
{"Squid Rings IQF"}
</td>

<td className={"mono"}>
{"9.2"}
</td>

<td className={"mono"}>
{"$4.10"}
</td>

<td className={"mono"}>
{"₹31.3L"}
</td>

<td className={"mono"}>
{"—"}
</td>

<td className={"mono"}>
{"PL-0310"}
</td>

<td >
<span className={"chip chip-amber"}>
{"Awaiting LC"}
</span>
</td>

<td className={"mono export-orders-3"}>
{"Pending"}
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
{"🇳🇴"}
</td>

<td >
{"Vannamei HLSO 31/40"}
</td>

<td className={"mono"}>
{"30.0"}
</td>

<td className={"mono"}>
{"$5.20"}
</td>

<td className={"mono"}>
{"₹1.29Cr"}
</td>

<td className={"mono"}>
{"LC-0090"}
</td>

<td className={"mono"}>
{"PL-0308"}
</td>

<td >
<span className={"chip chip-teal"}>
{"Pre-Production"}
</span>
</td>

<td className={"mono export-orders-3"}>
{"+17%"}
</td>

</tr>

</tbody>

</table>

</div>

</div>

</div>
  );
}
