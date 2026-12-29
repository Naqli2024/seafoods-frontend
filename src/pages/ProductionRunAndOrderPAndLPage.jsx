import '../assets/styles/ProductionRunAndOrderPAndLPage.css';


export default function ProductionRunAndOrderPAndLPage() {
  
  return (
<div id={"panel-prodrun"} className={"panel active"}>
<div id={"pr-top"}>
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"🏗️ Order "}
<select className={"form-input"} defaultValue={"ORD-1042"}>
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
{' '}
<span className="production-run-and-order-p-and-l-1">
{"Seafresh GmbH · Vannamei HLSO 26/30 · 18.5 MT"}
</span>
</div>
{' '}
<div className="production-run-and-order-p-and-l-2">
<button className={"btn btn-primary btn-sm"}>
{"💬 Add production run"}
</button>
<button className={"btn btn-outline btn-sm"}>
{"💬 Add voucher"}
</button>
</div>
</div>
{' '}
<div className={"card-body"}>
<div className="production-run-and-order-p-and-l-3">
<div className={"form-group"}>
<span className={"form-label"}>
{"Rate $/kg"}
</span>
<input className={"form-input"} type={"number"} step={"any"} defaultValue={"5.8"} />
</div>
<div className={"form-group"}>
<span className={"form-label"}>
{"₹ per $"}
</span>
<input className={"form-input"} type={"number"} step={"any"} defaultValue={"82.4"} />
</div>
<div className={"form-group"}>
<span className={"form-label"}>
{"Agent comm %"}
</span>
<input className={"form-input"} type={"number"} step={"any"} defaultValue={"0"} />
</div>
<div className={"form-group"}>
<span className={"form-label"}>
{"Interest % p.a."}
</span>
<input className={"form-input"} type={"number"} step={"any"} defaultValue={"11"} />
</div>
<div className={"form-group"}>
<span className={"form-label"}>
{"Funds blocked (days)"}
</span>
<input className={"form-input"} type={"number"} step={"any"} defaultValue={"60"} />
</div>
<div className={"form-group"}>
<span className={"form-label"}>
{"LC/bank charges %"}
</span>
<input className={"form-input"} type={"number"} step={"any"} defaultValue={"0.4"} />
</div>
{' '}
<div className={"form-group"}>
<span className={"form-label"}>
{"P&L basis"}
</span>
<select className={"form-input"} defaultValue={"projected"}>
<option value={"produced"}>
{"Produced qty (actual)"}
</option>
<option value={"projected"}>
{"Full order (projected)"}
</option>
</select>
</div>
</div>
</div>
</div>
</div>
<div id={"pr-body"}>
<div className={"kpi-grid"}>
<div className={"kpi-card teal"}>
<div className={"kpi-label"}>
{"Revenue"}
</div>
<div className={"kpi-value"}>
{"₹88.42 L"}
</div>
<div className={"kpi-sub"}>
{"projected"}
</div>
</div>
<div className={"kpi-card gold"}>
<div className={"kpi-label"}>
{"Total cost + finance"}
</div>
<div className={"kpi-value"}>
{"₹69.49 L"}
</div>
<div className={"kpi-sub"}>
{"₹375.60/kg finished"}
</div>
</div>
<div className={"kpi-card teal"}>
<div className={"kpi-label"}>
{"Net profit"}
</div>
<div className={"kpi-value"}>
{"₹18.93 L"}
</div>
<div className={"kpi-sub"}>
{"after interest & all vouchers"}
</div>
</div>
<div className={"kpi-card teal"}>
<div className={"kpi-label"}>
{"Net margin"}
</div>
<div className={"kpi-value"}>
{"21.4%"}
</div>
<div className={"kpi-sub"}>
{"of revenue"}
</div>
</div>
<div className={"kpi-card "}>
<div className={"kpi-label"}>
{"Avg yield"}
</div>
<div className={"kpi-value"}>
{"63.2%"}
</div>
<div className={"kpi-sub"}>
{"finished / raw"}
</div>
</div>
<div className={"kpi-card red"}>
<div className={"kpi-label"}>
{"Wastage"}
</div>
<div className={"kpi-value"}>
{"12.6%"}
</div>
<div className={"kpi-sub"}>
{"910 kg lost"}
</div>
</div>
</div>
{' '}
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"📈 Order progress & mass balance"}
</div>
<span className={"chip chip-teal"}>
{"Break-even $4.56/kg vs selling $5.80/kg (₹477.92)"}
</span>
</div>
<div className={"card-body"}>

