import '../assets/styles/LivePAndLPage.css';


export default function LivePAndLPage() {
  
  return (
<div id={"panel-pnl"} className={"panel active"}>

<div className={"kpi-grid"}>

<div className={"kpi-card teal"}>

<div className={"kpi-label"}>
{"Total Revenue (QTD)"}
</div>
{' '}
<div className={"kpi-value"}>
{"₹9.4 Cr"}
</div>
{' '}
<div className={"kpi-sub"}>
{"Q1 FY 2025-26"}
</div>

</div>
{' '}
<div className={"kpi-card red"}>

<div className={"kpi-label"}>
{"Total COGS"}
</div>
{' '}
<div className={"kpi-value"}>
{"₹7.64 Cr"}
</div>
{' '}
<div className={"kpi-sub"}>
{"Raw + Processing + Freight"}
</div>

</div>
{' '}
<div className={"kpi-card gold"}>

<div className={"kpi-label"}>
{"Gross Profit"}
</div>
{' '}
<div className={"kpi-value"}>
{"₹1.76 Cr"}
</div>
{' '}
<div className={"kpi-sub"}>
{"Gross margin 18.7%"}
</div>

</div>
{' '}
<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Best Margin Order"}
</div>
{' '}
<div className={"kpi-value"}>
{"21.2%"}
</div>
{' '}
<div className={"kpi-sub"}>
{"ORD-1041 USA Tiger Prawn"}
</div>

</div>

</div>
{' '}
<div className={"two-col"}>

<div className={"card"}>

<div className={"card-head"}>
<div className={"card-title"}>
{"💹 Order P&L — ORD-1041 (USA Bluewaters LLC)"}
</div>
</div>
{' '}
<div className={"card-body"}>

<div className={"pl-row"}>
<span className={"pl-label"}>
{"Revenue (24 MT Tiger Prawn PD)"}
</span>
<span className={"pl-val live-p-and-l-1"}>
{"₹1,44,00,000"}
</span>
</div>
{' '}
<div className={"pl-row"}>
<span className={"pl-label"}>
{"Raw Material Cost"}
</span>
<span className={"pl-val pl-neg"}>
{"– ₹85,20,000"}
</span>
</div>
{' '}
<div className={"pl-row"}>
<span className={"pl-label"}>
{"Processing Cost"}
</span>
<span className={"pl-val pl-neg"}>
{"– ₹13,20,000"}
</span>
</div>
{' '}
<div className={"pl-row"}>
<span className={"pl-label"}>
{"Packaging"}
</span>
<span className={"pl-val pl-neg"}>
{"– ₹6,60,000"}
</span>
</div>
{' '}
<div className={"pl-row"}>
<span className={"pl-label"}>
{"Freight & Insurance"}
</span>
<span className={"pl-val pl-neg"}>
{"– ₹8,40,000"}
</span>
</div>
{' '}
<div className={"pl-row"}>
<span className={"pl-label"}>
{"Finance Cost (LC)"}
</span>
<span className={"pl-val pl-neg"}>
{"– ₹3,00,000"}
</span>
</div>
{' '}
<div className={"pl-row"}>

<span className={"pl-label"}>
{"Net Profit"}
</span>
{' '}
<span className={"pl-val pl-pos live-p-and-l-2"}>
{"₹30,60,000 (21.2%)"}
</span>

</div>

</div>

</div>
{' '}
<div className={"card"}>

<div className={"card-head"}>
<div className={"card-title"}>
{"🌍 P&L by Country"}
</div>
</div>
{' '}
<div className={"card-body live-p-and-l-3"}>

<table >

<thead >
<tr >
<th >
{"Country"}
</th>
<th >
{"Revenue"}
</th>
<th >
{"Margin"}
</th>
<th >
{"Orders"}
</th>
</tr>
</thead>

<tbody >

<tr >

<td >
{"🇺🇸 USA"}
</td>

<td className={"mono"}>
{"₹4.2 Cr"}
</td>

<td >
<span className={"chip chip-green"}>
{"21.4%"}
</span>
</td>

<td className={"mono"}>
{"3"}
</td>

</tr>

<tr >

<td >
{"🇩🇪 Germany"}
</td>

<td className={"mono"}>
{"₹2.8 Cr"}
</td>

<td >
<span className={"chip chip-green"}>
{"18.9%"}
</span>
</td>

<td className={"mono"}>
{"2"}
</td>

</tr>

<tr >

<td >
{"🇯🇵 Japan"}
</td>

<td className={"mono"}>
{"₹1.3 Cr"}
</td>

<td >
<span className={"chip chip-amber"}>
{"14.2%"}
</span>
</td>

<td className={"mono"}>
{"2"}
</td>

</tr>

<tr >

<td >
{"🇳🇴 Norway"}
</td>

<td className={"mono"}>
{"₹1.1 Cr"}
</td>

<td >
<span className={"chip chip-amber"}>
{"17.0%"}
</span>
</td>

<td className={"mono"}>
{"1"}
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
{"📊 P&L by Product SKU"}
</div>
</div>
{' '}
<div className={"card-body live-p-and-l-3"}>

<table >

<thead >
<tr >

<th >
{"SKU"}
</th>
<th >
{"Revenue"}
</th>
<th >
{"Raw Material"}
</th>
<th >
{"Processing"}
</th>
<th >
{"Packaging"}
</th>
<th >
{"Freight"}
</th>
<th >
{"Net Profit"}
</th>
<th >
{"Margin"}
</th>

</tr>
</thead>

<tbody >

<tr >

<td >
{"Vannamei HLSO 26/30"}
</td>

<td className={"mono"}>
{"₹3.8 Cr"}
</td>

<td className={"mono"}>
{"₹2.28 Cr"}
</td>

<td className={"mono"}>
{"₹36L"}
</td>

<td className={"mono"}>
{"₹18L"}
</td>

<td className={"mono"}>
{"₹24L"}
</td>

<td className={"mono pl-pos"}>
{"₹74L"}
</td>

<td >
<span className={"chip chip-green"}>
{"19.5%"}
</span>
</td>

</tr>

<tr >

<td >
{"Tiger Prawn PD 16/20"}
</td>

<td className={"mono"}>
{"₹2.9 Cr"}
</td>

<td className={"mono"}>
{"₹1.74 Cr"}
</td>

<td className={"mono"}>
{"₹26L"}
</td>

<td className={"mono"}>
{"₹13L"}
</td>

<td className={"mono"}>
{"₹17L"}
</td>

<td className={"mono pl-pos"}>
{"₹61.5L"}
</td>

<td >
<span className={"chip chip-green"}>
{"21.2%"}
</span>
</td>

</tr>

<tr >

<td >
{"Squid Rings IQF"}
</td>

<td className={"mono"}>
{"₹1.3 Cr"}
</td>

<td className={"mono"}>
{"₹72L"}
</td>

<td className={"mono"}>
{"₹11L"}
</td>

<td className={"mono"}>
{"₹7L"}
</td>

<td className={"mono"}>
{"₹9L"}
</td>

<td className={"mono pl-pos"}>
{"₹18.5L"}
</td>

<td >
<span className={"chip chip-amber"}>
{"14.2%"}
</span>
</td>

</tr>

</tbody>

</table>

</div>

</div>

</div>
  );
}
