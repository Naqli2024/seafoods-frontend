import '../assets/styles/PackingAreaPage.css';


export default function PackingAreaPage() {
  
  return (
<div id={"panel-zpacking"} className={"panel active"}>
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"📦 Packing Area"}
<span className="packing-area-1">
{"· Packing"}
</span>
</div>
<div className="packing-area-2">
{"Premises "}
<select className={"form-input"} defaultValue={"Premises 1 — Main plant"}>
<option >
{"Head office (Accounts)"}
</option>
<option >
{"Premises 1 — Main plant"}
</option>
<option >
{"Premises 2 — Cold store"}
</option>
<option >
{"Premises 3 — Annex"}
</option>
</select>
</div>
</div>
<div className={"card-body packing-area-3"}>
{"Next zone: "}
<b className="packing-area-4">
{"Warehouse"}
</b>
{' '}
<span className={"chip chip-amber"}>
{"different premises — inter-premises transfer slip is raised"}
</span>
</div>
</div>
{' '}
<div className={"kpi-grid"}>
<div className={"kpi-card gold"}>
<div className={"kpi-label"}>
{"Pending here"}
</div>
<div className={"kpi-value"}>
{"0"}
</div>
<div className={"kpi-sub"}>
{"0 kg waiting"}
</div>
</div>
<div className={"kpi-card teal"}>
<div className={"kpi-label"}>
{"Slips entered"}
</div>
<div className={"kpi-value"}>
{"2"}
</div>
<div className={"kpi-sub"}>
{"in this zone"}
</div>
</div>
<div className={"kpi-card "}>
<div className={"kpi-label"}>
{"Cartons · labels"}
</div>
<div className={"kpi-value"}>
{"455 · 2"}
</div>
<div className={"kpi-sub"}>
{"zone metric"}
</div>
</div>
</div>
{' '}
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"⏳ Pending area"}
</div>
</div>
<div className={"card-body packing-area-5"}>
<table >
<thead >
<tr >
<th >
{"Ref"}
</th>
<th >
{"Product"}
</th>
<th >
{"From · order"}
</th>
<th >
{"Kg"}
</th>
<th >
{"Pending reason"}
</th>
<th  />
</tr>
</thead>
<tbody >
<tr >
<td className="packing-area-6" colSpan={"6"}>
{"Nothing pending in this zone"}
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
{"📝 Packing slip (per order spec)"}
</div>
<div className="packing-area-7">
<button className={"btn btn-outline btn-sm"}>
{"💬 In chat"}
</button>
<button className={"btn btn-primary btn-sm"}>
{"Save slip"}
</button>
</div>
</div>
<div className={"card-body"}>
<div className="packing-area-8">
<div className={"form-group"}>
<span className={"form-label"}>
{"Frozen lot"}
</span>
<select className={"form-input"} id={"f-6-0-batch"} />
</div>
<div className={"form-group"}>
<span className={"form-label"}>
{"Packed kg"}
</span>
<input className={"form-input"} id={"f-6-0-kg"} type={"number"} step={"any"} />
</div>
</div>
<div className="packing-area-9" />
</div>
</div>
{' '}
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"🏷️ Label slips stuck on finished cartons"}
</div>
</div>
<div className={"card-body packing-area-5"}>
<table >
<thead >
<tr >
<th >
{"Label"}
</th>
<th >
{"Lot"}
</th>
<th >
{"Order slip / stock sheet"}
</th>
<th >
{"Product"}
</th>
<th >
{"Cartons"}
</th>
<th >
{"Best before"}
</th>
<th  />
</tr>
</thead>
<tbody >
<tr >
<td className={"mono"}>
{"LB-0002"}
</td>
<td className={"mono"}>
{"BT-0291"}
</td>
<td className={"mono"}>
{"OS-0001"}
</td>
<td >
{"Vannamei 26/30 HLSO Block"}
</td>
<td className={"mono"}>
{"265 × 10 kg"}
</td>
<td className={"mono"}>
{"26 Dec 2027"}
</td>
<td >
<button className={"btn btn-outline btn-sm"}>
{"🖨"}
</button>
</td>
</tr>
<tr >
<td className={"mono"}>
{"LB-0001"}
</td>
<td className={"mono"}>
{"BT-0292"}
</td>
<td className={"mono"}>
{"OS-0001"}
</td>
<td >
{"Vannamei 26/30 HLSO Block"}
</td>
<td className={"mono"}>
{"190 × 10 kg"}
</td>
<td className={"mono"}>
{"26 Dec 2027"}
</td>
<td >
<button className={"btn btn-outline btn-sm"}>
{"🖨"}
</button>
</td>
</tr>
</tbody>
</table>
</div>
</div>
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"🧾 Recent slips — Packing Area"}
</div>
</div>
<div className={"card-body packing-area-5"}>
<table >
<thead >
<tr >
<th >
{"Slip"}
</th>
<th >
{"Batch / lot"}
</th>
<th >
{"Entry"}
</th>
</tr>
</thead>
<tbody >
<tr >
<td className={"mono"}>
{"PK-0002"}
</td>
<td className={"mono"}>
{"BT-0292"}
</td>
<td >
{"Packed 1,900 kg · 190 cartons"}
</td>
</tr>
<tr >
<td className={"mono"}>
{"PK-0001"}
</td>
<td className={"mono"}>
{"BT-0291"}
</td>
<td >
{"Packed 2,650 kg · 265 cartons"}
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
  );
}
