import '../assets/styles/ShippingAndConsignmentManagementPage.css';
import { useToast } from '../components/Toast';

import { CONSIGNMENTS } from './consignments';
import { useState } from 'react';

export default function ShippingAndConsignmentManagementPage() {
  const toast = useToast();
  const [conId, setConId] = useState('CON-0058');
  const d = CONSIGNMENTS[conId];
  return (
<div id={"panel-shipping"} className={"panel active"}>


{' '}
<div className={"kpi-grid"}>

<div className={"kpi-card teal"}>

<div className={"kpi-label"}>
{"Shipments This Month"}
</div>
{' '}
<div className={"kpi-value"}>
{"6"}
</div>
{' '}
<div className={"kpi-sub"}>
{"4 direct · 2 via agent"}
</div>

</div>
{' '}
<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Containers Shipped"}
</div>
{' '}
<div className={"kpi-value"}>
{"11"}
</div>
{' '}
<div className={"kpi-sub"}>
{"40'RF · 3 countries"}
</div>

</div>
{' '}
<div className={"kpi-card gold"}>

<div className={"kpi-label"}>
{"Agent Commission (MTD)"}
</div>
{' '}
<div className={"kpi-value"}>
{"₹7.92 L"}
</div>
{' '}
<div className={"kpi-sub"}>
{"3 agents · ₹2.58L outstanding"}
</div>

</div>
{' '}
<div className={"kpi-card red"}>

<div className={"kpi-label"}>
{"BL / Docs Pending"}
</div>
{' '}
<div className={"kpi-value"}>
{"2"}
</div>
{' '}
<div className={"kpi-sub"}>
{"1 BL pending · 1 COO pending"}
</div>

</div>
{' '}
<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Freight Cost (MTD)"}
</div>
{' '}
<div className={"kpi-value"}>
{"₹38.4 L"}
</div>
{' '}
<div className={"kpi-sub"}>
{"sea freight + insurance"}
</div>

</div>
{' '}
<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Reports Sent"}
</div>
{' '}
<div className={"kpi-value"}>
{"24"}
</div>
{' '}
<div className={"kpi-sub"}>
{"to customers this month"}
</div>

</div>

</div>
{' '}

{' '}
<div className={"card"}>

<div className={"card-head"}>

<div className={"card-title"}>
{"🚢 Consignment Register — Order ↔ Shipper ↔ Agent Mapping"}
</div>
{' '}
<button className={"btn btn-primary btn-sm"} onClick={() => toast("New consignment form opened")}>
{"+ New Consignment"}
</button>

</div>
{' '}
<div className={"card-body shipping-and-consignment-management-1"}>

<table className="shipping-and-consignment-management-2">

<thead >
<tr >

<th >
{"Con. #"}
</th>

<th >
{"Order #"}
</th>

<th >
{"Order Type"}
</th>

<th >
{"Customer"}
</th>

<th >
{"Agent"}
</th>

<th >
{"Comm %"}
</th>

<th >
{"Shipper / Line"}
</th>

<th >
{"Vessel · Voyage"}
</th>

<th >
{"POL"}
</th>

<th >
{"POD"}
</th>

<th >
{"Containers"}
</th>

<th >
{"ETD"}
</th>

<th >
{"ETA"}
</th>

<th >
{"BL #"}
</th>

<th >
{"Invoice #"}
</th>

<th >
{"SB #"}
</th>

<th >
{"Docs Sent"}
</th>

<th >
{"Status"}
</th>

</tr>
</thead>

<tbody >

<tr className="shipping-and-consignment-management-3" onClick={() => setConId('CON-0058')}>

<td className={"mono shipping-and-consignment-management-4"}>
{"CON-0058"}
</td>

<td className={"mono"}>
{"ORD-1041"}
</td>

<td >
<span className={"chip chip-blue"}>
{"Direct"}
</span>
</td>

<td >
{"Bluewaters LLC 🇺🇸"}
</td>

<td className="shipping-and-consignment-management-5">
{"—"}
</td>

<td className={"mono"}>
{"—"}
</td>

<td >
{"Maersk Line"}
</td>

<td className={"mono shipping-and-consignment-management-6"}>
{"MSC ELEANOR · V024W"}
</td>

<td >
{"Chennai"}
</td>

<td >
{"Los Angeles"}
</td>

<td className={"mono"}>
{"2 × 40'RF"}
</td>

<td className={"mono"}>
{"12 Jun"}
</td>

<td className={"mono"}>
{"5 Jul"}
</td>

<td className={"mono"}>
{"MAEU-8821044"}
</td>

<td className={"mono"}>
{"INV-0582"}
</td>

<td className={"mono"}>
{"SB-4421009"}
</td>

<td >
<span className={"chip chip-green"}>
{"✓ All Sent"}
</span>
</td>

<td >
<span className={"chip chip-green"}>
{"In Transit"}
</span>
</td>

</tr>

<tr className="shipping-and-consignment-management-3" onClick={() => setConId('CON-0057')}>

<td className={"mono shipping-and-consignment-management-4"}>
{"CON-0057"}
</td>

<td className={"mono"}>
{"ORD-1039"}
</td>

<td >
<span className={"chip chip-teal"}>
{"Agent"}
</span>
</td>

<td >
{"Nordic Fish AS 🇳🇴"}
</td>

<td >
{"Sea Trade Intl."}
</td>

<td className={"mono"}>
{"2.0%"}
</td>

<td >
{"CMA CGM"}
</td>

<td className={"mono shipping-and-consignment-management-6"}>
{"MARCO POLO · 144E"}
</td>

<td >
{"Kochi"}
</td>

<td >
{"Oslo"}
</td>

<td className={"mono"}>
{"3 × 40'RF"}
</td>

<td className={"mono"}>
{"18 Jun"}
</td>

<td className={"mono"}>
{"10 Jul"}
</td>

<td className={"mono shipping-and-consignment-management-7"}>
{"Pending"}
</td>

<td className={"mono"}>
{"INV-0581"}
</td>

<td className={"mono"}>
{"SB-4421008"}
</td>

<td >
<span className={"chip chip-amber"}>
{"BL Pending"}
</span>
</td>

<td >
<span className={"chip chip-amber"}>
{"BL Pending"}
</span>
</td>

</tr>

<tr className="shipping-and-consignment-management-3" onClick={() => setConId('CON-0056')}>

<td className={"mono shipping-and-consignment-management-4"}>
{"CON-0056"}
</td>

<td className={"mono"}>
{"ORD-1038"}
</td>

<td >
<span className={"chip chip-teal"}>
{"Agent"}
</span>
</td>

<td >
{"Tokyo Suisan 🇯🇵"}
</td>

<td >
{"AquaLink Japan"}
</td>

<td className={"mono"}>
{"1.75%"}
</td>

<td >
{"Evergreen"}
</td>

<td className={"mono shipping-and-consignment-management-6"}>
{"EVER GOLDEN · 0324"}
</td>

<td >
{"Chennai"}
</td>

<td >
{"Yokohama"}
</td>

<td className={"mono"}>
{"1 × 40'RF"}
</td>

<td className={"mono"}>
{"8 Jun"}
</td>

<td className={"mono"}>
{"28 Jun"}
</td>

<td className={"mono"}>
{"EGLV-1440822"}
</td>

<td className={"mono"}>
{"INV-0580"}
</td>

<td className={"mono"}>
{"SB-4421007"}
</td>

<td >
<span className={"chip chip-green"}>
{"✓ All Sent"}
</span>
</td>

<td >
<span className={"chip chip-green"}>
{"In Transit"}
</span>
</td>

</tr>

<tr className="shipping-and-consignment-management-3" onClick={() => setConId('CON-0055')}>

<td className={"mono shipping-and-consignment-management-4"}>
{"CON-0055"}
</td>

<td className={"mono"}>
{"ORD-1037"}
</td>

<td >
<span className={"chip chip-blue"}>
{"Direct"}
</span>
</td>

<td >
{"Seafresh GmbH 🇩🇪"}
</td>

<td className="shipping-and-consignment-management-5">
{"—"}
</td>

<td className={"mono"}>
{"—"}
</td>

<td >
{"Hapag-Lloyd"}
</td>

<td className={"mono shipping-and-consignment-management-6"}>
{"SANTA ISABEL · 0419W"}
</td>

<td >
{"Nhava Sheva"}
</td>

<td >
{"Hamburg"}
</td>

<td className={"mono"}>
{"2 × 40'RF"}
</td>

<td className={"mono"}>
{"2 Jun"}
</td>

<td className={"mono"}>
{"22 Jun"}
</td>

<td className={"mono"}>
{"HLCU-4002988"}
</td>

<td className={"mono"}>
{"INV-0579"}
</td>

<td className={"mono"}>
{"SB-4421006"}
</td>

<td >
<span className={"chip chip-green"}>
{"✓ All Sent"}
</span>
</td>

<td >
<span className={"chip chip-blue"}>
{"Arrived"}
</span>
</td>

</tr>

</tbody>

</table>

</div>

</div>
{' '}

{' '}
<div className={"two-col"}>


{' '}
<div className={"card"} id={"con-detail-card"}>

<div className={"card-head"}>

<div className={"card-title"} id={"con-detail-title"}>
{"📋 Consignment Detail — "}
<span id={"con-id-label"}>
{d.id}
</span>
</div>
{' '}
<div className="shipping-and-consignment-management-8">

<span className={`chip ${d.statusChip}`} id={"con-status-chip"}>
{d.status}
</span>
{' '}
<button className={"btn btn-primary btn-sm"}>
{"📧 Send Report to Customer"}
</button>

</div>

</div>
{' '}
<div className={"card-body"}>


{' '}
<div id={"order-type-banner"} style={{ background: d.bannerBg, borderColor: d.bannerBorder, color: d.bannerText, borderWidth: 1, borderStyle: 'solid', borderRadius: 8, padding: '10px 14px', marginBottom: 12 }}>

<span className="shipping-and-consignment-management-9">
{"📦"}
</span>
{' '}
<div >

<div className="shipping-and-consignment-management-10" id={"banner-type"}>
{d.banner}
</div>
{' '}
<div className="shipping-and-consignment-management-11" id={"banner-sub"}>
{d.bannerSub}
</div>

</div>

</div>
{' '}
<div className="shipping-and-consignment-management-12">

<div >

<div className={"stat-row"}>
<span className={"stat-label"}>
{"Consignment #"}
</span>
<span className={"stat-val mono"} id={"d-con"}>
{d.id}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Linked Order"}
</span>
<span className={"stat-val mono"} id={"d-order"}>
{d.order}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Order Type"}
</span>
<span className={"stat-val"} id={"d-otype"}>
<span className={`chip chip-${d.type === "Direct" ? "blue" : "teal"}`}>{d.type}</span>
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Customer"}
</span>
<span className={"stat-val"} id={"d-cust"}>
{d.cust}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Country"}
</span>
<span className={"stat-val"} id={"d-country"}>
{d.country}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Agent"}
</span>
<span className={"stat-val shipping-and-consignment-management-5"} id={"d-agent"}>
{d.agent}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Commission"}
</span>
<span className={"stat-val shipping-and-consignment-management-5"} id={"d-comm"}>
{d.comm}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Invoice #"}
</span>
<span className={"stat-val mono"} id={"d-inv"}>
{d.inv}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Invoice Value"}
</span>
<span className={"stat-val mono"} id={"d-invval"}>
{d.invval}
</span>
</div>

</div>
{' '}
<div >

<div className={"stat-row"}>
<span className={"stat-label"}>
{"Shipper / Line"}
</span>
<span className={"stat-val"} id={"d-line"}>
{d.line}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Vessel"}
</span>
<span className={"stat-val mono"} id={"d-vessel"}>
{d.vessel}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Voyage"}
</span>
<span className={"stat-val mono"} id={"d-voyage"}>
{d.voyage}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"BL Number"}
</span>
<span className={"stat-val mono"} id={"d-bl"}>
{d.bl}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Shipping Bill"}
</span>
<span className={"stat-val mono"} id={"d-sb"}>
{d.sb}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Port of Loading"}
</span>
<span className={"stat-val"} id={"d-pol"}>
{d.pol}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Port of Discharge"}
</span>
<span className={"stat-val"} id={"d-pod"}>
{d.pod}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"ETD"}
</span>
<span className={"stat-val mono"} id={"d-etd"}>
{d.etd}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"ETA"}
</span>
<span className={"stat-val mono"} id={"d-eta"}>
{d.eta}
</span>
</div>

