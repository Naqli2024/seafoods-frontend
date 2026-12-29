import { useRecords, ChatRow } from '../components/chat/Records';
import '../assets/styles/GatePassAndSecurityPage.css';


export default function GatePassAndSecurityPage() {
  const { records: chatRecords } = useRecords();
  
  return (
<div id={"panel-gatepass"} className={"panel active"}>

<div className={"kpi-grid"}>

<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Visitors Today"}
</div>
{' '}
<div className={"kpi-value"}>
{"12"}
</div>
{' '}
<div className={"kpi-sub"}>
{"4 currently inside"}
</div>

</div>
{' '}
<div className={"kpi-card teal"}>

<div className={"kpi-label"}>
{"Vehicle Movements"}
</div>
{' '}
<div className={"kpi-value"}>
{"28"}
</div>
{' '}
<div className={"kpi-sub"}>
{"18 in / 10 out"}
</div>

</div>
{' '}
<div className={"kpi-card gold"}>

<div className={"kpi-label"}>
{"Material Out"}
</div>
{' '}
<div className={"kpi-value"}>
{"9.6 MT"}
</div>
{' '}
<div className={"kpi-sub"}>
{"dispatched today"}
</div>

</div>
{' '}
<div className={"kpi-card"}>

<div className={"kpi-label"}>
{"Returnable Pass Open"}
</div>
{' '}
<div className={"kpi-value"}>
{"3"}
</div>
{' '}
<div className={"kpi-sub"}>
{"pending return"}
</div>

</div>

</div>
{' '}
<div className={"two-col"}>

<div className={"card"}>

<div className={"card-head"}>

<div className={"card-title"}>
{"🚛 Vehicle Gate Pass Log"}
</div>
{' '}
<button className={"btn btn-primary btn-sm"}>
{"+ New Gate Pass"}
</button>

</div>
{' '}
<div className={"card-body gate-pass-and-security-1"}>

<table >

<thead >
<tr >

<th >
{"Pass #"}
</th>
<th >
{"Vehicle"}
</th>
<th >
{"Driver"}
</th>
<th >
{"Purpose"}
</th>
<th >
{"Direction"}
</th>
<th >
{"Time"}
</th>
<th >
{"Status"}
</th>

</tr>
</thead>

<tbody >
{chatRecords.gates.map((row) => <ChatRow key={row.id} cells={row.cells} />)}

<tr >

<td className={"mono"}>
{"GP-0841"}
</td>

<td className={"mono"}>
{"TN-11 AV 4421"}
</td>

<td >
{"Murugan S."}
</td>

<td >
{"HLSO Dispatch"}
</td>

<td >
<span className={"chip chip-blue"}>
{"OUT"}
</span>
</td>

<td className={"mono"}>
{"08:20 AM"}
</td>

<td >
<span className={"chip chip-green"}>
{"Exited"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"GP-0840"}
</td>

<td className={"mono"}>
{"TN-58 CK 9910"}
</td>

<td >
{"Senthil K."}
</td>

<td >
{"Raw Material In"}
</td>

<td >
<span className={"chip chip-teal"}>
{"IN"}
</span>
</td>

<td className={"mono"}>
{"07:20 AM"}
</td>

<td >
<span className={"chip chip-green"}>
{"Entered"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"GP-0839"}
</td>

<td className={"mono"}>
{"TN-28 GH 0022"}
</td>

<td >
{"Arun V."}
</td>

<td >
{"Ice Delivery"}
</td>

<td >
<span className={"chip chip-teal"}>
{"IN"}
</span>
</td>

<td className={"mono"}>
{"06:45 AM"}
</td>

<td >
<span className={"chip chip-green"}>
{"Entered"}
</span>
</td>

</tr>

<tr >

<td className={"mono"}>
{"GP-0838"}
</td>

<td className={"mono"}>
{"TN-11 AD 7823"}
</td>

<td >
{"Ramesh P."}
</td>

<td >
{"Equipment (Returnable)"}
</td>

<td >
<span className={"chip chip-teal"}>
{"IN"}
</span>
</td>

<td className={"mono"}>
{"Yesterday"}
</td>

<td >
<span className={"chip chip-amber"}>
{"Return Pending"}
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
{"🧑 Visitor Register"}
</div>
</div>
{' '}
<div className={"card-body gate-pass-and-security-1"}>

<table >

<thead >
<tr >
<th >
{"Name"}
</th>
<th >
{"Mobile"}
</th>
<th >
{"Purpose"}
</th>
<th >
{"In"}
</th>
<th >
{"Out"}
</th>
<th >
{"Status"}
</th>
</tr>
</thead>

<tbody >

<tr >

<td >
{"K. Balasubramaniam"}
</td>

<td className={"mono"}>
{"98400-XXXXX"}
</td>

<td >
{"Auditor"}
</td>

<td className={"mono"}>
{"09:30 AM"}
</td>

<td className={"mono"}>
{"—"}
</td>

<td >
<span className={"chip chip-blue"}>
{"Inside"}
</span>
</td>

</tr>

<tr >

<td >
{"S. Raghunathan"}
</td>

<td className={"mono"}>
{"94440-XXXXX"}
</td>

<td >
{"Lab Technician"}
</td>

<td className={"mono"}>
{"10:00 AM"}
</td>

<td className={"mono"}>
{"—"}
</td>

<td >
<span className={"chip chip-blue"}>
{"Inside"}
</span>
</td>

</tr>

<tr >

<td >
{"Priya Menon"}
</td>

<td className={"mono"}>
{"99400-XXXXX"}
</td>

<td >
{"Bank Officer"}
</td>

<td className={"mono"}>
{"08:00 AM"}
</td>

<td className={"mono"}>
{"09:15 AM"}
</td>

<td >
<span className={"chip chip-gray"}>
{"Exited"}
</span>
</td>

</tr>

</tbody>

</table>

</div>

</div>

</div>

</div>
  );
}
