import { useRecords, ChatRow } from '../components/chat/Records';
import '../assets/styles/QualityAssuranceQAQCPage.css';


export default function QualityAssuranceQAQCPage() {
  const { records: chatRecords } = useRecords();
  
  return (
<div id={"panel-qaqc"} className={"panel active"}>

<div className={"kpi-grid"}>

<div className={"kpi-card teal"}>

<div className={"kpi-label"}>
{"Batches Approved"}
</div>
{' '}
<div className={"kpi-value"}>
{"28"}
</div>
{' '}
<div className={"kpi-sub"}>
{"this month"}
</div>

</div>
{' '}
<div className={"kpi-card red"}>

<div className={"kpi-label"}>
{"Rejections"}
</div>
{' '}
<div className={"kpi-value"}>
{"2"}
</div>
{' '}
<div className={"kpi-sub"}>
{"lots quarantined"}
</div>

</div>
{' '}
<div className={"kpi-card gold"}>

<div className={"kpi-label"}>
{"Tests Pending"}
</div>
{' '}
<div className={"kpi-value"}>
{"4"}
</div>
{' '}
<div className={"kpi-sub"}>
{"awaiting lab results"}
</div>

</div>
{' '}
<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Approval Rate"}
</div>
{' '}
<div className={"kpi-value"}>
{"93.3%"}
</div>
{' '}
<div className={"kpi-sub"}>
{"28/30 this month"}
</div>

</div>

</div>
{' '}
<div className={"two-col"}>

<div className={"card"}>

<div className={"card-head"}>

<div className={"card-title"}>
{"🔬 QC Test Log"}
</div>
{' '}
<button className={"btn btn-primary btn-sm"}>
{"+ New Test"}
</button>

</div>
{' '}
<div className={"card-body quality-assurance-qaqc-1"}>

<table >

<thead >
<tr >

<th >
{"Test ID"}
</th>
<th >
{"Batch/Lot"}
</th>
<th >
{"Type"}
</th>
<th >
{"Parameter"}
</th>
<th >
{"Result"}
</th>
<th >
{"Limit"}
</th>
<th >
{"Decision"}
</th>

</tr>
</thead>

<tbody >
{chatRecords.qc.map((row) => <ChatRow key={row.id} cells={row.cells} />)}

<tr >

<td className={"mono"}>
{"QC-0482"}
</td>

<td className={"mono"}>
{"PRD-0288"}
</td>

<td >
{"Micro"}
</td>

<td >
{"TPC (cfu/g)"}
</td>

<td className={"mono"}>
{"8,200"}
</td>

<td className={"mono"}>
{"<100,000"}
</td>

<td >
<span className={"chip chip-green"}>
{"PASS"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"QC-0481"}
</td>

<td className={"mono"}>
{"PL-0309"}
</td>

<td >
{"Micro"}
</td>

<td >
{"Salmonella"}
</td>

<td className={"mono"}>
{"Detected"}
</td>

<td className={"mono"}>
{"Absent"}
</td>

<td >
<span className={"chip chip-red"}>
{"FAIL"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"QC-0480"}
</td>

<td className={"mono"}>
{"PRD-0287"}
</td>

<td >
{"Chemical"}
</td>

<td >
{"SO₂ (ppm)"}
</td>

<td className={"mono"}>
{"28"}
</td>

<td className={"mono"}>
{"<100"}
</td>

<td >
<span className={"chip chip-green"}>
{"PASS"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"QC-0479"}
</td>

<td className={"mono"}>
{"PRD-0286"}
</td>

<td >
{"Organo"}
</td>

<td >
{"Sensory eval"}
</td>

<td className={"mono"}>
{"Score 4.2/5"}
</td>

<td className={"mono"}>
{">3.5"}
</td>

<td >
<span className={"chip chip-green"}>
{"PASS"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"QC-0478"}
</td>

<td className={"mono"}>
{"PRD-0290"}
</td>

<td >
{"Micro"}
</td>

<td >
{"Coliform"}
</td>

<td className={"mono"}>
{"Pending"}
</td>

<td className={"mono"}>
{"<10"}
</td>

<td >
<span className={"chip chip-amber"}>
{"PENDING"}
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
{"🔍 Lot Traceability — QC-0481"}
</div>
</div>
{' '}
<div className={"card-body"}>

<div className={"alert-strip critical"}>
{"⛔ Salmonella detected. Lot quarantined."}
</div>
{' '}
<div className={"timeline-item"}>

<div className={"tl-dot crit"} />
{' '}
<div >

<div className={"tl-text"}>
<strong >
{"QC Test QC-0481"}
</strong>
{" — Salmonella detected"}
</div>
{' '}
<div className={"tl-time"}>
{"15 Jun, 11:50 PM"}
</div>

</div>

</div>
{' '}
<div className={"timeline-item"}>

<div className={"tl-dot warn"} />
{' '}
<div >

<div className={"tl-text"}>
<strong >
{"Processing Batch"}
</strong>
{" — None (not yet processed)"}
</div>
{' '}
<div className={"tl-time"}>
{"Blocked before production"}
</div>

</div>

</div>
{' '}
<div className={"timeline-item"}>

<div className={"tl-dot"} />
{' '}
<div >

<div className={"tl-text"}>
<strong >
{"Procurement Lot PL-0309"}
</strong>
{" — 1,600 kg Vannamei from Bay Catchers"}
</div>
{' '}
<div className={"tl-time"}>
{"14 Jun, 3:00 PM · ₹172/kg"}
</div>

</div>

</div>
{' '}
<div className={"timeline-item"}>

<div className={"tl-dot"} />
{' '}
<div >

<div className={"tl-text"}>
<strong >
{"Supplier: Bay Catchers"}
</strong>
{" — Thoothukudi Landing Centre"}
</div>
{' '}
<div className={"tl-time"}>
{"Notified for corrective action"}
</div>

</div>

</div>

</div>

</div>

</div>

</div>
  );
}
