import '../assets/styles/PurchasePage.css';
import { useNavigate } from 'react-router-dom';

export default function PurchasePage() {
  const navigate = useNavigate();
  return (
<div id={"panel-zpurchase"} className={"panel active"}>
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"🛒 Purchase"}
<span className="purchase-1">
{"· Accounts centre"}
</span>
</div>
<div className="purchase-2">
{"Premises "}
<select className={"form-input"} defaultValue={"Head office (Accounts)"}>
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
<div className={"card-body purchase-3"}>
{"Next zone: "}
<b className="purchase-4">
{"Receiving Area"}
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
{"7"}
</div>
<div className={"kpi-sub"}>
{"in this zone"}
</div>
</div>
<div className={"kpi-card "}>
<div className={"kpi-label"}>
{"Open POs"}
</div>
<div className={"kpi-value"}>
{"2"}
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
<div className={"card-body purchase-5"}>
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
<td className="purchase-6" colSpan={"6"}>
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
{"📝 Purchase order slip (Accounts)"}
</div>
<div className="purchase-7">
<button className={"btn btn-outline btn-sm"}>
{"💬 In chat"}
</button>
<button className={"btn btn-primary btn-sm"}>
{"Save slip"}
</button>
</div>
</div>
<div className={"card-body"}>
<div className="purchase-8">
<div className={"form-group"}>
<span className={"form-label"}>
{"Vendor"}
</span>
<select className={"form-input"} id={"f-0-0-vendor"} defaultValue={"Rajan Fisheries"}>
<option >
{"Rajan Fisheries"}
</option>
<option >
{"Coastal Aqua"}
</option>
<option >
{"Bay Catchers"}
</option>
<option >
{"Blue Tide Traders"}
</option>
<option >
{"Harbour Fresh"}
</option>
</select>
</div>
<div className={"form-group"}>
<span className={"form-label"}>
{"Species"}
</span>
<select className={"form-input"} id={"f-0-0-prod"} defaultValue={"Vannamei"}>
<option >
{"Vannamei"}
</option>
<option >
{"Tiger Prawn"}
</option>
<option >
{"Squid"}
</option>
<option >
{"Cuttlefish"}
</option>
</select>
</div>
<div className={"form-group"}>
<span className={"form-label"}>
{"Expected kg"}
</span>
<input className={"form-input"} id={"f-0-0-kg"} type={"number"} step={"any"} />
</div>
<div className={"form-group"}>
<span className={"form-label"}>
{"Agreed rate ₹/kg"}
</span>
<input className={"form-input"} id={"f-0-0-rate"} type={"number"} step={"any"} />
</div>
<div className={"form-group"}>
<span className={"form-label"}>
{"Arrival"}
</span>
<select className={"form-input"} id={"f-0-0-eta"} defaultValue={"Today"}>
<option >
{"Today"}
</option>
<option >
{"Tomorrow"}
</option>
</select>
</div>
<div className={"form-group"}>
<span className={"form-label"}>
{"For order"}
</span>
<select className={"form-input"} id={"f-0-0-order"} defaultValue={"Stock"}>
<option >
{"Stock"}
</option>
<option >
{"ORD-1042"}
</option>
<option >
{"ORD-1041"}
</option>
<option >
{"ORD-1040"}
</option>
<option >
{"ORD-1039"}
</option>
</select>
</div>
</div>
<div className="purchase-9" />
</div>
</div>
{' '}
<div className={"two-col"}>
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"📋 Purchase orders"}
</div>
</div>
<div className={"card-body purchase-10"}>
<table >
<thead >
<tr >
<th >
{"PO"}
</th>
<th >
{"Vendor"}
</th>
<th >
{"Species"}
</th>
<th >
{"Kg"}
</th>
<th >
{"Rate"}
</th>
<th >
{"Order"}
</th>
<th >
{"Arrival"}
</th>
<th >
{"Status"}
</th>
</tr>
</thead>
<tbody >
<tr >
<td className={"mono"}>
{"PO-0007"}
</td>
<td >
{"Rajan Fisheries"}
</td>
<td >
{"Vannamei"}
</td>
<td className={"mono"}>
{"2,500"}
</td>
<td className={"mono"}>
{"₹183"}
</td>
<td className={"mono"}>
{"ORD-1039"}
</td>
<td >
{"Tomorrow"}
</td>
<td >
<span className={"chip chip-amber"}>
{"Open"}
</span>
</td>
</tr>
<tr >
<td className={"mono"}>
{"PO-0006"}
</td>
<td >
{"Harbour Fresh"}
</td>
<td >
{"Cuttlefish"}
</td>
<td className={"mono"}>
{"1,200"}
</td>
<td className={"mono"}>
{"₹141"}
</td>
<td className={"mono"}>
{"Stock"}
</td>
<td >
{"Today"}
</td>
<td >
<span className={"chip chip-amber"}>
{"Open"}
</span>
</td>
</tr>
<tr >
<td className={"mono"}>
{"PO-0005"}
</td>
<td >
{"Bay Catchers"}
</td>
<td >
{"Vannamei"}
</td>
<td className={"mono"}>
{"1,600"}
</td>
<td className={"mono"}>
{"₹172"}
</td>
<td className={"mono"}>
{"ORD-1039"}
</td>
<td >
{"Today"}
</td>
<td >
<span className={"chip chip-green"}>
{"Received"}
</span>
</td>
</tr>
<tr >
<td className={"mono"}>
{"PO-0004"}
</td>
<td >
{"Coastal Aqua"}
</td>
<td >
{"Squid"}
</td>
<td className={"mono"}>
{"5,100"}
</td>
<td className={"mono"}>
{"₹94"}
</td>
<td className={"mono"}>
{"Stock"}
</td>
<td >
{"Today"}
</td>
<td >
<span className={"chip chip-green"}>
{"Received"}
</span>
</td>
</tr>
<tr >
<td className={"mono"}>
{"PO-0003"}
</td>
<td >
{"Blue Tide Traders"}
</td>
<td >
{"Tiger Prawn"}
</td>
<td className={"mono"}>
{"2,800"}
</td>
<td className={"mono"}>
{"₹418"}
</td>
<td className={"mono"}>
{"ORD-1041"}
</td>
<td >
{"Today"}
</td>
<td >
<span className={"chip chip-green"}>
{"Received"}
</span>
</td>
</tr>
<tr >
<td className={"mono"}>
{"PO-0002"}
</td>
<td >
{"Coastal Aqua"}
</td>
<td >
{"Vannamei"}
</td>
<td className={"mono"}>
{"3,000"}
</td>
<td className={"mono"}>
{"₹181"}
</td>
<td className={"mono"}>
{"ORD-1042"}
</td>
<td >
{"Today"}
</td>
<td >
<span className={"chip chip-green"}>
{"Received"}
</span>
</td>
</tr>
<tr >
<td className={"mono"}>
{"PO-0001"}
</td>
<td >
{"Rajan Fisheries"}
</td>
<td >
{"Vannamei"}
</td>
<td className={"mono"}>
{"4,200"}
</td>
<td className={"mono"}>
{"₹182"}
</td>
<td className={"mono"}>
{"ORD-1042"}
</td>
<td >
{"Today"}
</td>
<td >
<span className={"chip chip-green"}>
{"Received"}
</span>
</td>
</tr>
</tbody>
</table>
</div>
</div>
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"🧾 Vendor slips — Accounts rating"}
</div>
</div>
<div className={"card-body purchase-5"}>
<table >
<thead >
<tr >
<th >
{"Slip"}
</th>
<th >
{"Batch"}
</th>
<th >
{"Vendor"}
</th>
<th >
{"Kg"}
</th>
<th >
{"Rate"}
</th>
<th >
{"Status"}
</th>
<th  />
</tr>
</thead>
<tbody >
<tr >
<td className={"mono"}>
{"VS-0001"}
</td>
<td className={"mono"}>
{"BT-0291"}
</td>
<td >
{"Rajan Fisheries"}
</td>
<td className={"mono"}>
{"4,200"}
</td>
<td className={"mono"}>
{"182.00"}
</td>
<td >
<span className={"chip chip-green"}>
{"Posted"}
</span>
</td>
<td  />
</tr>
<tr >
<td className={"mono"}>
{"VS-0002"}
</td>
<td className={"mono"}>
{"BT-0292"}
</td>
<td >
{"Coastal Aqua"}
</td>
<td className={"mono"}>
{"3,000"}
</td>
<td className={"mono"}>
{"181.00"}
</td>
<td >
<span className={"chip chip-green"}>
{"Posted"}
</span>
</td>
<td  />
</tr>
<tr >
<td className={"mono"}>
{"VS-0003"}
</td>
<td className={"mono"}>
{"BT-0293"}
</td>
<td >
{"Blue Tide Traders"}
</td>
<td className={"mono"}>
{"2,800"}
</td>
<td className={"mono"}>
{"—"}
</td>
<td >
<span className={"chip chip-amber"}>
{"Pending Accounts"}
</span>
</td>
<td >
<button className={"btn btn-primary btn-sm"}>
{"Rate & post"}
</button>
</td>
</tr>
<tr >
<td className={"mono"}>
{"VS-0004"}
</td>
<td className={"mono"}>
{"BT-0294"}
</td>
<td >
{"Coastal Aqua"}
</td>
<td className={"mono"}>
{"5,100"}
</td>
<td className={"mono"}>
{"—"}
</td>
<td >
<span className={"chip chip-amber"}>
{"Pending Accounts"}
</span>
</td>
<td >
<button className={"btn btn-primary btn-sm"}>
{"Rate & post"}
</button>
</td>
</tr>
<tr >
<td className={"mono"}>
{"VS-0005"}
</td>
<td className={"mono"}>
{"BT-0295"}
</td>
<td >
{"Bay Catchers"}
</td>
<td className={"mono"}>
{"1,600"}
</td>
<td className={"mono"}>
{"—"}
</td>
<td >
<span className={"chip chip-red"}>
{"On hold (QC fail)"}
</span>
</td>
<td  />
</tr>
</tbody>
</table>
</div>
</div>
</div>
<div className={"card-body purchase-11"}>
<button className={"btn btn-outline btn-sm"} onClick={() => navigate('/vendors')}>
{"Vendor rates & payouts →"}
</button>
{' '}
<button className={"btn btn-outline btn-sm"} onClick={() => navigate('/procurement')}>
{"Procurement lots →"}
</button>
</div>
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"🧾 Recent slips — Purchase"}
</div>
</div>
<div className={"card-body purchase-5"}>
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
{"PO-0007"}
</td>
<td className={"mono"}>
{"—"}
</td>
<td >
{"Rajan Fisheries · 2,500 kg Vannamei @ ₹183"}
</td>
</tr>
<tr >
<td className={"mono"}>
{"PO-0006"}
</td>
<td className={"mono"}>
{"—"}
</td>
<td >
{"Harbour Fresh · 1,200 kg Cuttlefish @ ₹141"}
</td>
</tr>
<tr >
<td className={"mono"}>
{"PO-0005"}
</td>
<td className={"mono"}>
{"BT-0295"}
</td>
<td >
{"Bay Catchers · 1,600 kg Vannamei @ ₹172"}
</td>
</tr>
<tr >
<td className={"mono"}>
{"PO-0004"}
</td>
<td className={"mono"}>
{"BT-0294"}
</td>
<td >
{"Coastal Aqua · 5,100 kg Squid @ ₹94"}
</td>
</tr>
<tr >
<td className={"mono"}>
{"PO-0003"}
</td>
<td className={"mono"}>
{"BT-0293"}
</td>
<td >
{"Blue Tide Traders · 2,800 kg Tiger Prawn @ ₹418"}
</td>
</tr>
<tr >
<td className={"mono"}>
{"PO-0002"}
</td>
<td className={"mono"}>
{"BT-0292"}
</td>
<td >
{"Coastal Aqua · 3,000 kg Vannamei @ ₹181"}
</td>
</tr>
<tr >
<td className={"mono"}>
{"PO-0001"}
</td>
<td className={"mono"}>
{"BT-0291"}
</td>
<td >
{"Rajan Fisheries · 4,200 kg Vannamei @ ₹182"}
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
  );
}
