import '../assets/styles/WarehousePage.css';


export default function WarehousePage() {
  
  return (
<div id={"panel-zwarehouse"} className={"panel active"}>
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"🏬 Warehouse"}
<span className="warehouse-1">
{"· Stores"}
</span>
</div>
<div className="warehouse-2">
{"Premises "}
<select className={"form-input"} defaultValue={"Premises 2 — Cold store"}>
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
<div className={"card-body warehouse-3"}>
{"Next zone: "}
<b className="warehouse-4">
{"Dispatch"}
</b>

</div>
</div>
{' '}
<div className={"kpi-grid"}>
<div className={"kpi-card gold"}>
<div className={"kpi-label"}>
{"Pending here"}
</div>
<div className={"kpi-value"}>
{"1"}
</div>
<div className={"kpi-sub"}>
{"1,900 kg waiting"}
</div>
</div>
<div className={"kpi-card teal"}>
<div className={"kpi-label"}>
{"Slips entered"}
</div>
<div className={"kpi-value"}>
{"1"}
</div>
<div className={"kpi-sub"}>
{"in this zone"}
</div>
</div>
<div className={"kpi-card "}>
<div className={"kpi-label"}>
{"Stock in warehouse"}
</div>
<div className={"kpi-value"}>
{"2,650 kg"}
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
<div className={"card-body warehouse-5"}>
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
<td className={"mono"}>
{"BT-0292"}
</td>
<td >
{"Vannamei 26/30"}
</td>
<td >
{"Coastal Aqua · ORD-1042"}
</td>
<td className={"mono"}>
{"1,900"}
</td>
<td >
<span className={"chip chip-amber"}>
{"Putaway pending"}
</span>
</td>
<td >
<button className={"btn btn-primary btn-sm"}>
{"Enter slip"}
</button>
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
{"📝 Warehouse putaway slip"}
</div>
<div className="warehouse-6">
<button className={"btn btn-outline btn-sm"}>
{"💬 In chat"}
</button>
<button className={"btn btn-primary btn-sm"}>
{"Save slip"}
</button>
</div>
</div>
<div className={"card-body"}>
<div className="warehouse-7">
<div className={"form-group"}>
<span className={"form-label"}>
{"Packed lot"}
</span>
<select className={"form-input"} id={"f-7-0-batch"} defaultValue={"BT-0292"}>
<option >
{"BT-0292"}
</option>
</select>
</div>
<div className={"form-group"}>
<span className={"form-label"}>
{"Store"}
</span>
<select className={"form-input"} id={"f-7-0-store"} defaultValue={"Store 1"}>
<option >
{"Store 1"}
</option>
<option >
{"Store 2"}
</option>
<option >
{"Store 3"}
</option>
</select>
</div>
<div className={"form-group"}>
<span className={"form-label"}>
{"Stock category"}
</span>
<select className={"form-input"} id={"f-7-0-cat"} defaultValue={"Against order stock"}>
<option >
{"Against order stock"}
</option>
<option >
{"Excess stock"}
</option>
<option >
{"Dead stock"}
</option>
</select>
</div>
</div>
<div className="warehouse-8" />
</div>
</div>
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"📝 Dispatch slip"}
</div>
<div className="warehouse-6">
<button className={"btn btn-outline btn-sm"}>
{"💬 In chat"}
</button>
<button className={"btn btn-primary btn-sm"}>
{"Save slip"}
</button>
</div>
</div>
<div className={"card-body"}>
<div className="warehouse-7">
<div className={"form-group"}>
<span className={"form-label"}>
{"Lot in stock"}
</span>
<select className={"form-input"} id={"f-7-1-batch"} defaultValue={"BT-0291"}>
<option >
{"BT-0291"}
</option>
</select>
</div>
</div>
<div className="warehouse-8" />
</div>
</div>
{' '}
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"📦 Warehouse stock by store"}
</div>
</div>
<div className={"card-body warehouse-5"}>
<table >
<thead >
<tr >
<th >
{"Store"}
</th>
<th >
{"Lot"}
</th>
<th >
{"Product"}
</th>
<th >
{"Order slip / sheet"}
</th>
<th >
{"Category"}
</th>
<th >
{"Kg"}
</th>
<th >
{"Cartons"}
</th>
</tr>
</thead>
<tbody >
<tr >
<td >
{"Store 1"}
</td>
<td className={"mono"}>
{"BT-0291"}
</td>
<td >
{"Vannamei 26/30"}
</td>
<td className={"mono"}>
{"OS-0001"}
</td>
<td >
{"Against order stock"}
</td>
<td className={"mono"}>
{"2,650"}
</td>
<td className={"mono"}>
{"265"}
</td>
</tr>
</tbody>
</table>
</div>
</div>
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"🧾 Recent slips — Warehouse"}
</div>
</div>
<div className={"card-body warehouse-5"}>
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
{"WH-0001"}
</td>
<td className={"mono"}>
{"BT-0291"}
</td>
<td >
{"Stored in Store 1 (Against order stock)"}
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
  );
}