</div>

</div>
{' '}
<hr className={"divider"} />
{' '}

{' '}
<div className="shipping-and-consignment-management-13">
{"📦 Container Stuffing Details"}
</div>
{' '}
<table id={"d-containers-table"}>

<thead >
<tr >
<th >
{"Container #"}
</th>
<th >
{"Size"}
</th>
<th >
{"Seal #"}
</th>
<th >
{"Tare (kg)"}
</th>
<th >
{"Net Wt (kg)"}
</th>
<th >
{"Cartons"}
</th>
<th >
{"Product"}
</th>
<th >
{"Temp Setting"}
</th>
<th >
{"Stuffed On"}
</th>
</tr>
</thead>

<tbody id={"d-containers"}>
{d.containers.map((row) => <tr key={row[0]}>{row.map((c, i) => <td key={i}>{c}</td>)}</tr>)}
</tbody>

</table>

</div>

</div>
{' '}

{' '}
<div >

<div className={"card"}>

<div className={"card-head"}>
<div className={"card-title"}>
{"📍 Shipment Tracking — "}
<span id={"track-con"}>
{"CON-0058"}
</span>
</div>
</div>
{' '}
<div className={"card-body"}>

<div className="shipping-and-consignment-management-14">

<div className="shipping-and-consignment-management-15">

