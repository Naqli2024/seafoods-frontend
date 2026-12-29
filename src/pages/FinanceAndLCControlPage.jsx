import '../assets/styles/FinanceAndLCControlPage.css';


export default function FinanceAndLCControlPage() {
  
  return (
<div id={"panel-finance"} className={"panel active"}>

<div className={"kpi-grid"}>

<div className={"kpi-card teal"}>

<div className={"kpi-label"}>
{"Receivables"}
</div>
{' '}
<div className={"kpi-value"}>
{"₹2.14 Cr"}
</div>
{' '}
<div className={"kpi-sub"}>
{"from 4 customers"}
</div>

</div>
{' '}
<div className={"kpi-card red"}>

<div className={"kpi-label"}>
{"Payables"}
</div>
{' '}
<div className={"kpi-value"}>
{"₹88 L"}
</div>
{' '}
<div className={"kpi-sub"}>
{"suppliers + service"}
</div>

</div>
{' '}
<div className={"kpi-card gold"}>

<div className={"kpi-label"}>
{"LC Exposure"}
</div>
{' '}
<div className={"kpi-value"}>
{"₹3.6 Cr"}
</div>
{' '}
<div className={"kpi-sub"}>
{"5 active LCs"}
</div>

</div>
{' '}
<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Cash Available"}
</div>
{' '}
<div className={"kpi-value"}>
{"₹1.24 Cr"}
</div>
{' '}
<div className={"kpi-sub"}>
{"net of payables"}
</div>

</div>

</div>
{' '}
<div className={"two-col"}>

<div className={"card"}>

<div className={"card-head"}>

<div className={"card-title"}>
{"🏦 Letter of Credit Register"}
</div>
{' '}
<button className={"btn btn-primary btn-sm"}>
{"+ New LC"}
</button>

</div>
{' '}
<div className={"card-body finance-and-lc-control-1"}>

<table >

<thead >
<tr >

<th >
{"LC #"}
</th>
<th >
{"Customer"}
</th>
<th >
{"Value"}
</th>
<th >
{"Currency"}
</th>
<th >
{"Issued"}
</th>
<th >
{"Expiry"}
</th>
<th >
{"Order"}
</th>
<th >
{"Utilised"}
</th>
<th >
{"Balance"}
</th>
<th >
{"Status"}
</th>

</tr>
</thead>

<tbody >

<tr >

<td className={"mono"}>
{"LC-0092"}
</td>

<td >
{"Seafresh GmbH"}
</td>

<td className={"mono"}>
{"$107,300"}
</td>

<td >
{"USD"}
</td>

<td className={"mono"}>
{"1 Jun"}
</td>

<td className={"mono finance-and-lc-control-2"}>
{"20 Jun ⚠"}
</td>

<td className={"mono"}>
{"ORD-1042"}
</td>

<td className={"mono"}>
{"$0"}
</td>

<td className={"mono"}>
{"$107,300"}
</td>

<td >
<span className={"chip chip-amber"}>
{"Open"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"LC-0091"}
</td>

<td >
{"Bluewaters LLC"}
</td>

<td className={"mono"}>
{"$172,800"}
</td>

<td >
{"USD"}
</td>

<td className={"mono"}>
{"15 May"}
</td>

<td className={"mono"}>
{"14 Aug"}
</td>

<td className={"mono"}>
{"ORD-1041"}
</td>

<td className={"mono"}>
{"$172,800"}
</td>

<td className={"mono"}>
{"$0"}
</td>

<td >
<span className={"chip chip-green"}>
{"Utilised"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"LC-0090"}
</td>

<td >
{"Nordic Fish AS"}
</td>

<td className={"mono"}>
{"$156,000"}
</td>

<td >
{"USD"}
</td>

<td className={"mono"}>
{"20 May"}
</td>

<td className={"mono"}>
{"19 Sep"}
</td>

<td className={"mono"}>
{"ORD-1039"}
</td>

<td className={"mono"}>
{"$0"}
</td>

<td className={"mono"}>
{"$156,000"}
</td>

<td >
<span className={"chip chip-blue"}>
{"Active"}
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
{"📅 Customer Advances"}
</div>
</div>
{' '}
<div className={"card-body finance-and-lc-control-1"}>

<table >

<thead >
<tr >
<th >
{"Customer"}
</th>
<th >
{"Advance"}
</th>
<th >
{"Order"}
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
{"Seafresh GmbH"}
</td>

<td className={"mono"}>
{"₹10L"}
</td>

<td className={"mono"}>
{"ORD-1042"}
</td>

<td className={"mono"}>
{"₹0"}
</td>

<td className={"mono finance-and-lc-control-3"}>
{"₹10L"}
</td>

</tr>

<tr >

<td >
{"Nordic Fish AS"}
</td>

<td className={"mono"}>
{"₹15L"}
</td>

<td className={"mono"}>
{"ORD-1039"}
</td>

<td className={"mono"}>
{"₹0"}
</td>

<td className={"mono finance-and-lc-control-3"}>
{"₹15L"}
</td>

</tr>

</tbody>

</table>

</div>

</div>

</div>

</div>
  );
}
