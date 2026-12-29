import '../assets/styles/BatchFlowAndStoresPage.css';


export default function BatchFlowAndStoresPage() {
  
  return (
<div id={"panel-flow"} className={"panel active"}>
<div className={"kpi-grid"}>
<div className={"kpi-card teal"}>
<div className={"kpi-label"}>
{"Active batches"}
</div>
<div className={"kpi-value"}>
{"4"}
</div>
<div className={"kpi-sub"}>
{"in the plant now"}
</div>
</div>
<div className={"kpi-card "}>
<div className={"kpi-label"}>
{"Received"}
</div>
<div className={"kpi-value"}>
{"16,700 kg"}
</div>
<div className={"kpi-sub"}>
{"all batches"}
</div>
</div>
<div className={"kpi-card red"}>
<div className={"kpi-label"}>
{"Cleaning wastage"}
</div>
<div className={"kpi-value"}>
{"5.7%"}
</div>
<div className={"kpi-sub"}>
{"of received kg"}
</div>
</div>
<div className={"kpi-card gold"}>
<div className={"kpi-label"}>
{"Treatment gain"}
</div>
<div className={"kpi-value"}>
{"+2.8%"}
</div>
<div className={"kpi-sub"}>
{"after soak / treatment"}
</div>
</div>
<div className={"kpi-card teal"}>
<div className={"kpi-label"}>
{"Overall yield"}
</div>
<div className={"kpi-value"}>
{"63.2%"}
</div>
<div className={"kpi-sub"}>
{"packed / received"}
</div>
</div>
<div className={"kpi-card red"}>
<div className={"kpi-label"}>
{"Slips awaiting Accounts"}
</div>
<div className={"kpi-value"}>
{"2"}
</div>
<div className={"kpi-sub"}>
{"to be rated"}
</div>
</div>
</div>
{' '}
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"🧭 Checkpoints — click a step to record it in chat"}
</div>
<span className={"chip chip-gray"}>
{"Purchase → Landing → Processing → Batch → Stock / Order"}
</span>
</div>
<div className={"card-body"}>
<div className={"fl-rib"}>
<div className={"fl-st"}>
<b >
{"0"}
</b>
<span >
{"Receiving"}
</span>
</div>
<div className={"fl-st"}>
<b >
{"1"}
</b>
<span >
{"Landing QC"}
</span>
</div>
<div className={"fl-st"}>
<b >
{"1"}
</b>
<span >
{"Cleaning"}
</span>
</div>
<div className={"fl-st"}>
<b >
{"0"}
</b>
<span >
{"Treatment"}
</span>
</div>
<div className={"fl-st"}>
<b >
{"0"}
</b>
<span >
{"Processing"}
</span>
</div>
<div className={"fl-st"}>
<b >
{"0"}
</b>
<span >
{"Grading"}
</span>
</div>
<div className={"fl-st"}>
<b >
{"1"}
</b>
<span >
{"Freeze & Pack"}
</span>
</div>
<div className={"fl-st"}>
<b >
{"1"}
</b>
<span >
{"Store"}
</span>
</div>
<div className={"fl-st"}>
<b >
{"0"}
</b>
<span >
{"Dispatch"}
</span>
</div>
</div>
</div>
</div>
{' '}
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"📦 Production batches — weight & wastage at every checkpoint"}
</div>
<button className={"btn btn-primary btn-sm"}>
{"💬 Receive batch"}
</button>
</div>
<div className={"card-body batch-flow-and-stores-1"}>
<table >
<thead >
<tr >
<th >
{"Batch"}
</th>
<th >
{"Order"}
</th>
<th >
{"Product"}
</th>
<th >
{"Vendor"}
</th>
<th >
{"Received"}
</th>
<th >
{"Cleaned (wastage)"}
</th>
<th >
{"Treated (gain)"}
</th>
<th >
{"Processed"}
</th>
<th >
{"Grade"}
</th>
<th >
{"Packed"}
</th>
<th >
{"Yield"}
</th>
<th >
{"Status"}
</th>
<th >
{"Store"}
</th>
</tr>
</thead>
<tbody >
<tr >
<td className={"mono"}>
{"BT-0291"}
</td>
<td className={"mono"}>
{"ORD-1042"}
</td>
<td >
{"Vannamei"}
</td>
<td >
{"Rajan Fisheries"}
</td>
<td className={"mono"}>
{"4,200"}
</td>
<td className={"mono"}>
{"3,950 (6.0%)"}
</td>
<td className={"mono"}>
{"4,070 (+3.0%)"}
</td>
<td className={"mono"}>
{"2,700"}
</td>
<td className={"mono"}>
{"26/30"}
</td>
<td className={"mono"}>
{"2,650 · 265 ctn"}
</td>
<td className={"mono"}>
{"63.1%"}
</td>
<td >
<span className={"chip chip-teal"}>
{"In store"}
</span>
</td>
<td className={"mono"}>
{"Store 1 · Against"}
</td>
</tr>
<tr >
<td className={"mono"}>
{"BT-0292"}
</td>
<td className={"mono"}>
{"ORD-1042"}
</td>
<td >
{"Vannamei"}
</td>
<td >
{"Coastal Aqua"}
</td>
<td className={"mono"}>
{"3,000"}
</td>
<td className={"mono"}>
{"2,830 (5.7%)"}
</td>
<td className={"mono"}>
{"2,900 (+2.5%)"}
</td>
<td className={"mono"}>
{"1,930"}
</td>
<td className={"mono"}>
{"26/30"}
</td>
<td className={"mono"}>
{"1,900 · 190 ctn"}
</td>
<td className={"mono"}>
{"63.3%"}
</td>
<td >
<span className={"chip chip-blue"}>
{"Freeze & Pack ✓"}
</span>
</td>
<td className={"mono"}>
{"—"}
</td>
</tr>
<tr >
<td className={"mono"}>
{"BT-0293"}
</td>
<td className={"mono"}>
{"ORD-1041"}
</td>
<td >
{"Tiger Prawn"}
</td>
<td >
{"Blue Tide Traders"}
</td>
<td className={"mono"}>
{"2,800"}
</td>
<td className={"mono"}>
{"2,650 (5.4%)"}
</td>
<td className={"mono"}>
{"—"}
</td>
<td className={"mono"}>
{"—"}
</td>
<td className={"mono"}>
{"—"}
</td>
<td className={"mono"}>
{"—"}
</td>
<td className={"mono"}>
{"—"}
</td>
<td >
<span className={"chip chip-blue"}>
{"Cleaning ✓"}
</span>
</td>
<td className={"mono"}>
{"—"}
</td>
</tr>
<tr >
<td className={"mono"}>
{"BT-0294"}
</td>
<td className={"mono"}>
{"Stock"}
</td>
<td >
{"Squid"}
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
<td className={"mono"}>
{"—"}
</td>
<td className={"mono"}>
{"—"}
</td>
<td className={"mono"}>
{"—"}
</td>
<td className={"mono"}>
{"—"}
</td>
<td className={"mono"}>
{"—"}
</td>
<td >
<span className={"chip chip-blue"}>
{"Landing QC ✓"}
</span>
</td>
<td className={"mono"}>
{"—"}
</td>
</tr>
<tr >
<td className={"mono"}>
{"BT-0295"}
</td>
<td className={"mono"}>
{"ORD-1039"}
</td>
<td >
{"Vannamei"}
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
<td className={"mono"}>
{"—"}
</td>
<td className={"mono"}>
{"—"}
</td>
<td className={"mono"}>
{"—"}
</td>
<td className={"mono"}>
{"—"}
</td>
<td className={"mono"}>
{"—"}
</td>
<td >
<span className={"chip chip-red"}>
{"QC failed"}
</span>
</td>
<td className={"mono"}>
{"—"}
</td>
</tr>
</tbody>
</table>
</div>
</div>
{' '}
<div className={"two-col"}>
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"🧾 Vendor slips → Accounts rate"}
</div>
</div>
<div className={"card-body batch-flow-and-stores-2"}>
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
{"Rate ₹/kg"}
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
{' '}
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"🏬 Stores — stock by category (kg)"}
</div>
<button className={"btn btn-outline btn-sm"}>
{"💬 Move to store"}
</button>
</div>
<div className={"card-body batch-flow-and-stores-2"}>
<table >
<thead >
<tr >
<th >
{"Store"}
</th>
<th >
{"Against order"}
</th>
<th >
{"Excess"}
</th>
<th >
{"Dead"}
</th>
<th >
{"Consumables"}
</th>
<th >
{"Total kg"}
</th>
</tr>
</thead>
<tbody >
<tr >
<td className="batch-flow-and-stores-3">
{"Store 1"}
</td>
<td className={"mono"}>
{"2,650"}
</td>
<td className={"mono"}>
{"0"}
</td>
<td className={"mono"}>
{"0"}
</td>
<td className={"mono"}>
{"—"}
</td>
<td className={"mono batch-flow-and-stores-4"}>
{"2,650"}
</td>
</tr>
<tr >
<td className="batch-flow-and-stores-3">
{"Store 2"}
</td>
<td className={"mono"}>
{"0"}
</td>
<td className={"mono"}>
{"0"}
</td>
<td className={"mono"}>
{"0"}
</td>
<td className={"mono"}>
{"65 rolls"}
</td>
<td className={"mono batch-flow-and-stores-4"}>
{"0"}
</td>
</tr>
<tr >
<td className="batch-flow-and-stores-3">
{"Store 3"}
</td>
<td className={"mono"}>
{"0"}
</td>
<td className={"mono"}>
{"0"}
</td>
<td className={"mono"}>
{"0"}
</td>
<td className={"mono"}>
{"1,200 pcs, 3,400 pcs"}
</td>
<td className={"mono batch-flow-and-stores-4"}>
{"0"}
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
{' '}
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"👥 Who does what (back office view)"}
</div>
</div>
<div className={"card-body batch-flow-and-stores-2"}>
<table >
<thead >
<tr >
<th >
{"Step"}
</th>
<th >
{"Owner"}
</th>
<th >
{"Output"}
</th>
</tr>
</thead>
<tbody >
<tr >
<td className="batch-flow-and-stores-3">
{"Receiving"}
</td>
<td >
{"Plant / receiving"}
</td>
<td >
{"Species–kg, vendor, weight-check report"}
</td>
</tr>
<tr >
<td className="batch-flow-and-stores-3">
{"Vendor slip → Rate"}
</td>
<td >
{"Accounts (back office)"}
</td>
<td >
{"Slip rated at today’s vendor rate → payable"}
</td>
</tr>
<tr >
<td className="batch-flow-and-stores-3">
{"Landing QC"}
</td>
<td >
{"QC"}
</td>
<td >
{"Pass / hold / fail"}
</td>
</tr>
<tr >
<td className="batch-flow-and-stores-3">
{"Cleaning · Treatment · Processing"}
</td>
<td >
{"Production"}
</td>
<td >
{"Wastage and weight gain per batch"}
</td>
</tr>
<tr >
<td className="batch-flow-and-stores-3">
{"Grading · Freeze & Pack"}
</td>
<td >
{"Production (order spec)"}
</td>
<td >
{"Graded kg, cartons, pack slip"}
</td>
</tr>
<tr >
<td className="batch-flow-and-stores-3">
{"Store"}
</td>
<td >
{"Stores"}
</td>
<td >
{"Against-order / excess / dead stock · Store 1-3"}
</td>
</tr>
<tr >
<td className="batch-flow-and-stores-3">
{"Order · Dispatch"}
</td>
<td >
{"Admin"}
</td>
<td >
{"Customer order, order day, dispatch"}
</td>
</tr>
<tr >
<td className="batch-flow-and-stores-3">
{"Funding · Close"}
</td>
<td >
{"Funder + CEO"}
</td>
<td >
{"Drawdown, customer payout, order & funding close"}
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
  );
}
