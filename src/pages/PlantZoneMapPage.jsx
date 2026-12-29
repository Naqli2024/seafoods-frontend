import '../assets/styles/PlantZoneMapPage.css';
import { useNavigate } from 'react-router-dom';

export default function PlantZoneMapPage() {
  const navigate = useNavigate();
  return (
<div id={"panel-zmap"} className={"panel active"}>
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"🗺️ Plant zone hierarchy"}
</div>
<span className={"chip chip-gray"}>
{"click a zone to open its slip desk"}
</span>
</div>
<div className={"card-body"}>
<div className={"fl-rib"}>
<div className={"fl-st"} onClick={() => navigate('/zpurchase')}>
<b >
{"0"}
</b>
<span >
{"🛒 Purchase"}
</span>
<div className="plant-zone-map-1">
{"Head office (Accounts)"}
</div>
</div>
<div className={"fl-st"} onClick={() => navigate('/zreceiving')}>
<b >
{"3"}
</b>
<span >
{"⚖️ Receiving"}
</span>
<div className="plant-zone-map-1">
{"Premises 1"}
</div>
</div>
<div className={"fl-st"} onClick={() => navigate('/zpeeling')}>
<b >
{"1"}
</b>
<span >
{"🧼 Peeling / Cleaning"}
</span>
<div className="plant-zone-map-1">
{"Premises 1"}
</div>
</div>
<div className={"fl-st"} onClick={() => navigate('/zprep')}>
<b >
{"1"}
</b>
<span >
{"🧪 Pre-processing"}
</span>
<div className="plant-zone-map-1">
{"Premises 1"}
</div>
</div>
<div className={"fl-st"} onClick={() => navigate('/zprocessing')}>
<b >
{"0"}
</b>
<span >
{"📏 Processing"}
</span>
<div className="plant-zone-map-1">
{"Premises 1"}
</div>
</div>
<div className={"fl-st"} onClick={() => navigate('/zfreezing')}>
<b >
{"0"}
</b>
<span >
{"❄️ Freezing"}
</span>
<div className="plant-zone-map-1">
{"Premises 1"}
</div>
</div>
<div className={"fl-st"} onClick={() => navigate('/zpacking')}>
<b >
{"0"}
</b>
<span >
{"📦 Packing"}
</span>
<div className="plant-zone-map-1">
{"Premises 1"}
</div>
</div>
<div className={"fl-st"} onClick={() => navigate('/zwarehouse')}>
<b >
{"1"}
</b>
<span >
{"🏬 Warehouse"}
</span>
<div className="plant-zone-map-1">
{"Premises 2"}
</div>
</div>
</div>
</div>
</div>
{' '}
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"🏢 Zones, premises & entry slips"}
</div>
</div>
<div className={"card-body plant-zone-map-2"}>
<table >
<thead >
<tr >
<th >
{"#"}
</th>
<th >
{"Zone"}
</th>
<th >
{"Premises"}
</th>
<th >
{"Pending"}
</th>
<th >
{"Slip(s) entered here"}
</th>
<th >
{"Hand-off"}
</th>
</tr>
</thead>
<tbody >
<tr >
<td >
{"1"}
</td>
<td className="plant-zone-map-3" onClick={() => navigate('/zpurchase')}>
{"🛒 Purchase"}
</td>
<td >
<select className={"form-input plant-zone-map-4"} defaultValue={"Head office (Accounts)"}>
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
</td>
<td className={"mono"}>
{"0 · 0 kg"}
</td>
<td >
{"Purchase order slip"}
</td>
<td >
<span className={"chip chip-amber"}>
{"Inter-premises transfer"}
</span>
</td>
</tr>
<tr >
<td >
{"2"}
</td>
<td className="plant-zone-map-3" onClick={() => navigate('/zreceiving')}>
{"⚖️ Receiving Area"}
</td>
<td >
<select className={"form-input plant-zone-map-4"} defaultValue={"Premises 1 — Main plant"}>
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
</td>
<td className={"mono"}>
{"3 · 5,300 kg"}
</td>
<td >
{"Weighing & receiving slip · Landing QC slip"}
</td>
<td >
<span className={"chip chip-green"}>
{"Same premises"}
</span>
</td>
</tr>
<tr >
<td >
{"3"}
</td>
<td className="plant-zone-map-3" onClick={() => navigate('/zpeeling')}>
{"🧼 Peeling / Cleaning Area"}
</td>
<td >
<select className={"form-input plant-zone-map-4"} defaultValue={"Premises 1 — Main plant"}>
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
</td>
<td className={"mono"}>
{"1 · 5,100 kg"}
</td>
<td >
{"Peeling / cleaning slip"}
</td>
<td >
<span className={"chip chip-green"}>
{"Same premises"}
</span>
</td>
</tr>
<tr >
<td >
{"4"}
</td>
<td className="plant-zone-map-3" onClick={() => navigate('/zprep')}>
{"🧪 Pre-processing Area"}
</td>
<td >
<select className={"form-input plant-zone-map-4"} defaultValue={"Premises 1 — Main plant"}>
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
</td>
<td className={"mono"}>
{"1 · 2,650 kg"}
</td>
<td >
{"Pre-processing slip"}
</td>
<td >
<span className={"chip chip-green"}>
{"Same premises"}
</span>
</td>
</tr>
<tr >
<td >
{"5"}
</td>
<td className="plant-zone-map-3" onClick={() => navigate('/zprocessing')}>
{"📏 Processing Area — Grading"}
</td>
<td >
<select className={"form-input plant-zone-map-4"} defaultValue={"Premises 1 — Main plant"}>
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
</td>
<td className={"mono"}>
{"0 · 0 kg"}
</td>
<td >
{"Grading slip"}
</td>
<td >
<span className={"chip chip-green"}>
{"Same premises"}
</span>
</td>
</tr>
<tr >
<td >
{"6"}
</td>
<td className="plant-zone-map-3" onClick={() => navigate('/zfreezing')}>
{"❄️ Freezing Area"}
</td>
<td >
<select className={"form-input plant-zone-map-4"} defaultValue={"Premises 1 — Main plant"}>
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
</td>
<td className={"mono"}>
{"0 · 0 kg"}
</td>
<td >
{"Freezing slip"}
</td>
<td >
<span className={"chip chip-green"}>
{"Same premises"}
</span>
</td>
</tr>
<tr >
<td >
{"7"}
</td>
<td className="plant-zone-map-3" onClick={() => navigate('/zpacking')}>
{"📦 Packing Area"}
</td>
<td >
<select className={"form-input plant-zone-map-4"} defaultValue={"Premises 1 — Main plant"}>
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
</td>
<td className={"mono"}>
{"0 · 0 kg"}
</td>
<td >
{"Packing slip"}
</td>
<td >
<span className={"chip chip-amber"}>
{"Inter-premises transfer"}
</span>
</td>
</tr>
<tr >
<td >
{"8"}
</td>
<td className="plant-zone-map-3" onClick={() => navigate('/zwarehouse')}>
{"🏬 Warehouse"}
</td>
<td >
<select className={"form-input plant-zone-map-4"} defaultValue={"Premises 2 — Cold store"}>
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
</td>
<td className={"mono"}>
{"1 · 1,900 kg"}
</td>
<td >
{"Warehouse putaway slip · Dispatch slip"}
</td>
<td >
{"Dispatch"}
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
{"🚚 Inter-premises transfer slips"}
</div>
</div>
<div className={"card-body plant-zone-map-5"}>
<table >
<thead >
<tr >
<th >
{"Slip"}
</th>
<th >
{"Lot"}
</th>
<th >
{"From"}
</th>
<th >
{"To"}
</th>
<th >
{"Kg"}
</th>
</tr>
</thead>
<tbody >
<tr >
<td className="plant-zone-map-6" colSpan={"5"}>
{"No inter-premises transfers yet — they are raised automatically when a lot leaves a zone for one on different premises."}
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
  );
}
