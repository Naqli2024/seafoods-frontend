import '../assets/styles/InventoryAndColdStoragePage.css';


export default function InventoryAndColdStoragePage() {
  
  return (
<div id={"panel-inventory"} className={"panel active"}>

<div className={"kpi-grid"}>

<div className={"kpi-card teal"}>

<div className={"kpi-label"}>
{"Total Cold Storage"}
</div>
{' '}
<div className={"kpi-value"}>
{"94.2 MT"}
</div>
{' '}
<div className={"kpi-sub"}>
{"across 4 chambers"}
</div>

</div>
{' '}
<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Stock Value"}
</div>
{' '}
<div className={"kpi-value"}>
{"₹2.34 Cr"}
</div>
{' '}
<div className={"kpi-sub"}>
{"at production cost"}
</div>

</div>
{' '}
<div className={"kpi-card gold"}>

<div className={"kpi-label"}>
{"Expiring Soon"}
</div>
{' '}
<div className={"kpi-value"}>
{"4.2 MT"}
</div>
{' '}
<div className={"kpi-sub"}>
{"within 30 days"}
</div>

</div>
{' '}
<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Chamber Utilization"}
</div>
{' '}
<div className={"kpi-value"}>
{"78%"}
</div>
{' '}
<div className={"kpi-sub"}>
{"2 of 4 near capacity"}
</div>

</div>

</div>
{' '}
<div className={"two-col"}>

<div className={"card"}>

<div className={"card-head"}>
<div className={"card-title"}>
{"🧊 Cold Storage — Chamber Inventory"}
</div>
</div>
{' '}
<div className={"card-body inventory-and-cold-storage-1"}>

<table >

<thead >
<tr >

<th >
{"Chamber"}
</th>
<th >
{"Product"}
</th>
<th >
{"Cartons"}
</th>
<th >
{"Weight (kg)"}
</th>
<th >
{"MFG Date"}
</th>
<th >
{"Best Before"}
</th>
<th >
{"Temp"}
</th>

</tr>
</thead>

<tbody >

<tr >

<td className={"mono"}>
{"CH-01"}
</td>

<td >
{"Vannamei HLSO 26/30"}
</td>

<td className={"mono"}>
{"1,240"}
</td>

<td className={"mono"}>
{"24,800"}
</td>

<td className={"mono"}>
{"12 Jun"}
</td>

<td className={"mono"}>
{"11 Jun 2027"}
</td>

<td >
<span className={"chip chip-green"}>
{"-22.1°C"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"CH-01"}
</td>

<td >
{"Squid Rings IQF"}
</td>

<td className={"mono"}>
{"460"}
</td>

<td className={"mono"}>
{"9,200"}
</td>

<td className={"mono"}>
{"10 Jun"}
</td>

<td className={"mono"}>
{"9 Jun 2027"}
</td>

<td >
<span className={"chip chip-green"}>
{"-22.1°C"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"CH-02"}
</td>

<td >
{"Tiger Prawn PD"}
</td>

<td className={"mono"}>
{"820"}
</td>

<td className={"mono"}>
{"16,400"}
</td>

<td className={"mono"}>
{"8 Jun"}
</td>

<td className={"mono"}>
{"7 Jun 2027"}
</td>

<td >
<span className={"chip chip-green"}>
{"-23.0°C"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"CH-03"}
</td>

<td >
{"Vannamei HLSO 31/40"}
</td>

<td className={"mono"}>
{"980"}
</td>

<td className={"mono"}>
{"19,600"}
</td>

<td className={"mono"}>
{"5 Jun"}
</td>

<td className={"mono"}>
{"4 Jun 2027"}
</td>

<td >
<span className={"chip chip-amber"}>
{"-18.2°C ⚠"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"CH-04"}
</td>

<td >
{"Cuttlefish Whole"}
</td>

<td className={"mono"}>
{"620"}
</td>

<td className={"mono"}>
{"12,400"}
</td>

<td className={"mono"}>
{"7 Jun"}
</td>

<td className={"mono"}>
{"6 Jun 2027"}
</td>

<td >
<span className={"chip chip-green"}>
{"-21.8°C"}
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
{"📦 Chamber Utilization"}
</div>
</div>
{' '}
<div className={"card-body"}>

<div className="inventory-and-cold-storage-2">

<div className="inventory-and-cold-storage-3">

<span >
{"Chamber 1"}
</span>
<span className={"mono"}>
{"34.0 MT / 40 MT — 85%"}
</span>

</div>
{' '}
<div className={"progress-wrap"}>
<div className={"progress-fill inventory-and-cold-storage-4"} />
</div>

</div>
{' '}
<div className="inventory-and-cold-storage-2">

<div className="inventory-and-cold-storage-3">

<span >
{"Chamber 2"}
</span>
<span className={"mono"}>
{"16.4 MT / 30 MT — 55%"}
</span>

</div>
{' '}
<div className={"progress-wrap"}>
<div className={"progress-fill inventory-and-cold-storage-5"} />
</div>

</div>
{' '}
<div className="inventory-and-cold-storage-2">

<div className="inventory-and-cold-storage-3">

<span >
{"Chamber 3"}
</span>
<span className={"mono"}>
{"19.6 MT / 25 MT — 78% ⚠"}
</span>

</div>
{' '}
<div className={"progress-wrap"}>
<div className={"progress-fill inventory-and-cold-storage-6"} />
</div>

</div>
{' '}
<div >

<div className="inventory-and-cold-storage-3">

<span >
{"Chamber 4"}
</span>
<span className={"mono"}>
{"12.4 MT / 20 MT — 62%"}
</span>

</div>
{' '}
<div className={"progress-wrap"}>
<div className={"progress-fill inventory-and-cold-storage-7"} />
</div>

</div>

</div>

</div>
{' '}
<div className={"card"}>

<div className={"card-head"}>
<div className={"card-title"}>
{"⚡ Stock Movement Log"}
</div>
</div>
{' '}
<div className={"card-body inventory-and-cold-storage-1"}>

<table >

<thead >
<tr >
<th >
{"Time"}
</th>
<th >
{"From"}
</th>
<th >
{"To"}
</th>
<th >
{"Qty"}
</th>
<th >
{"Auth"}
</th>
</tr>
</thead>

<tbody >

<tr >

<td className={"mono"}>
{"10:44"}
</td>

<td >
{"Production"}
</td>

<td >
{"CH-01"}
</td>

<td className={"mono"}>
{"620 kg"}
</td>

<td >
<span className={"chip chip-green"}>
{"Approved"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"08:20"}
</td>

<td >
{"CH-02"}
</td>

<td >
{"Dispatch"}
</td>

<td className={"mono"}>
{"9.6 MT"}
</td>

<td >
<span className={"chip chip-green"}>
{"Approved"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"07:05"}
</td>

<td >
{"CH-03"}
</td>

<td >
{"QA Lab"}
</td>

<td className={"mono"}>
{"5 kg"}
</td>

<td >
<span className={"chip chip-green"}>
{"Approved"}
</span>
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
