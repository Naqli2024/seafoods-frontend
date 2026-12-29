import '../assets/styles/FreezingAreaPage.css';


export default function FreezingAreaPage() {
  
  return (
<div id={"panel-zfreezing"} className={"panel active"}>
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"❄️ Freezing Area"}
<span className="freezing-area-1">
{"· Freezing"}
</span>
</div>
<div className="freezing-area-2">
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
<div className={"card-body freezing-area-3"}>
{"Next zone: "}
<b className="freezing-area-4">
{"Packing Area"}
</b>
{' '}
<span className={"chip chip-green"}>
{"same premises"}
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
{"Frozen kg"}
</div>
<div className={"kpi-value"}>
{"4,550"}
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
<div className={"card-body freezing-area-5"}>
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
<td className="freezing-area-6" colSpan={"6"}>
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
{"📝 Freezing slip"}
</div>
<div className="freezing-area-7">
<button className={"btn btn-outline btn-sm"}>
{"💬 In chat"}
</button>
<button className={"btn btn-primary btn-sm"}>
{"Save slip"}
</button>
</div>
</div>
<div className={"card-body"}>
<div className="freezing-area-8">
<div className={"form-group"}>
<span className={"form-label"}>
{"Graded lot"}
</span>
<select className={"form-input"} id={"f-5-0-batch"} />
</div>
<div className={"form-group"}>
<span className={"form-label"}>
{"Freezing type"}
</span>
<select className={"form-input"} id={"f-5-0-ftype"} defaultValue={"Plate freezing"}>
<option >
{"Plate freezing"}
</option>
<option >
{"Tunnel freezing"}
</option>
<option >
{"IQF"}
</option>
<option >
{"Blast freezing"}
</option>
<option >
{"Brine freezing"}
</option>
</select>
</div>
<div className={"form-group"}>
<span className={"form-label"}>
{"Freezer"}
</span>
<select className={"form-input"} id={"f-5-0-area"} defaultValue={"Plate Freezer 1"}>
<option >
{"Plate Freezer 1"}
</option>
<option >
{"Tunnel Freezer 1"}
</option>
<option >
{"IQF Line 1"}
</option>
<option >
{"Blast Freezer 1"}
</option>
</select>
</div>
<div className={"form-group"}>
<span className={"form-label"}>
{"Weight frozen kg"}
</span>
<input className={"form-input"} id={"f-5-0-kg"} type={"number"} step={"any"} />
</div>
<div className={"form-group"}>
<span className={"form-label"}>
{"Core temp °C"}
</span>
<input className={"form-input"} id={"f-5-0-core"} type={"number"} step={"any"} />
</div>
</div>
<div className="freezing-area-9" />
</div>
</div>
{' '}
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"🧾 Recent slips — Freezing Area"}
</div>
</div>
<div className={"card-body freezing-area-5"}>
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
{"FZ-0002"}
</td>
<td className={"mono"}>
{"BT-0292"}
</td>
<td >
{"Plate freezing 1,900 kg · core -20°C"}
</td>
</tr>
<tr >
<td className={"mono"}>
{"FZ-0001"}
</td>
<td className={"mono"}>
{"BT-0291"}
</td>
<td >
{"Plate freezing 2,650 kg · core -20°C"}
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
  );
}
