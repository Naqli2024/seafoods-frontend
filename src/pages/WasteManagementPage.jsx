import { useRecords, ChatRow } from '../components/chat/Records';
import '../assets/styles/WasteManagementPage.css';


export default function WasteManagementPage() {
  const { records: chatRecords } = useRecords();
  
  return (
<div id={"panel-waste"} className={"panel active"}>

<div className={"kpi-grid"}>

<div className={"kpi-card teal"}>

<div className={"kpi-label"}>
{"Waste Generated Today"}
</div>
{' '}
<div className={"kpi-value"}>
{"3,820 kg"}
</div>
{' '}
<div className={"kpi-sub"}>
{"all categories"}
</div>
{' '}
<div className={"kpi-trend up"}>
{"↓ 11.4% wastage rate (target 14%)"}
</div>

</div>
{' '}
<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"By-Products Recovered"}
</div>
{' '}
<div className={"kpi-value"}>
{"2,640 kg"}
</div>
{' '}
<div className={"kpi-sub"}>
{"sold / further processed"}
</div>
{' '}
<div className={"kpi-trend up"}>
{"Revenue: ₹52,800"}
</div>

</div>
{' '}
<div className={"kpi-card gold"}>

<div className={"kpi-label"}>
{"Solid Waste Disposed"}
</div>
{' '}
<div className={"kpi-value"}>
{"820 kg"}
</div>
{' '}
<div className={"kpi-sub"}>
{"to approved facility today"}
</div>

</div>
{' '}
<div className={"kpi-card red"}>

<div className={"kpi-label"}>
{"Effluent (ETP Today)"}
</div>
{' '}
<div className={"kpi-value"}>
{"48,200 L"}
</div>
{' '}
<div className={"kpi-sub"}>
{"treated & discharged"}
</div>

</div>
{' '}
<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Waste-to-Revenue"}
</div>
{' '}
<div className={"kpi-value"}>
{"₹52,800"}
</div>
{' '}
<div className={"kpi-sub"}>
{"by-product sales today"}
</div>

</div>
{' '}
<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Waste Disposal Cost"}
</div>
{' '}
<div className={"kpi-value"}>
{"₹8,200"}
</div>
{' '}
<div className={"kpi-sub"}>
{"solid + ETP today"}
</div>

</div>

</div>
{' '}
<div className={"two-col"}>

<div className={"card"}>

<div className={"card-head"}>

<div className={"card-title"}>
{"♻️ Waste Category Register — Today"}
</div>
{' '}
<button className={"btn btn-primary btn-sm"}>
{"+ Log Waste"}
</button>

</div>
{' '}
<div className={"card-body waste-management-1"}>

<table >

<thead >
<tr >

<th >
{"Category"}
</th>
<th >
{"Sub-Type"}
</th>
<th >
{"Source Batch"}
</th>
<th >
{"Quantity"}
</th>
<th >
{"Disposal Method"}
</th>
<th >
{"Revenue/Cost"}
</th>
<th >
{"Status"}
</th>

</tr>
</thead>

<tbody >
{chatRecords.waste.map((row) => <ChatRow key={row.id} cells={row.cells} />)}

<tr >

<td >
<span className={"chip chip-teal"}>
{"By-Product"}
</span>
</td>

<td >
{"Shrimp Shell & Head"}
</td>

<td className={"mono"}>
{"PRD-0290"}
</td>

<td className={"mono"}>
{"240 kg"}
</td>

<td >
{"Sold to fishmeal plant"}
</td>

<td className={"mono waste-management-2"}>
{"+₹12,000"}
</td>

<td >
<span className={"chip chip-green"}>
{"Dispatched"}
</span>
</td>

</tr>

<tr >

<td >
<span className={"chip chip-teal"}>
{"By-Product"}
</span>
</td>

<td >
{"Shrimp Tail Trim"}
</td>

<td className={"mono"}>
{"PRD-0289"}
</td>

<td className={"mono"}>
{"160 kg"}
</td>

<td >
{"Sold to local processor"}
</td>

<td className={"mono waste-management-2"}>
{"+₹6,400"}
</td>

<td >
<span className={"chip chip-green"}>
{"Dispatched"}
</span>
</td>

</tr>

<tr >

<td >
<span className={"chip chip-blue"}>
{"By-Product"}
</span>
</td>

<td >
{"Squid Tentacle & Ink"}
</td>

<td className={"mono"}>
{"PRD-0288"}
</td>

<td className={"mono"}>
{"220 kg"}
</td>

<td >
{"Further processing (IQF)"}
</td>

<td className={"mono waste-management-2"}>
{"+₹22,000"}
</td>

<td >
<span className={"chip chip-blue"}>
{"In Freezing"}
</span>
</td>

</tr>

<tr >

<td >
<span className={"chip chip-amber"}>
{"Solid Waste"}
</span>
</td>

<td >
{"Rejected Product"}
</td>

<td className={"mono"}>
{"PL-0309"}
</td>

<td className={"mono"}>
{"620 kg"}
</td>

<td >
{"Approved disposal facility"}
</td>

<td className={"mono waste-management-3"}>
{"-₹4,960"}
</td>

<td >
<span className={"chip chip-amber"}>
{"Pending"}
</span>
</td>

</tr>

<tr >

<td >
<span className={"chip chip-amber"}>
{"Solid Waste"}
</span>
</td>

<td >
{"Packaging Scrap"}
</td>

<td className={"mono"}>
{"—"}
</td>

<td className={"mono"}>
{"200 kg"}
</td>

<td >
{"Recycler"}
</td>

<td className={"mono waste-management-2"}>
{"+₹1,200"}
</td>

<td >
<span className={"chip chip-green"}>
{"Collected"}
</span>
</td>

</tr>

<tr >

<td >
<span className={"chip chip-red"}>
{"Effluent"}
</span>
</td>

<td >
{"Process Wastewater"}
</td>

<td className={"mono"}>
{"Plant-wide"}
</td>

<td className={"mono"}>
{"48,200 L"}
</td>

<td >
{"ETP → Discharge"}
</td>

<td className={"mono waste-management-3"}>
{"-₹3,240"}
</td>

<td >
<span className={"chip chip-green"}>
{"Treated"}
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
{"📊 Waste Composition — Today"}
</div>
</div>
{' '}
<div className={"card-body"}>

<div className={"yield-bar waste-management-4"}>

<div className={"yb-seg waste-management-5"}>
{"By-Products 69%"}
</div>
{' '}
<div className={"yb-seg waste-management-6"}>
{"Solid 21%"}
</div>
{' '}
<div className={"yb-seg waste-management-7"}>
{"Other"}
</div>

</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"By-Products (sold/processed)"}
</span>
<span className={"stat-val waste-management-2"}>
{"2,640 kg"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Solid Waste (disposed)"}
</span>
<span className={"stat-val"}>
{"820 kg"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Packaging Scrap (recycled)"}
</span>
<span className={"stat-val"}>
{"200 kg"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Effluent Treated"}
</span>
<span className={"stat-val"}>
{"48,200 L"}
</span>
</div>
{' '}
<hr className={"divider"} />
{' '}
<div className={"stat-row"}>
<span className={"stat-label waste-management-8"}>
{"Total Waste Generated"}
</span>
<span className={"stat-val waste-management-9"}>
{"3,820 kg"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Wastage % of Raw Material"}
</span>
<span className={"stat-val waste-management-2"}>
{"11.4%"}
</span>
</div>

</div>

</div>
{' '}
<div className={"card"}>

<div className={"card-head"}>
<div className={"card-title"}>
{"💰 By-Product Revenue — This Month"}
</div>
</div>
{' '}
<div className={"card-body waste-management-1"}>

<table >

<thead >
<tr >
<th >
{"By-Product"}
</th>
<th >
{"Qty (MT)"}
</th>
<th >
{"Rate ₹/kg"}
</th>
<th >
{"Revenue"}
</th>
</tr>
</thead>

<tbody >

<tr >

<td >
{"Shrimp Shell/Head"}
</td>

<td className={"mono"}>
{"4.8"}
</td>

<td className={"mono"}>
{"₹50"}
</td>

<td className={"mono waste-management-2"}>
{"₹2,40,000"}
</td>

</tr>

<tr >

<td >
{"Squid Tentacle IQF"}
</td>

<td className={"mono"}>
{"2.2"}
</td>

<td className={"mono"}>
{"₹100"}
</td>

<td className={"mono waste-management-2"}>
{"₹2,20,000"}
</td>

</tr>

<tr >

<td >
{"Fish Meal (outsourced)"}
</td>

<td className={"mono"}>
{"1.6"}
</td>

<td className={"mono"}>
{"₹35"}
</td>

<td className={"mono waste-management-2"}>
{"₹56,000"}
</td>

</tr>

<tr >

<td >
{"Packaging Scrap"}
</td>

<td className={"mono"}>
{"0.9"}
</td>

<td className={"mono"}>
{"₹6"}
</td>

<td className={"mono waste-management-2"}>
{"₹5,400"}
</td>

</tr>

<tr className="waste-management-10">

<td className="waste-management-8">
{"Total"}
</td>

<td className={"mono waste-management-8"}>
{"9.5 MT"}
</td>

<td  />

<td className={"mono waste-management-11"}>
{"₹5,21,400"}
</td>

</tr>

</tbody>

</table>

</div>

</div>

</div>

</div>
{' '}
<div className={"two-col"}>

<div className={"card"}>

<div className={"card-head"}>

<div className={"card-title"}>
{"🏭 ETP (Effluent Treatment Plant) — Daily Log"}
</div>
{' '}
<button className={"btn btn-outline btn-sm"}>
{"Download Report"}
</button>

</div>
{' '}
<div className={"card-body waste-management-1"}>

<table >

<thead >
<tr >

<th >
{"Date"}
</th>
<th >
{"Inlet Vol (L)"}
</th>
<th >
{"BOD In (mg/L)"}
</th>
<th >
{"BOD Out (mg/L)"}
</th>
<th >
{"pH Out"}
</th>
<th >
{"TSS (mg/L)"}
</th>
<th >
{"Compliance"}
</th>

</tr>
</thead>

<tbody >

<tr >

<td className={"mono"}>
{"15 Jun"}
</td>

<td className={"mono"}>
{"48,200"}
</td>

<td className={"mono"}>
{"1,840"}
</td>

<td className={"mono"}>
{"28"}
</td>

<td className={"mono"}>
{"7.2"}
</td>

<td className={"mono"}>
{"22"}
</td>

<td >
<span className={"chip chip-green"}>
{"Compliant"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"14 Jun"}
</td>

<td className={"mono"}>
{"51,400"}
</td>

<td className={"mono"}>
{"2,100"}
</td>

<td className={"mono"}>
{"32"}
</td>

<td className={"mono"}>
{"7.0"}
</td>

<td className={"mono"}>
{"26"}
</td>

<td >
<span className={"chip chip-green"}>
{"Compliant"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"13 Jun"}
</td>

<td className={"mono"}>
{"44,800"}
</td>

<td className={"mono"}>
{"1,650"}
</td>

<td className={"mono"}>
{"41"}
</td>

<td className={"mono"}>
{"7.4"}
</td>

<td className={"mono"}>
{"30"}
</td>

<td >
<span className={"chip chip-green"}>
{"Compliant"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"12 Jun"}
</td>

<td className={"mono"}>
{"55,200"}
</td>

<td className={"mono"}>
{"2,480"}
</td>

<td className={"mono"}>
{"88"}
</td>

<td className={"mono"}>
{"6.6"}
</td>

<td className={"mono"}>
{"62"}
</td>

<td >
<span className={"chip chip-amber"}>
{"Borderline"}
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
{"📉 Monthly Waste Trend (MT)"}
</div>
</div>
{' '}
<div className={"card-body"}>

<div className="waste-management-12">

<div className="waste-management-13">

<div className="waste-management-14" />
{' '}
<div className="waste-management-15">
{"Jan"}
</div>

</div>
{' '}
<div className="waste-management-13">

<div className="waste-management-16" />
{' '}
<div className="waste-management-15">
{"Feb"}
</div>

</div>
{' '}
<div className="waste-management-13">

<div className="waste-management-17" />
{' '}
<div className="waste-management-15">
{"Mar"}
</div>

</div>
{' '}
<div className="waste-management-13">

<div className="waste-management-18" />
{' '}
<div className="waste-management-15">
{"Apr"}
</div>

</div>
{' '}
<div className="waste-management-13">

<div className="waste-management-19" />
{' '}
<div className="waste-management-15">
{"May"}
</div>

</div>
{' '}
<div className="waste-management-13">

<div className="waste-management-20" />
{' '}
<div className="waste-management-21">
{"Jun ↓"}
</div>

</div>

</div>
{' '}
<div className="waste-management-22">
{"Total waste MT per month · June trending lower ↓"}
</div>
{' '}
<hr className={"divider"} />
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Avg Wastage Rate (YTD)"}
</span>
<span className={"stat-val"}>
{"12.8%"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Best Month (Mar)"}
</span>
<span className={"stat-val waste-management-2"}>
{"10.9%"}
</span>
</div>
{' '}
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Compliance Breaches (YTD)"}
</span>
<span className={"stat-val waste-management-3"}>
{"1"}
</span>
</div>

</div>

</div>

</div>
{' '}
<div className={"card"}>

<div className={"card-head"}>

<div className={"card-title"}>
{"🚛 Waste Dispatch Log"}
</div>
{' '}
<button className={"btn btn-primary btn-sm"}>
{"+ New Dispatch"}
</button>

</div>
{' '}
<div className={"card-body waste-management-1"}>

<table >

<thead >
<tr >

<th >
{"Dispatch #"}
</th>
<th >
{"Date"}
</th>
<th >
{"Waste Type"}
</th>
<th >
{"Qty (kg)"}
</th>
<th >
{"Vehicle"}
</th>
<th >
{"Received By"}
</th>
<th >
{"Manifest #"}
</th>
<th >
{"Status"}
</th>

</tr>
</thead>

<tbody >

<tr >

<td className={"mono"}>
{"WD-0142"}
</td>

<td className={"mono"}>
{"15 Jun"}
</td>

<td >
{"Shrimp Shell (By-product)"}
</td>

<td className={"mono"}>
{"400 kg"}
</td>

<td className={"mono"}>
{"TN-44 BZ 1190"}
</td>

<td >
{"Coastal Fishmeal Co."}
</td>

<td className={"mono"}>
{"MF-8821"}
</td>

<td >
<span className={"chip chip-green"}>
{"Delivered"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"WD-0141"}
</td>

<td className={"mono"}>
{"14 Jun"}
</td>

<td >
{"Rejected Lot (Solid)"}
</td>

<td className={"mono"}>
{"620 kg"}
</td>

<td className={"mono"}>
{"TN-28 CL 4402"}
</td>

<td >
{"Municipal Facility"}
</td>

<td className={"mono"}>
{"MF-8820"}
</td>

<td >
<span className={"chip chip-amber"}>
{"In Transit"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"WD-0140"}
</td>

<td className={"mono"}>
{"14 Jun"}
</td>

<td >
{"Packaging Scrap"}
</td>

<td className={"mono"}>
{"200 kg"}
</td>

<td className={"mono"}>
{"TN-11 AK 9900"}
</td>

<td >
{"GreenRecycle Ltd."}
</td>

<td className={"mono"}>
{"MF-8819"}
</td>

<td >
<span className={"chip chip-green"}>
{"Delivered"}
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