<div className="production-run-and-order-p-and-l-4">
<span >
{"Produced 4,550 kg of 18,500 kg ordered"}
</span>
<span className={"mono"}>
{"24.6%"}
</span>
</div>
{' '}
<div className={"progress-wrap"}>
<div className={"progress-fill production-run-and-order-p-and-l-5"} />
</div>
{' '}
<div className={"yield-bar production-run-and-order-p-and-l-6"}>
<div className={"yb-seg production-run-and-order-p-and-l-7"}>
{"Finished 4,550"}
</div>
<div className={"yb-seg production-run-and-order-p-and-l-8"}>
{"By-prod 1,740"}
</div>
<div className={"yb-seg production-run-and-order-p-and-l-9"}>
{"Waste 910"}
</div>
</div>
</div>
</div>
{' '}
<div className={"two-col"}>
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"🏭 Daily production runs"}
</div>
<span className={"chip chip-blue"}>
{"2 runs"}
</span>
</div>
<div className={"card-body production-run-and-order-p-and-l-10"}>
<table >
<thead >
<tr >
<th >
{"Run"}
</th>
<th >
{"Date"}
</th>
<th >
{"Raw kg"}
</th>
<th >
{"Landed ₹/kg"}
</th>
<th >
{"Output"}
</th>
<th >
{"Yield"}
</th>
<th >
{"By-prod"}
</th>
<th >
{"Waste"}
</th>
<th >
{"Cost ₹/kg"}
</th>
</tr>
</thead>
<tbody >
<tr >
<td className={"mono"}>
{"PRD-0288"}
</td>
<td className={"mono"}>
{"12 Jun"}
</td>
<td className={"mono"}>
{"4,200"}
</td>
<td className={"mono"}>
{"192.33"}
</td>
<td className={"mono"}>
{"2,650"}
</td>
<td >
<span className={"chip chip-green"}>
{"63.1%"}
</span>
</td>
<td className={"mono"}>
{"1,000"}
</td>
<td className={"mono"}>
{"550 (13.1%)"}
</td>
<td className={"mono"}>
{"341.02"}
</td>
</tr>
<tr >
<td className={"mono"}>
{"PRD-0289"}
</td>
<td className={"mono"}>
{"13 Jun"}
</td>
<td className={"mono"}>
{"3,000"}
</td>
<td className={"mono"}>
{"190.00"}
</td>
<td className={"mono"}>
{"1,900"}
</td>
<td >
<span className={"chip chip-green"}>
{"63.3%"}
</span>
</td>
<td className={"mono"}>
{"740"}
</td>
<td className={"mono"}>
{"360 (12.0%)"}
</td>
<td className={"mono"}>
{"335.46"}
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
{"💹 Order P&L — ORD-1042"}
</div>
<button className={"btn btn-outline btn-sm"}>
{"🖨 Print"}
</button>
</div>
<div className={"card-body"}>
<div className={"pl-row"}>
<span className={"pl-label"}>
{"Revenue — full order, projected"}
</span>
<span className={"pl-val production-run-and-order-p-and-l-11"}>
{"₹88,41,520"}
</span>
</div>
<div className={"pl-row"}>
<span className={"pl-label"}>
{"Raw material purchase (landed) · 7,200 kg"}
</span>
<span className={"pl-val production-run-and-order-p-and-l-12"}>
{"– ₹56,01,987"}
</span>
</div>
<div className={"pl-row"}>
<span className={"pl-label"}>
{"By-product credit (shell/head)"}
</span>
<span className={"pl-val production-run-and-order-p-and-l-11"}>
{"₹3,53,736"}
</span>
</div>
<div className={"pl-row"}>
<span className={"pl-label"}>
{"Labour (runs + vouchers)"}
</span>
<span className={"pl-val production-run-and-order-p-and-l-12"}>
{"– ₹4,38,725"}
</span>
</div>
<div className={"pl-row"}>
<span className={"pl-label"}>
{"Packaging"}
</span>
<span className={"pl-val production-run-and-order-p-and-l-12"}>
{"– ₹2,18,341"}
</span>
</div>
<div className={"pl-row"}>
<span className={"pl-label"}>
{"Freezing & utilities"}
</span>
<span className={"pl-val production-run-and-order-p-and-l-12"}>
{"– ₹1,58,978"}
</span>
</div>
<div className={"pl-row"}>
<span className={"pl-label"}>
{"Plant overhead (₹12.2/kg)"}
</span>
<span className={"pl-val production-run-and-order-p-and-l-12"}>
{"– ₹2,25,700"}
</span>
</div>
<div className={"pl-row production-run-and-order-p-and-l-13"}>
<span className={"pl-label"}>
{"GROSS PROFIT"}
</span>
<span className={"pl-val production-run-and-order-p-and-l-11"}>
{"₹25,51,525"}
</span>
</div>
<div className={"pl-row"}>
<span className={"pl-label"}>
{"Freight & insurance"}
</span>
<span className={"pl-val production-run-and-order-p-and-l-12"}>
{"– ₹4,20,000"}
</span>
</div>
<div className={"pl-row"}>
<span className={"pl-label"}>
{"CHA / documentation"}
</span>
<span className={"pl-val production-run-and-order-p-and-l-12"}>
{"– ₹38,000"}
</span>
</div>
<div className={"pl-row"}>
<span className={"pl-label"}>
{"Inspection / MPEDA"}
</span>
<span className={"pl-val production-run-and-order-p-and-l-12"}>
{"– ₹22,000"}
</span>
</div>
<div className={"pl-row"}>
<span className={"pl-label"}>
{"Travel"}
</span>
<span className={"pl-val production-run-and-order-p-and-l-12"}>
{"– ₹15,000"}
</span>
</div>
<div className={"pl-row"}>
<span className={"pl-label"}>
{"Misc & consumables"}
</span>
<span className={"pl-val production-run-and-order-p-and-l-12"}>
{"– ₹8,500"}
</span>
</div>
<div className={"pl-row"}>
<span className={"pl-label"}>
{"Agent commission (0%)"}
</span>
<span className={"pl-val production-run-and-order-p-and-l-11"}>
{"₹0"}
</span>
</div>
<div className={"pl-row production-run-and-order-p-and-l-13"}>
<span className={"pl-label"}>
{"OPERATING PROFIT"}
</span>
<span className={"pl-val production-run-and-order-p-and-l-11"}>
{"₹20,48,025"}
</span>
</div>
<div className={"pl-row"}>
<span className={"pl-label"}>
{"Interest on funds (11% × 60 days)"}
</span>
<span className={"pl-val production-run-and-order-p-and-l-12"}>
{"– ₹1,19,699"}
</span>
</div>
<div className={"pl-row"}>
<span className={"pl-label"}>
{"LC / bank charges (0.4%)"}
</span>
<span className={"pl-val production-run-and-order-p-and-l-12"}>
{"– ₹35,366"}
</span>
</div>
<div className={"pl-row"}>
<span className={"pl-label"}>
{"NET PROFIT"}
</span>
<span className={"pl-val production-run-and-order-p-and-l-11"}>
{"₹18,92,960"}
</span>
</div>
</div>
</div>
</div>
{' '}
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"🧾 Expense vouchers — ORD-1042"}
</div>
<div className="production-run-and-order-p-and-l-2">
<button className={"btn btn-outline btn-sm"}>
{"⬇ CSV"}
</button>
<button className={"btn btn-primary btn-sm"}>
{"+ Voucher"}
</button>
</div>
</div>
<div className={"card-body production-run-and-order-p-and-l-14"}>
<table >
<thead >
<tr >
<th >
{"Voucher"}
</th>
<th >
{"Date"}
</th>
<th >
{"Category"}
</th>
<th >
{"Payee"}
</th>
<th >
{"Amount"}
</th>
<th  />
</tr>
</thead>
<tbody >
<tr >
<td className={"mono"}>
{"V-0001"}
</td>
<td className={"mono"}>
{"14 Jun"}
</td>
<td >
<span className={"chip chip-gray"}>
{"Freight & Insurance"}
</span>
</td>
<td >
{"Maersk Line"}
</td>
<td className={"mono"}>
{"₹4,20,000"}
</td>
<td >
<button className={"btn btn-outline btn-sm"}>
{"✕"}
</button>
</td>
</tr>
<tr >
<td className={"mono"}>
{"V-0002"}
</td>
<td className={"mono"}>
{"14 Jun"}
</td>
<td >
<span className={"chip chip-gray"}>
{"CHA / Documentation"}
</span>
</td>
<td >
{"Chennai CHA"}
</td>
<td className={"mono"}>
{"₹38,000"}
</td>
<td >
<button className={"btn btn-outline btn-sm"}>
{"✕"}
</button>
</td>
</tr>
<tr >
<td className={"mono"}>
{"V-0003"}
</td>
<td className={"mono"}>
{"14 Jun"}
</td>
<td >
<span className={"chip chip-gray"}>
{"Inspection / MPEDA"}
</span>
</td>
<td >
{"EIC / MPEDA"}
</td>
<td className={"mono"}>
{"₹22,000"}
</td>
<td >
<button className={"btn btn-outline btn-sm"}>
{"✕"}
</button>
</td>
</tr>
<tr >
<td className={"mono"}>
{"V-0004"}
</td>
<td className={"mono"}>
{"14 Jun"}
</td>
<td >
<span className={"chip chip-gray"}>
{"Labour"}
</span>
</td>
<td >
{"Container stuffing gang"}
</td>
<td className={"mono"}>
{"₹24,000"}
</td>
<td >
<button className={"btn btn-outline btn-sm"}>
{"✕"}
</button>
</td>
</tr>
<tr >
<td className={"mono"}>
{"V-0005"}
</td>
<td className={"mono"}>
{"14 Jun"}
</td>
<td >
<span className={"chip chip-gray"}>
{"Travel"}
</span>
</td>
<td >
{"Buyer visit & sampling"}
</td>
<td className={"mono"}>
{"₹15,000"}
</td>
<td >
<button className={"btn btn-outline btn-sm"}>
{"✕"}
</button>
</td>
</tr>
<tr >
<td className={"mono"}>
{"V-0006"}
</td>
<td className={"mono"}>
{"14 Jun"}
</td>
<td >
<span className={"chip chip-gray"}>
{"Misc"}
</span>
</td>
<td >
{"Courier & sundry"}
</td>
<td className={"mono"}>
{"₹8,500"}
</td>
<td >
<button className={"btn btn-outline btn-sm"}>
{"✕"}
</button>
</td>
</tr>
<tr className="production-run-and-order-p-and-l-15">
<td className="production-run-and-order-p-and-l-16" colSpan={"4"}>
{"Total vouchers"}
</td>
<td className={"mono production-run-and-order-p-and-l-16"}>
{"₹5,27,500"}
</td>
<td  />
</tr>
</tbody>
</table>
</div>
</div>
</div>
</div>
  );
}