<div className="shipping-and-consignment-management-16">
{"✓"}
</div>
{' '}
<div className="shipping-and-consignment-management-17">
{"Booking"}
<br  />
{"Confirmed"}
</div>
{' '}
<div className="shipping-and-consignment-management-18">
{"5 Jun"}
</div>

</div>
{' '}
<div className="shipping-and-consignment-management-19" />
{' '}
<div className="shipping-and-consignment-management-15">

<div className="shipping-and-consignment-management-16">
{"✓"}
</div>
{' '}
<div className="shipping-and-consignment-management-17">
{"Container"}
<br  />
{"Stuffed"}
</div>
{' '}
<div className="shipping-and-consignment-management-18">
{"10 Jun"}
</div>

</div>
{' '}
<div className="shipping-and-consignment-management-19" />
{' '}
<div className="shipping-and-consignment-management-15">

<div className="shipping-and-consignment-management-16">
{"✓"}
</div>
{' '}
<div className="shipping-and-consignment-management-17">
{"Gate In"}
<br  />
{"Port"}
</div>
{' '}
<div className="shipping-and-consignment-management-18">
{"11 Jun"}
</div>

</div>
{' '}
<div className="shipping-and-consignment-management-19" />
{' '}
<div className="shipping-and-consignment-management-15">

