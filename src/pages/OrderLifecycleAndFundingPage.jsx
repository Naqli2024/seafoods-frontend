import '../assets/styles/OrderLifecycleAndFundingPage.css';


export default function OrderLifecycleAndFundingPage() {
  
  return (
<div id={"panel-lifecycle"} className={"panel active"}>
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"🔁 Order "}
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
<span className="order-lifecycle-and-funding-1">
{"Seafresh GmbH · Vannamei HLSO 26/30 · 18.5 MT"}
</span>
{' '}
<span className={"chip chip-blue"}>
{"OPEN"}
</span>
</div>
<div className="order-lifecycle-and-funding-2">
<button className={"btn btn-outline btn-sm"}>
{"💬 Funding"}
</button>
<button className={"btn btn-outline btn-sm"}>
{"💬 Customer payout"}
</button>
<button className={"btn btn-primary btn-sm"}>
{"💬 Close order"}
</button>
</div>
</div>
<div className={"card-body"}>
<div className={"fl-rib"}>
<div className={"lc-s d2"}>
{"✓ Order"}
</div>
<div className={"lc-s d2"}>
{"✓ Funding"}
</div>
<div className={"lc-s d2"}>
{"✓ Purchase"}
</div>
<div className={"lc-s d2"}>
{"✓ Production"}
</div>
<div className={"lc-s d2"}>
{"✓ Pack"}
</div>
<div className={"lc-s d2"}>
{"✓ Storage"}
</div>
<div className={"lc-s d1"}>
{"⏳ Freight"}
</div>
<div className={"lc-s d1"}>
{"⏳ Customer payout"}
</div>
<div className={"lc-s "}>
{"○ Order close"}
</div>
<div className={"lc-s "}>
{"○ Funding close"}
</div>
</div>
</div>
</div>
{' '}
<div className={"two-col"}>
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"💰 Cash, funding & customer payout"}
</div>
</div>
<div className={"card-body"}>
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Invoice value"}
</span>
<span className={"stat-val"}>
{"₹88,41,520"}
</span>
</div>
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Customer payouts received"}
</span>
<span className={"stat-val"}>
{"₹10,00,000"}
</span>
</div>
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Outstanding from customer"}
</span>
<span className={"stat-val"}>
{"₹78,41,520"}
</span>
</div>
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Funding drawn"}
</span>
<span className={"stat-val"}>
{"₹40,00,000"}
</span>
</div>
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Interest accrued"}
</span>
<span className={"stat-val"}>
{"₹24,986"}
</span>
</div>
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Net profit (Order P&L)"}
</span>
<span className={"stat-val"}>
<span className="order-lifecycle-and-funding-3">
{"₹18.93 L · 21.4%"}
</span>
</span>
</div>
<button className={"btn btn-outline btn-sm order-lifecycle-and-funding-4"}>
{"Open full Order P&L →"}
</button>
</div>
</div>
{' '}
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"⚖️ Wage & loss against this order"}
</div>
</div>
<div className={"card-body"}>
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Labour wages (runs + vouchers)"}
</span>
<span className={"stat-val"}>
{"₹4,38,725"}
</span>
</div>
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Weight loss (cleaning + processing)"}
</span>
<span className={"stat-val"}>
{"500 kg"}
</span>
</div>
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Loss value @ ₹181.58/kg"}
</span>
<span className={"stat-val"}>
{"₹90,792"}
</span>
</div>
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Treatment weight gain"}
</span>
<span className={"stat-val"}>
{"190 kg · ₹34,501"}
</span>
</div>
<div className={"stat-row"}>
<span className={"stat-label"}>
{"Net weight effect"}
</span>
<span className={"stat-val"}>
{"– ₹56,291"}
</span>
</div>
</div>
</div>
</div>
{' '}
<div className={"two-col"}>
<div className={"card"}>
<div className={"card-head"}>
<div className={"card-title"}>
{"🏦 Funding ledger"}
</div>
</div>
<div className={"card-body order-lifecycle-and-funding-5"}>
<table >
<thead >
<tr >
<th >
{"ID"}
</th>
<th >
{"Order"}
</th>
<th >
{"Financier"}
</th>
<th >
{"Drawn"}
</th>
<th >
{"Principal"}
</th>
<th >
{"Rate"}
</th>
<th >
{"Days"}
</th>
<th >
{"Interest"}
</th>
<th >
{"Status"}
</th>
</tr>
</thead>
<tbody >
<tr >
<td className={"mono"}>
{"FD-0001"}
</td>
<td className={"mono"}>
{"ORD-1042"}
</td>
<td >
{"Sagar Finance"}
</td>
<td className={"mono"}>
{"08 Dec"}
</td>
<td className={"mono"}>
{"₹40,00,000"}
</td>
<td className={"mono"}>
{"12%"}
</td>
<td className={"mono"}>
{"19"}
</td>
<td className={"mono"}>
{"₹24,986"}
</td>
<td >
<span className={"chip chip-amber"}>
{"Open"}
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
{"💵 Customer payouts"}
</div>
</div>
<div className={"card-body order-lifecycle-and-funding-6"}>
<table >
<thead >
<tr >
<th >
{"Order"}
</th>
<th >
{"Date"}
</th>
<th >
{"Mode"}
</th>
<th >
{"Amount"}
</th>
</tr>
</thead>
<tbody >
<tr >
<td className={"mono"}>
{"ORD-1042"}
</td>
<td className={"mono"}>
{"11 Dec"}
</td>
<td >
{"Advance"}
</td>
<td className={"mono"}>
{"₹10,00,000"}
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
