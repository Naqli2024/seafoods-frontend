import "../assets/styles/VendorManagementPage.css";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getVendorSummary,
  getVendorRanking,
  getVendorPayouts,
} from "../redux/vendor/VendorSlice";
import { getVendorPurchase } from "../redux/vendor/VendorPurchaseSlice";

export default function VendorManagementPage() {
  const dispatch = useDispatch();

  const {
    summary,
    ranking,
    loading,
    rankingLoading,
    error,
    rankingError,
    payables,
    paymentRegister,
    payoutLoading,
    payoutError,
  } = useSelector((state) => state.vendor);
  const {
    purchaseLots,
    summary: purchaseSummary,
    loading: purchaseLoading,
    error: purchaseError,
  } = useSelector((state) => state.vendorPurchase);

  useEffect(() => {
    dispatch(getVendorPurchase());
  }, [dispatch]);

  useEffect(() => {
    dispatch(getVendorSummary());
    dispatch(getVendorRanking());
    dispatch(getVendorPayouts());
  }, [dispatch]);
  // useEffect(() => {
  //   if (ranking) {
  //     console.log("Vendor Ranking API Response:", ranking);
  //     console.log("Vendor Ranking Values:", ranking?.rankings);
  //   }
  // }, [ranking]);
  const topVendor = ranking?.topVendor;

  // Indian currency format
  // const formatCurrency = (amount) =>
  //   new Intl.NumberFormat("en-IN", {
  //     style: "currency",
  //     currency: "INR",
  //     maximumFractionDigits: 0,
  //   }).format(amount || 0);

  return (
    <div id={"panel-vendors"} className={"panel active"}>
      {loading && !summary ? (
        <div className="card">Loading vendor summary...</div>
      ) : error ? (
        <div className="card">Failed to load vendor summary.</div>
      ) : (
        <div className="kpi-grid">
          {/* Active Vendors */}
          <div className="kpi-card">
            <div className="kpi-label">Active vendors</div>

            <div className="kpi-value">{summary?.activeVendors ?? 0}</div>

            <div className="kpi-sub">
              Across {summary?.landingCentresCount ?? 0} landing centres
            </div>
          </div>

          {/* Today's Purchase Cost */}
          <div className="kpi-card teal">
            <div className="kpi-label">Today's purchase cost</div>

            <div className="kpi-value">₹{summary?.todayPurchaseCost}</div>

            <div className="kpi-sub">
              {summary?.totalKg ?? 0} kg · avg ₹{summary?.avgRatePerKg}/kg
            </div>
          </div>

          {/* Benchmark Saving */}
          <div className="kpi-card">
            <div className="kpi-label">Vs benchmark</div>

            <div className="kpi-value">₹{summary?.vsBenchmarkSaving}</div>

            <div className="kpi-sub">Saved today</div>
          </div>

          {/* Payable Outstanding */}
          <div className="kpi-card gold">
            <div className="kpi-label">Payable outstanding</div>

            <div className="kpi-value">₹{summary?.payableOutstanding}</div>

            <div className="kpi-sub">Outstanding vendor payable</div>
          </div>

          {/* Paid Today */}
          <div className="kpi-card">
            <div className="kpi-label">Paid today</div>

            <div className="kpi-value">₹{summary?.paidToday}</div>

            <div className="kpi-sub">{summary?.payoutCount ?? 0} payouts</div>
          </div>

          {/* Top Vendor */}
          <div className="kpi-card teal">
            <div className="kpi-label">Top vendor</div>

            {rankingLoading ? (
              <div className="kpi-value">Loading...</div>
            ) : rankingError ? (
              <div className="kpi-value">Unavailable</div>
            ) : topVendor ? (
              <>
                <div className="kpi-value">{topVendor.name}</div>

                <div className="kpi-sub">
                  Score {topVendor.score} · Grade {topVendor.grade}
                </div>

                <div className="kpi-sub">{topVendor.centre}</div>
              </>
            ) : (
              <div className="kpi-value">No vendor data</div>
            )}
          </div>
        </div>
      )}{" "}
      <div className={"card"}>
        <div className={"card-head"}>
          <div className={"card-title"}>
            {"💱 Daily rate board — today's quotes (₹/kg)"}
          </div>
          <div className="vendor-management-1">
            <button className={"btn btn-outline btn-sm"}>
              {"💬 Update rate"}
            </button>
            <button className={"btn btn-primary btn-sm"}>
              {"💬 Log purchase"}
            </button>
          </div>
        </div>
        <div className={"card-body vendor-management-2"}>
          <table>
            <thead>
              <tr>
                <th>{"Vendor"}</th>
                <th>{"Centre"}</th>
                <th>{"Vannamei"}</th>
                <th>{"Tiger Prawn"}</th>
                <th>{"Squid"}</th>
                <th>{"Cuttlefish"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="vendor-management-3">{"Rajan Fisheries"}</td>
                <td>{"Thoothukudi"}</td>
                <td className="vendor-management-4">
                  <input
                    className={"form-input vendor-management-5"}
                    type={"number"}
                    step={"any"}
                    defaultValue={"182"}
                    placeholder={"—"}
                  />
                </td>
                <td className="vendor-management-4">
                  <input
                    className={"form-input vendor-management-5"}
                    type={"number"}
                    step={"any"}
                    defaultValue={"420"}
                    placeholder={"—"}
                  />
                </td>
                <td className="vendor-management-4">
                  <input
                    className={"form-input vendor-management-5"}
                    type={"number"}
                    step={"any"}
                    defaultValue={"95"}
                    placeholder={"—"}
                  />
                </td>
                <td className="vendor-management-4">
                  <input
                    className={"form-input vendor-management-5"}
                    type={"number"}
                    step={"any"}
                    defaultValue={""}
                    placeholder={"—"}
                  />
                </td>
              </tr>
              <tr>
                <td className="vendor-management-3">{"Coastal Aqua"}</td>
                <td>{"Tuticorin"}</td>
                <td className="vendor-management-6">
                  <input
                    className={"form-input vendor-management-5"}
                    type={"number"}
                    step={"any"}
                    defaultValue={"181"}
                    placeholder={"—"}
                  />
                </td>
                <td className="vendor-management-4">
                  <input
                    className={"form-input vendor-management-5"}
                    type={"number"}
                    step={"any"}
                    defaultValue={"425"}
                    placeholder={"—"}
                  />
                </td>
                <td className="vendor-management-6">
                  <input
                    className={"form-input vendor-management-5"}
                    type={"number"}
                    step={"any"}
                    defaultValue={"94"}
                    placeholder={"—"}
                  />
                </td>
                <td className="vendor-management-6">
                  <input
                    className={"form-input vendor-management-5"}
                    type={"number"}
                    step={"any"}
                    defaultValue={"138"}
                    placeholder={"—"}
                  />
                </td>
              </tr>
              <tr>
                <td className="vendor-management-3">{"Bay Catchers"}</td>
                <td>{"Thoothukudi"}</td>
                <td className="vendor-management-7">
                  <input
                    className={"form-input vendor-management-5"}
                    type={"number"}
                    step={"any"}
                    defaultValue={"186"}
                    placeholder={"—"}
                  />
                </td>
                <td className="vendor-management-7">
                  <input
                    className={"form-input vendor-management-5"}
                    type={"number"}
                    step={"any"}
                    defaultValue={"430"}
                    placeholder={"—"}
                  />
                </td>
                <td className="vendor-management-4">
                  <input
                    className={"form-input vendor-management-5"}
                    type={"number"}
                    step={"any"}
                    defaultValue={""}
                    placeholder={"—"}
                  />
                </td>
                <td className="vendor-management-4">
                  <input
                    className={"form-input vendor-management-5"}
                    type={"number"}
                    step={"any"}
                    defaultValue={""}
                    placeholder={"—"}
                  />
                </td>
              </tr>
              <tr>
                <td className="vendor-management-3">{"Blue Tide Traders"}</td>
                <td>{"Kochi"}</td>
                <td className="vendor-management-4">
                  <input
                    className={"form-input vendor-management-5"}
                    type={"number"}
                    step={"any"}
                    defaultValue={"183"}
                    placeholder={"—"}
                  />
                </td>
                <td className="vendor-management-6">
                  <input
                    className={"form-input vendor-management-5"}
                    type={"number"}
                    step={"any"}
                    defaultValue={"418"}
                    placeholder={"—"}
                  />
                </td>
                <td className="vendor-management-4">
                  <input
                    className={"form-input vendor-management-5"}
                    type={"number"}
                    step={"any"}
                    defaultValue={"96"}
                    placeholder={"—"}
                  />
                </td>
                <td className="vendor-management-4">
                  <input
                    className={"form-input vendor-management-5"}
                    type={"number"}
                    step={"any"}
                    defaultValue={"140"}
                    placeholder={"—"}
                  />
                </td>
              </tr>
              <tr>
                <td className="vendor-management-3">{"Harbour Fresh"}</td>
                <td>{"Chennai"}</td>
                <td className="vendor-management-4">
                  <input
                    className={"form-input vendor-management-5"}
                    type={"number"}
                    step={"any"}
                    defaultValue={"184"}
                    placeholder={"—"}
                  />
                </td>
                <td className="vendor-management-4">
                  <input
                    className={"form-input vendor-management-5"}
                    type={"number"}
                    step={"any"}
                    defaultValue={""}
                    placeholder={"—"}
                  />
                </td>
                <td className="vendor-management-4">
                  <input
                    className={"form-input vendor-management-5"}
                    type={"number"}
                    step={"any"}
                    defaultValue={"97"}
                    placeholder={"—"}
                  />
                </td>
                <td className="vendor-management-4">
                  <input
                    className={"form-input vendor-management-5"}
                    type={"number"}
                    step={"any"}
                    defaultValue={"141"}
                    placeholder={"—"}
                  />
                </td>
              </tr>
              <tr className="vendor-management-8">
                <td className="vendor-management-9" colSpan={"2"}>
                  {"Benchmark in use"}
                </td>
                <td className={"mono vendor-management-9"}>{"₹182.00"}</td>
                <td className={"mono vendor-management-9"}>{"₹420.00"}</td>
                <td className={"mono vendor-management-9"}>{"₹98.00"}</td>
                <td className={"mono vendor-management-9"}>{"₹142.00"}</td>
              </tr>
            </tbody>
          </table>
          <div className="vendor-management-10">
            {
              "🟩 lowest quote · 🟧 more than 2% above benchmark · edit a cell and press Enter"
            }
          </div>
        </div>
      </div>{" "}
      <div className={"two-col"}>
        <div className={"card"}>
          <div className={"card-head"}>
            <div className={"card-title"}>{"📅 Monthly standard rates"}</div>
            <span className={"chip chip-teal"}>
              {"Fixed = contract · Market = variable"}
            </span>
          </div>
          <div className={"card-body vendor-management-11"}>
            <table>
              <thead>
                <tr>
                  <th>{"Product"}</th>
                  <th>{"Rate type"}</th>
                  <th>{"Standard ₹/kg"}</th>
                  <th>{"Market today"}</th>
                  <th>{"Benchmark"}</th>
                  <th>{"Lowest / Avg quote"}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="vendor-management-3">{"Vannamei"}</td>
                  <td>
                    <select
                      className={"form-input vendor-management-12"}
                      defaultValue={"Fixed"}
                    >
                      <option>{"Fixed"}</option>
                      <option>{"Market"}</option>
                    </select>
                  </td>
                  <td>
                    <input
                      className={"form-input vendor-management-13"}
                      type={"number"}
                      defaultValue={"182"}
                    />
                  </td>
                  <td>
                    <input
                      className={"form-input vendor-management-13"}
                      type={"number"}
                      defaultValue={"184"}
                    />
                  </td>
                  <td className={"mono vendor-management-9"}>{"₹182.00"}</td>
                  <td className={"mono"}>{"181.00 / 183.20"}</td>
                </tr>
                <tr>
                  <td className="vendor-management-3">{"Tiger Prawn"}</td>
                  <td>
                    <select
                      className={"form-input vendor-management-12"}
                      defaultValue={"Fixed"}
                    >
                      <option>{"Fixed"}</option>
                      <option>{"Market"}</option>
                    </select>
                  </td>
                  <td>
                    <input
                      className={"form-input vendor-management-13"}
                      type={"number"}
                      defaultValue={"420"}
                    />
                  </td>
                  <td>
                    <input
                      className={"form-input vendor-management-13"}
                      type={"number"}
                      defaultValue={"425"}
                    />
                  </td>
                  <td className={"mono vendor-management-9"}>{"₹420.00"}</td>
                  <td className={"mono"}>{"418.00 / 423.25"}</td>
                </tr>
                <tr>
                  <td className="vendor-management-3">{"Squid"}</td>
                  <td>
                    <select
                      className={"form-input vendor-management-12"}
                      defaultValue={"Market"}
                    >
                      <option>{"Fixed"}</option>
                      <option>{"Market"}</option>
                    </select>
                  </td>
                  <td>
                    <input
                      className={"form-input vendor-management-13"}
                      type={"number"}
                      defaultValue={"95"}
                    />
                  </td>
                  <td>
                    <input
                      className={"form-input vendor-management-13"}
                      type={"number"}
                      defaultValue={"98"}
                    />
                  </td>
                  <td className={"mono vendor-management-9"}>{"₹98.00"}</td>
                  <td className={"mono"}>{"94.00 / 95.50"}</td>
                </tr>
                <tr>
                  <td className="vendor-management-3">{"Cuttlefish"}</td>
                  <td>
                    <select
                      className={"form-input vendor-management-12"}
                      defaultValue={"Market"}
                    >
                      <option>{"Fixed"}</option>
                      <option>{"Market"}</option>
                    </select>
                  </td>
                  <td>
                    <input
                      className={"form-input vendor-management-13"}
                      type={"number"}
                      defaultValue={"140"}
                    />
                  </td>
                  <td>
                    <input
                      className={"form-input vendor-management-13"}
                      type={"number"}
                      defaultValue={"142"}
                    />
                  </td>
                  <td className={"mono vendor-management-9"}>{"₹142.00"}</td>
                  <td className={"mono"}>{"138.00 / 139.67"}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>{" "}
        <div className={"card"}>
          <div className={"card-head"}>
            <div className={"card-title"}>{"🏆 Vendor ranking"}</div>
            <span className={"chip chip-gray"}>
              {"Price 40 · Quality 30 · Delivery 20 · Volume 10"}
            </span>
          </div>
          <div className={"card-body vendor-management-11"}>
            <table>
              <thead>
                <tr>
                  <th>{"Rank"}</th>
                  <th>{"Vendor"}</th>
                  <th>{"Price vs bench"}</th>
                  <th>{"QC pass"}</th>
                  <th>{"On-time"}</th>
                  <th>{"Score"}</th>
                  <th>{"Grade"}</th>
                </tr>
              </thead>
              <tbody>
                {rankingLoading ? (
                  <tr>
                    <td colSpan="7">Loading vendor rankings...</td>
                  </tr>
                ) : rankingError ? (
                  <tr>
                    <td colSpan="7">{rankingError}</td>
                  </tr>
                ) : ranking?.rankings?.length > 0 ? (
                  ranking.rankings.map((vendor, index) => (
                    <tr key={vendor.vendorId}>
                      <td>
                        {vendor.rank === 1
                          ? "1"
                          : vendor.rank === 2
                            ? "2"
                            : vendor.rank === 3
                              ? "3"
                              : vendor.rank}
                      </td>
                      <td className="vendor-management-3">
                        <div>{vendor.name}</div>
                        <small>{vendor.centre}</small>
                      </td>

                      <td
                        className={`mono ${
                          vendor.priceVsBenchmarkPct > 0
                            ? "vendor-management-20"
                            : "vendor-management-14"
                        }`}
                      >
                        {vendor.priceVsBenchmarkPct > 0 ? "+" : ""}
                        {vendor.priceVsBenchmarkPct}%
                      </td>

                      {/* QC Pass */}
                      <td className="mono">{vendor.qcPassRate ?? "-"}%</td>

                      {/* On-time */}
                      <td className="mono">{vendor.onTimeRate ?? "-"}%</td>
                      <td className="vendor-management-15">
                        <div className={"mono"}>{vendor.score ?? "-"}</div>
                        <div className={"progress-wrap"}>
                          <div
                            className={`progress-fill ${
                              Number(vendor.score) >= 85
                                ? "score-high"
                                : Number(vendor.score) >= 70
                                  ? "score-medium"
                                  : "score-low"
                            }`}
                            style={{
                              width: `${Math.min(
                                Math.max(Number(vendor.score) || 0, 0),
                                100,
                              )}%`,
                            }}
                          />
                        </div>
                      </td>
                      <td>
                        <span
                          className={`chip ${
                            vendor.grade === "A"
                              ? "chip-green"
                              : vendor.grade === "B"
                                ? "chip-amber"
                                : "chip-red"
                          }`}
                        >
                          {vendor.grade ?? "-"}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7">No vendor rankings available.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>{" "}
      <div className={"card"}>
        <div className={"card-head"}>
          <div className={"card-title"}>
            {"🧮 Purchase cost — today by vendor"}
          </div>
          <span className={"chip chip-blue"}> {purchaseLots.length}</span>
        </div>
        <div className={"card-body vendor-management-2"}>
          <table>
            <thead>
              <tr>
                <th>{"Lot"}</th>
                <th>{"Vendor"}</th>
                <th>{"Product"}</th>
                <th>{"Kg"}</th>
                <th>{"Rate ₹/kg"}</th>
                <th>{"Benchmark"}</th>
                <th>{"Var %"}</th>
                <th>{"Amount"}</th>
                <th>{"Saving / (excess)"}</th>
              </tr>
            </thead>
            <tbody>
              {purchaseLoading ? (
                <tr>
                  <td colSpan="9">Loading purchase lots...</td>
                </tr>
              ) : purchaseError ? (
                <tr>
                  <td colSpan="9">{purchaseError}</td>
                </tr>
              ) : purchaseLots.length > 0 ? (
                <>
                  {purchaseLots.map((lot) => (
                    <tr key={lot._id}>
                      <td className="mono">{lot.lotCode}</td>

                      <td className="vendor-management-3">
                        {lot.vendorId?.name || "-"}
                      </td>

                      <td>{lot.product || "-"}</td>

                      <td className="mono">₹{lot.quantityKg}</td>

                      <td className="mono">
                        {Number(lot.ratePerKg || 0).toFixed(2)}
                      </td>

                      <td className="mono">
                        {Number(lot.benchmarkPerKg || 0).toFixed(2)}
                      </td>

                      <td
                        className={`mono ${
                          Number(lot.variancePct) > 0
                            ? "vendor-management-20"
                            : "vendor-management-14"
                        }`}
                      >
                        {Number(lot.variancePct || 0).toFixed(1)}%
                      </td>

                      <td className="mono">₹{lot.amount}</td>

                      <td
                        className={`mono ${
                          Number(lot.savingOrExcess) < 0
                            ? "vendor-management-20"
                            : "vendor-management-14"
                        }`}
                      >
                        ₹{lot.savingOrExcess}
                      </td>
                    </tr>
                  ))}

                  <tr className="vendor-management-22">
                    <td colSpan="3">Total</td>

                    <td className="mono">₹{purchaseSummary?.totalKg}</td>

                    <td className="mono">
                      {purchaseSummary?.totalKg
                        ? (
                            purchaseSummary.totalAmount /
                            purchaseSummary.totalKg
                          ).toFixed(2)
                        : "0.00"}
                    </td>

                    <td />

                    <td />

                    <td className="mono">₹{purchaseSummary?.totalAmount}</td>

                    <td className="mono vendor-management-14">
                      ₹{purchaseSummary?.netSaving}
                    </td>
                  </tr>
                </>
              ) : (
                <tr>
                  <td colSpan="9">No purchase lots available.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>{" "}
      <div className={"two-col"}>
        <div className={"card"}>
          <div className={"card-head"}>
            <div className={"card-title"}>{"💳 Vendor payouts & payables"}</div>
            <button className={"btn btn-primary btn-sm"}>
              {"💬 Record payout"}
            </button>
          </div>
          <div className={"card-body vendor-management-2"}>
            <table>
              <thead>
                <tr>
                  <th>{"Vendor"}</th>
                  <th>{"Terms"}</th>
                  <th>{"Opening"}</th>
                  <th>{"Today's purchase"}</th>
                  <th>{"Paid"}</th>
                  <th>{"Advance held"}</th>
                  <th>{"Net payable"}</th>
                  <th />
                </tr>
              </thead>

              <tbody>
                {payoutLoading ? (
                  <tr>
                    <td colSpan="8">Loading vendor payables...</td>
                  </tr>
                ) : payoutError ? (
                  <tr>
                    <td colSpan="8">{payoutError}</td>
                  </tr>
                ) : payables.length > 0 ? (
                  payables.map((vendor) => (
                    <tr key={vendor.vendorId}>
                      <td className="vendor-management-3">{vendor.name}</td>

                      <td className="mono">{vendor.paymentTermsDays}d</td>

                      <td className="mono">₹{vendor.openingBalance}</td>

                      <td className="mono">₹{vendor.todayPurchase}</td>

                      <td className="mono">₹{vendor.paidToday}</td>

                      <td className="mono">₹{vendor.advanceHeld}</td>

                      <td className="mono vendor-management-23">
                        ₹{vendor.netPayable}
                      </td>

                      <td>
                        <button className="btn btn-outline btn-sm">Pay</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8">No vendor payables available.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>{" "}
        <div className={"card"}>
          <div className={"card-head"}>
            <div className={"card-title"}>{"🧾 Payment register"}</div>
          </div>
          <div className={"card-body vendor-management-11"}>
            <table>
              <thead>
                <tr>
                  <th>{"Voucher"}</th>
                  <th>{"Date"}</th>
                  <th>{"Vendor"}</th>
                  <th>{"Mode"}</th>
                  <th>{"Amount"}</th>
                </tr>
              </thead>

              <tbody>
                {payoutLoading ? (
                  <tr>
                    <td colSpan="5">Loading payment register...</td>
                  </tr>
                ) : payoutError ? (
                  <tr>
                    <td colSpan="5">{payoutError}</td>
                  </tr>
                ) : paymentRegister.length > 0 ? (
                  paymentRegister.map((payment) => (
                    <tr key={payment._id}>
                      <td className="mono">{payment.voucherCode}</td>

                      <td className="mono">
                        {new Date(payment.payoutDate).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          },
                        )}
                      </td>

                      <td>{payment.vendorId?.name || "-"}</td>

                      <td>{payment.mode}</td>

                      <td className="mono">₹{payment.amount}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5">No payment records available.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