<div className="shipping-and-consignment-management-16">
{"✓"}
</div>
{' '}
<div className="shipping-and-consignment-management-17">
{"Vessel"}
<br  />
{"Departed"}
</div>
{' '}
<div className="shipping-and-consignment-management-18">
{"12 Jun"}
</div>

</div>
{' '}
<div className="shipping-and-consignment-management-20" />
{' '}
<div className="shipping-and-consignment-management-15">

<div className="shipping-and-consignment-management-21">
{"⚓"}
</div>
{' '}
<div className="shipping-and-consignment-management-22">
{"In"}
<br  />
{"Transit"}
</div>
{' '}
<div className="shipping-and-consignment-management-18">
{"Now"}
</div>

</div>
{' '}
<div className="shipping-and-consignment-management-23" />
{' '}
<div className="shipping-and-consignment-management-15">

<div className="shipping-and-consignment-management-24">
{"🏁"}
</div>
{' '}
<div className="shipping-and-consignment-management-25">
{"Arrived"}
<br  />
{"POD"}
</div>
{' '}
<div className="shipping-and-consignment-management-18">
{"5 Jul"}
</div>

</div>

</div>
{' '}
<hr className={"divider"} />
{' '}
<div className="shipping-and-consignment-management-13">
{"💹 Order P&L Snapshot"}
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Revenue"}
</span>
<span className={"stat-val shipping-and-consignment-management-26"}>
{"₹1,44,00,000"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Raw Material"}
</span>
<span className={"stat-val shipping-and-consignment-management-7"}>
{"– ₹85,20,000"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Processing + Packing"}
</span>
<span className={"stat-val shipping-and-consignment-management-7"}>
{"– ₹19,80,000"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Freight + Insurance"}
</span>
<span className={"stat-val shipping-and-consignment-management-7"}>
{"– ₹8,92,000"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Agent Commission"}
</span>
<span className={"stat-val shipping-and-consignment-management-5"}>
{"Nil (Direct)"}
</span>
</div>
{' '}
<div className={"stat-row shipping-and-consignment-management-27"}>

<span className={"stat-label shipping-and-consignment-management-28"}>
{"Net Profit"}
</span>
{' '}
<span className={"stat-val shipping-and-consignment-management-29"}>
{"₹30,08,000 · 20.9%"}
</span>

</div>

</div>

</div>

</div>

</div>
{' '}

{' '}
<div className={"card"}>

<div className={"card-head"}>

<div className={"card-title"}>
{"📧 Document Dispatch Tracker — Reports Sent to Customer"}
</div>
{' '}
<div className="shipping-and-consignment-management-30">

<button className={"btn btn-outline btn-sm"} onClick={() => toast("Bulk send initiated for all pending docs")}>
{"📤 Send All Pending"}
</button>
{' '}
<button className={"btn btn-primary btn-sm"} onClick={() => toast("New document added")}>
{"+ Add Document"}
</button>

</div>

</div>
{' '}
<div className={"card-body shipping-and-consignment-management-31"}>

<table >

<thead >
<tr >

<th >
{"Document"}
</th>

<th >
{"Consignment"}
</th>

<th >
{"Order #"}
</th>

<th >
{"Order Type"}
</th>

<th >
{"Customer"}
</th>

<th >
{"Agent (if any)"}
</th>

<th >
{"Prepared On"}
</th>

<th >
{"Sent To"}
</th>

<th >
{"Sent On"}
</th>

<th >
{"Status"}
</th>

<th >
{"Action"}
</th>

</tr>
</thead>

<tbody >

<tr >

<td >
{"📄 Bill of Lading (OBL)"}
</td>

<td className={"mono"}>
{"CON-0058"}
</td>

<td className={"mono"}>
{"ORD-1041"}
</td>

<td >
<span className={"chip chip-blue"}>
{"Direct"}
</span>
</td>

<td >
{"Bluewaters LLC"}
</td>

<td className="shipping-and-consignment-management-5">
{"—"}
</td>

<td className={"mono"}>
{"12 Jun"}
</td>

<td className="shipping-and-consignment-management-6">
{"orders@bluewaters.us"}
</td>

<td className={"mono"}>
{"12 Jun · 3:40 PM"}
</td>

<td >
<span className={"chip chip-green"}>
{"Delivered"}
</span>
</td>

<td >
<button className={"btn btn-outline btn-sm"} onClick={() => toast("Resent BL to Bluewaters LLC")}>
{"Resend"}
</button>
</td>

</tr>

<tr >

<td >
{"🧾 Commercial Invoice"}
</td>

<td className={"mono"}>
{"CON-0058"}
</td>

<td className={"mono"}>
{"ORD-1041"}
</td>

<td >
<span className={"chip chip-blue"}>
{"Direct"}
</span>
</td>

<td >
{"Bluewaters LLC"}
</td>

<td className="shipping-and-consignment-management-5">
{"—"}
</td>

<td className={"mono"}>
{"12 Jun"}
</td>

<td className="shipping-and-consignment-management-6">
{"accounts@bluewaters.us"}
</td>

<td className={"mono"}>
{"12 Jun · 3:41 PM"}
</td>

<td >
<span className={"chip chip-green"}>
{"Delivered"}
</span>
</td>

<td >
<button className={"btn btn-outline btn-sm"} onClick={() => toast("Resent Invoice to Bluewaters LLC")}>
{"Resend"}
</button>
</td>

</tr>

<tr >

<td >
{"📋 Packing List"}
</td>

<td className={"mono"}>
{"CON-0058"}
</td>

<td className={"mono"}>
{"ORD-1041"}
</td>

<td >
<span className={"chip chip-blue"}>
{"Direct"}
</span>
</td>

<td >
{"Bluewaters LLC"}
</td>

<td className="shipping-and-consignment-management-5">
{"—"}
</td>

<td className={"mono"}>
{"12 Jun"}
</td>

<td className="shipping-and-consignment-management-6">
{"orders@bluewaters.us"}
</td>

<td className={"mono"}>
{"12 Jun · 3:42 PM"}
</td>

<td >
<span className={"chip chip-green"}>
{"Delivered"}
</span>
</td>

<td >
<button className={"btn btn-outline btn-sm"} onClick={() => toast("Resent Packing List")}>
{"Resend"}
</button>
</td>

</tr>

<tr >

<td >
{"🏅 Health Certificate"}
</td>

<td className={"mono"}>
{"CON-0058"}
</td>

<td className={"mono"}>
{"ORD-1041"}
</td>

<td >
<span className={"chip chip-blue"}>
{"Direct"}
</span>
</td>

<td >
{"Bluewaters LLC"}
</td>

<td className="shipping-and-consignment-management-5">
{"—"}
</td>

<td className={"mono"}>
{"11 Jun"}
</td>

<td className="shipping-and-consignment-management-6">
{"orders@bluewaters.us"}
</td>

<td className={"mono"}>
{"12 Jun · 4:00 PM"}
</td>

<td >
<span className={"chip chip-green"}>
{"Delivered"}
</span>
</td>

<td >
<button className={"btn btn-outline btn-sm"} onClick={() => toast("Resent Health Cert")}>
{"Resend"}
</button>
</td>

</tr>

<tr >

<td >
{"🌐 Certificate of Origin"}
</td>

<td className={"mono"}>
{"CON-0058"}
</td>

<td className={"mono"}>
{"ORD-1041"}
</td>

<td >
<span className={"chip chip-blue"}>
{"Direct"}
</span>
</td>

<td >
{"Bluewaters LLC"}
</td>

<td className="shipping-and-consignment-management-5">
{"—"}
</td>

<td className={"mono"}>
{"12 Jun"}
</td>

<td className="shipping-and-consignment-management-6">
{"orders@bluewaters.us"}
</td>

<td className={"mono"}>
{"12 Jun · 4:05 PM"}
</td>

<td >
<span className={"chip chip-green"}>
{"Delivered"}
</span>
</td>

<td >
<button className={"btn btn-outline btn-sm"} onClick={() => toast("Resent COO")}>
{"Resend"}
</button>
</td>

</tr>



<tr >

<td >
{"📄 Bill of Lading (OBL)"}
</td>

<td className={"mono"}>
{"CON-0057"}
</td>

<td className={"mono"}>
{"ORD-1039"}
</td>

<td >
<span className={"chip chip-teal"}>
{"Agent"}
</span>
</td>

<td >
{"Nordic Fish AS"}
</td>

<td >
{"Sea Trade Intl."}
</td>

<td className={"mono"}>
{"—"}
</td>

<td className="shipping-and-consignment-management-6">
{"purchase@nordicfish.no"}
<br  />
<span className="shipping-and-consignment-management-32">
{"CC: seatrade@intl.no (agent)"}
</span>
</td>

<td className={"mono shipping-and-consignment-management-7"}>
{"Not Sent"}
</td>

<td >
<span className={"chip chip-red"}>
{"BL Awaited"}
</span>
</td>

<td >
<button className={"btn btn-outline btn-sm shipping-and-consignment-management-33"} disabled>
{"Awaiting BL"}
</button>
</td>

</tr>

<tr >

<td >
{"🧾 Commercial Invoice"}
</td>

<td className={"mono"}>
{"CON-0057"}
</td>

<td className={"mono"}>
{"ORD-1039"}
</td>

<td >
<span className={"chip chip-teal"}>
{"Agent"}
</span>
</td>

<td >
{"Nordic Fish AS"}
</td>

<td >
{"Sea Trade Intl."}
</td>

<td className={"mono"}>
{"15 Jun"}
</td>

<td className="shipping-and-consignment-management-6">
{"purchase@nordicfish.no"}
<br  />
<span className="shipping-and-consignment-management-32">
{"CC: seatrade@intl.no (agent)"}
</span>
</td>

<td className={"mono"}>
{"15 Jun · 11:20 AM"}
</td>

<td >
<span className={"chip chip-green"}>
{"Delivered"}
</span>
</td>

<td >
<button className={"btn btn-outline btn-sm"} onClick={() => toast("Resent Invoice to Nordic Fish + agent CC")}>
{"Resend"}
</button>
</td>

</tr>

<tr >

<td >
{"📋 Shipping Bill (SB)"}
</td>

<td className={"mono"}>
{"CON-0058"}
</td>

<td className={"mono"}>
{"ORD-1041"}
</td>

<td >
<span className={"chip chip-blue"}>
{"Direct"}
</span>
</td>

<td >
{"Bluewaters LLC"}
</td>

<td className="shipping-and-consignment-management-5">
{"—"}
</td>

<td className={"mono"}>
{"12 Jun"}
</td>

<td className="shipping-and-consignment-management-6">
{"—"}
</td>

<td className={"mono shipping-and-consignment-management-7"}>
{"Not Sent"}
</td>

<td >
<span className={"chip chip-amber"}>
{"Pending"}
</span>
</td>

<td >
<button className={"btn btn-primary btn-sm"} onClick={() => toast("Shipping Bill sent to Bluewaters LLC")}>
{"Send Now"}
</button>
</td>

</tr>

</tbody>

</table>

</div>

</div>
{' '}

{' '}
<div className={"two-col"}>

<div className={"card"}>

<div className={"card-head"}>

<div className={"card-title"}>
{"💰 Agent Commission Ledger — Order Mapped"}
</div>
{' '}
<span className={"chip chip-teal"}>
{"MTD"}
</span>

</div>
{' '}
<div className={"card-body shipping-and-consignment-management-31"}>

<table >

<thead >
<tr >

<th >
{"Agent"}
</th>

<th >
{"Order #"}
</th>

<th >
{"Order Type"}
</th>

<th >
{"Con. #"}
</th>

<th >
{"Invoice Value"}
</th>

<th >
{"Comm %"}
</th>

<th >
{"Commission ₹"}
</th>

<th >
{"Net Margin After Comm"}
</th>

<th >
{"Due Date"}
</th>

<th >
{"Status"}
</th>

</tr>
</thead>

<tbody >

<tr >

<td className="shipping-and-consignment-management-34">
{"Sea Trade Intl."}
</td>

<td className={"mono"}>
{"ORD-1039"}
</td>

<td >
<span className={"chip chip-teal"}>
{"Agent"}
</span>
</td>

<td className={"mono"}>
{"CON-0057"}
</td>

<td className={"mono"}>
{"₹1.29 Cr"}
</td>

<td className={"mono"}>
{"2.0%"}
</td>

<td className={"mono shipping-and-consignment-management-7"}>
{"₹2,58,000"}
</td>

<td className={"mono shipping-and-consignment-management-35"}>
{"15.1%"}
</td>

<td className={"mono"}>
{"30 Jun"}
</td>

<td >
<span className={"chip chip-amber"}>
{"Pending"}
</span>
</td>

</tr>

<tr >

<td className="shipping-and-consignment-management-34">
{"AquaLink Japan"}
</td>

<td className={"mono"}>
{"ORD-1038"}
</td>

<td >
<span className={"chip chip-teal"}>
{"Agent"}
</span>
</td>

<td className={"mono"}>
{"CON-0056"}
</td>

<td className={"mono"}>
{"₹1.28 Cr"}
</td>

<td className={"mono"}>
{"1.75%"}
</td>

<td className={"mono shipping-and-consignment-management-7"}>
{"₹2,24,000"}
</td>

<td className={"mono shipping-and-consignment-management-35"}>
{"16.8%"}
</td>

<td className={"mono"}>
{"28 Jun"}
</td>

<td >
<span className={"chip chip-green"}>
{"Paid"}
</span>
</td>

</tr>

<tr >

<td className="shipping-and-consignment-management-34">
{"EuroFish Brokers"}
</td>

<td className={"mono"}>
{"ORD-1036"}
</td>

<td >
<span className={"chip chip-teal"}>
{"Agent"}
</span>
</td>

<td className={"mono"}>
{"CON-0054"}
</td>

<td className={"mono"}>
{"₹1.24 Cr"}
</td>

<td className={"mono"}>
{"2.5%"}
</td>

<td className={"mono shipping-and-consignment-management-7"}>
{"₹3,10,000"}
</td>

<td className={"mono shipping-and-consignment-management-35"}>
{"14.9%"}
</td>

<td className={"mono"}>
{"15 Jun"}
</td>

<td >
<span className={"chip chip-green"}>
{"Paid"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"ORD-1041"}
</td>

<td className={"mono"}>
{"—"}
</td>

<td >
<span className={"chip chip-blue"}>
{"Direct"}
</span>
</td>

<td className={"mono"}>
{"CON-0058"}
</td>

<td className={"mono"}>
{"₹1.44 Cr"}
</td>

<td className={"mono"}>
{"—"}
</td>

<td className={"mono shipping-and-consignment-management-26"}>
{"Nil"}
</td>

<td className={"mono shipping-and-consignment-management-26"}>
{"20.9%"}
</td>

<td className={"mono"}>
{"—"}
</td>

<td >
<span className={"chip chip-gray"}>
{"N/A"}
</span>
</td>

</tr>

<tr className="shipping-and-consignment-management-36">

<td className="shipping-and-consignment-management-37" colSpan={"6"}>
{"MTD Commission Total"}
</td>

<td className={"mono shipping-and-consignment-management-38"}>
{"₹7,92,000"}
</td>

<td colSpan={"2"} />

<td >
<span className={"chip chip-amber"}>
{"₹2.58L due"}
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
{"📊 Direct vs Agent — Margin Impact"}
</div>
</div>
{' '}
<div className={"card-body"}>

<div className="shipping-and-consignment-management-39">

<div className="shipping-and-consignment-management-40">

<div className="shipping-and-consignment-management-41">
{"20.9%"}
</div>
{' '}
<div className="shipping-and-consignment-management-42" />
{' '}
<div className="shipping-and-consignment-management-43">
{"Direct Orders"}
<br  />
<span className="shipping-and-consignment-management-44">
{"₹5.6 Cr · 4 orders"}
</span>
</div>

</div>
{' '}
<div className="shipping-and-consignment-management-40">

<div className="shipping-and-consignment-management-45">
{"15.6%"}
</div>
{' '}
<div className="shipping-and-consignment-management-46" />
{' '}
<div className="shipping-and-consignment-management-43">
{"Agent Orders"}
<br  />
<span className="shipping-and-consignment-management-44">
{"₹3.8 Cr · 3 orders"}
</span>
</div>

</div>

</div>
{' '}
<hr className={"divider"} />
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Direct Order Avg Gross Margin"}
</span>
<span className={"stat-val shipping-and-consignment-management-26"}>
{"20.9%"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Agent Order Gross Margin (before comm)"}
</span>
<span className={"stat-val"}>
{"18.1%"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Avg Agent Commission"}
</span>
<span className={"stat-val shipping-and-consignment-management-7"}>
{"– 2.1%"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Agent Order Net Margin"}
</span>
<span className={"stat-val shipping-and-consignment-management-35"}>
{"15.6%"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Commission Saved (direct orders)"}
</span>
<span className={"stat-val shipping-and-consignment-management-26"}>
{"+₹11.7L"}
</span>
</div>

</div>

</div>

</div>
{' '}

{' '}
<div className={"two-col"}>

<div className={"card"}>

<div className={"card-head"}>

<div className={"card-title"}>
{"🚢 Shipper Master"}
</div>
{' '}
<button className={"btn btn-outline btn-sm"} onClick={() => toast("Add Shipper form opened")}>
{"+ Add Shipper"}
</button>

</div>
{' '}
<div className={"card-body shipping-and-consignment-management-31"}>

<table >

<thead >
<tr >

<th >
{"Shipping Line"}
</th>
<th >
{"SCAC"}
</th>
<th >
{"Routes"}
</th>
<th >
{"Transit (days)"}
</th>
<th >
{"Rate 40'RF ($)"}
</th>
<th >
{"Preferred For"}
</th>
<th >
{"YTD Shipments"}
</th>
<th >
{"Avg On-Time%"}
</th>

</tr>
</thead>

<tbody >

<tr >

<td className="shipping-and-consignment-management-34">
{"Maersk Line"}
</td>

<td className={"mono"}>
{"MAEU"}
</td>

<td >
{"India → USA / Europe"}
</td>

<td className={"mono"}>
{"22 (USA)"}
</td>

<td className={"mono"}>
{"$2,400"}
</td>

<td >
{"USA, Germany"}
</td>

<td className={"mono"}>
{"4"}
</td>

<td >
<span className={"chip chip-green"}>
{"96%"}
</span>
</td>

</tr>

<tr >

<td className="shipping-and-consignment-management-34">
{"CMA CGM"}
</td>

<td className={"mono"}>
{"CMDU"}
</td>

<td >
{"India → Europe / Scandinavia"}
</td>

<td className={"mono"}>
{"26 (Norway)"}
</td>

<td className={"mono"}>
{"$2,200"}
</td>

<td >
{"Norway, Netherlands"}
</td>

<td className={"mono"}>
{"3"}
</td>

<td >
<span className={"chip chip-green"}>
{"94%"}
</span>
</td>

</tr>

<tr >

<td className="shipping-and-consignment-management-34">
{"Evergreen"}
</td>

<td className={"mono"}>
{"EGLV"}
</td>

<td >
{"India → Japan / Korea"}
</td>

<td className={"mono"}>
{"18 (Japan)"}
</td>

<td className={"mono"}>
{"$1,800"}
</td>

<td >
{"Japan, South Korea"}
</td>

<td className={"mono"}>
{"2"}
</td>

<td >
<span className={"chip chip-amber"}>
{"88%"}
</span>
</td>

</tr>

<tr >

<td className="shipping-and-consignment-management-34">
{"Hapag-Lloyd"}
</td>

<td className={"mono"}>
{"HLCU"}
</td>

<td >
{"India → Europe"}
</td>

<td className={"mono"}>
{"24 (Hamburg)"}
</td>

<td className={"mono"}>
{"$2,300"}
</td>

<td >
{"Germany, Belgium"}
</td>

<td className={"mono"}>
{"2"}
</td>

<td >
<span className={"chip chip-green"}>
{"95%"}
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
{"👥 Agent Directory"}
</div>
{' '}
<button className={"btn btn-outline btn-sm"} onClick={() => toast("Add Agent form opened")}>
{"+ Add Agent"}
</button>

</div>
{' '}
<div className={"card-body shipping-and-consignment-management-31"}>

<table >

<thead >
<tr >
<th >
{"Agent"}
</th>
<th >
{"Country"}
</th>
<th >
{"Contact"}
</th>
<th >
{"Email"}
</th>
<th >
{"Default Comm%"}
</th>
<th >
{"Orders YTD"}
</th>
<th >
{"Value YTD"}
</th>
<th >
{"Comm Paid YTD"}
</th>
</tr>
</thead>

<tbody >

<tr >

<td className="shipping-and-consignment-management-34">
{"Sea Trade Intl."}
</td>

<td >
{"🇳🇴 Norway"}
</td>

<td className={"mono"}>
{"+47 21 xxx xxx"}
</td>

<td className="shipping-and-consignment-management-6">
{"seatrade@intl.no"}
</td>

<td className={"mono"}>
{"2.0%"}
</td>

<td className={"mono"}>
{"4"}
</td>

<td className={"mono"}>
{"₹4.8 Cr"}
</td>

<td className={"mono"}>
{"₹6.82L"}
</td>

</tr>

<tr >

<td className="shipping-and-consignment-management-34">
{"AquaLink Japan"}
</td>

<td >
{"🇯🇵 Japan"}
</td>

<td className={"mono"}>
{"+81 3 xxxx xxxx"}
</td>

<td className="shipping-and-consignment-management-6">
{"aqua@link.co.jp"}
</td>

<td className={"mono"}>
{"1.75%"}
</td>

<td className={"mono"}>
{"3"}
</td>

<td className={"mono"}>
{"₹2.1 Cr"}
</td>

<td className={"mono"}>
{"₹3.68L"}
</td>

</tr>

<tr >

<td className="shipping-and-consignment-management-34">
{"EuroFish Brokers"}
</td>

<td >
{"🇩🇪 Germany"}
</td>

<td className={"mono"}>
{"+49 40 xxx xxxx"}
</td>

<td className="shipping-and-consignment-management-6">
{"info@eurofish.de"}
</td>

<td className={"mono"}>
{"2.5%"}
</td>

<td className={"mono"}>
{"2"}
</td>

<td className={"mono"}>
{"₹1.4 Cr"}
</td>

<td className={"mono"}>
{"₹3.10L"}
</td>

</tr>

</tbody>

</table>

</div>

</div>

</div>
{' '}

{' '}
<div className="shipping-and-consignment-management-47" id={"report-toast"} />

</div>
  );
}
