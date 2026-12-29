import "../assets/styles/ReceivingAreaPage.css";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getReceivingSummary } from "../redux/batches/BatchSlice";

export default function ReceivingAreaPage() {
  const premisesOptions = [
    {
      label: "Head office (Accounts)",
      value: "Head office (Accounts)",
    },
    {
      label: "Premises 1 — Main plant",
      value: "Premises 1 - Main plant",
    },
    {
      label: "Premises 2 — Cold store",
      value: "Premises 2 — Cold store",
    },
    {
      label: "Premises 3 — Annex",
      value: "Premises 3 — Annex",
    },
  ];

  const [selectedPremises, setSelectedPremises] = useState(
    "Premises 1 - Main plant",
  );
  const dispatch = useDispatch();

  const {
    summary: receivingSummary,
    pendingArea,
    slips,
    recent,
    loading,
    error,
  } = useSelector((state) => state.batch);

  useEffect(() => {
    dispatch(getReceivingSummary());
  }, [dispatch]);
  const filteredSlips = (slips || []).filter(
    (slip) => slip.premises === selectedPremises,
  );

  const filteredRecent = (recent || []).filter(
    (slip) => slip.premises === selectedPremises,
  );

  const filteredPendingArea = (pendingArea || []).filter(
    (item) => item.premises === selectedPremises,
  );

  // Calculate premises-specific average variance
  const avgVariancePct =
    filteredSlips.length > 0
      ? filteredSlips.reduce(
          (total, slip) => total + Number(slip.receiving?.variancePct || 0),
          0,
        ) / filteredSlips.length
      : 0;
  return (
    <div id={"panel-zreceiving"} className={"panel active"}>
      <div className={"card"}>
        <div className={"card-head"}>
          <div className={"card-title"}>
            {"⚖️ Receiving Area"}
            <span className="receiving-area-1">{"· Receiving"}</span>
          </div>
          {/* <div className="receiving-area-2">
            {"Premises "}
            <select
              className={"form-input"}
              defaultValue={"Premises 1 — Main plant"}
            >
              <option>{"Head office (Accounts)"}</option>
              <option>{"Premises 1 — Main plant"}</option>
              <option>{"Premises 2 — Cold store"}</option>
              <option>{"Premises 3 — Annex"}</option>
            </select>
          </div> */}
          <div className="receiving-area-2">
            {"Premises "}

            <select
              className="form-input"
              value={selectedPremises}
              onChange={(e) => setSelectedPremises(e.target.value)}
            >
              {premisesOptions.map((premises) => (
                <option key={premises.value} value={premises.value}>
                  {premises.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className={"card-body receiving-area-3"}>
          {"Next zone: "}
          <b className="receiving-area-4">{"Peeling / Cleaning Area"}</b>{" "}
          <span className={"chip chip-green"}>{"same premises"}</span>
        </div>
      </div>{" "}
      <div className={"kpi-grid"}>
        {/* Pending Here */}
        <div className={"kpi-card gold"}>
          <div className={"kpi-label"}>{"Pending here"}</div>

          <div className="kpi-value">
            {loading ? "..." : filteredPendingArea.length}
          </div>

          <div className="kpi-sub">
            {loading ? "Loading..." : "0 kg waiting"}
          </div>
        </div>

        {/* Slips Entered */}
        <div className={"kpi-card teal"}>
          <div className={"kpi-label"}>{"Slips entered"}</div>

          <div className="kpi-value">
            {loading ? "..." : filteredSlips.length}
          </div>

          <div className={"kpi-sub"}>{"in this zone"}</div>
        </div>

        {/* Average Weight Variance */}
        <div className={"kpi-card"}>
          <div className={"kpi-label"}>{"Avg weight variance"}</div>

          <div className="kpi-value">
            {loading ? "..." : `${avgVariancePct.toFixed(2)}%`}
          </div>

          <div className={"kpi-sub"}>{"zone metric"}</div>
        </div>
      </div>
      {error && <div className="error-message">{error}</div>}{" "}
      <div className={"card"}>
        <div className={"card-head"}>
          <div className={"card-title"}>{"⏳ Pending area"}</div>
        </div>
        <div className={"card-body receiving-area-5"}>
          <table>
            <thead>
              <tr>
                <th>{"Ref"}</th>
                <th>{"Product"}</th>
                <th>{"From · order"}</th>
                <th>{"Kg"}</th>
                <th>{"Pending reason"}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filteredPendingArea.length > 0 ? (
                filteredPendingArea.map((item, index) => (
                  <tr key={item._id || index}>
                    <td className="mono">
                      {item.ref || item.reference || "-"}
                    </td>
                    <td>{item.product || item.species || "-"}</td>
                    <td>
                      {item.from || item.vendorName || "-"}
                      {item.order ? ` → ${item.order}` : ""}
                    </td>
                    <td className="mono">
                      {Number(item.kg || item.quantityKg || 0).toLocaleString(
                        "en-IN",
                      )}
                    </td>
                    <td>
                      <span
                        className={`chip ${
                          item.status === "Rejected" ? "chip-red" : "chip-amber"
                        }`}
                      >
                        {item.pendingReason || item.reason || "-"}
                      </span>
                    </td>
                    <td>
                      {item.status !== "Rejected" && (
                        <button className="btn btn-primary btn-sm">
                          Weigh now
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center">
                    No pending area records
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>{" "}
      <div className={"card"}>
        <div className={"card-head"}>
          <div className={"card-title"}>{"📝 Weighing & receiving slip"}</div>
          <div className="receiving-area-6">
            <button className={"btn btn-outline btn-sm"}>{"💬 In chat"}</button>
            <button className={"btn btn-primary btn-sm"}>{"Save slip"}</button>
          </div>
        </div>
        <div className={"card-body"}>
          <div className="receiving-area-7">
            <div className={"form-group"}>
              <span className={"form-label"}>{"Purchase order"}</span>
              <select
                className={"form-input"}
                id={"f-1-0-po"}
                defaultValue={"—"}
              >
                <option>{"—"}</option>
                <option>{"PO-0006"}</option>
                <option>{"PO-0007"}</option>
              </select>
            </div>
            <div className={"form-group"}>
              <span className={"form-label"}>{"Species"}</span>
              <select
                className={"form-input"}
                id={"f-1-0-prod"}
                defaultValue={"Vannamei"}
              >
                <option>{"Vannamei"}</option>
                <option>{"Tiger Prawn"}</option>
                <option>{"Squid"}</option>
                <option>{"Cuttlefish"}</option>
              </select>
            </div>
            <div className={"form-group"}>
              <span className={"form-label"}>{"Vendor"}</span>
              <select
                className={"form-input"}
                id={"f-1-0-vendor"}
                defaultValue={"Rajan Fisheries"}
              >
                <option>{"Rajan Fisheries"}</option>
                <option>{"Coastal Aqua"}</option>
                <option>{"Bay Catchers"}</option>
                <option>{"Blue Tide Traders"}</option>
                <option>{"Harbour Fresh"}</option>
              </select>
            </div>
            <div className={"form-group"}>
              <span className={"form-label"}>{"Vendor slip no."}</span>
              <input
                className={"form-input"}
                id={"f-1-0-vslip"}
                type={"text"}
                step={"any"}
              />
            </div>
            <div className={"form-group"}>
              <span className={"form-label"}>{"Vendor slip kg"}</span>
              <input
                className={"form-input"}
                id={"f-1-0-vkg"}
                type={"number"}
                step={"any"}
              />
            </div>
            <div className={"form-group"}>
              <span className={"form-label"}>{"Plant scale kg"}</span>
              <input
                className={"form-input"}
                id={"f-1-0-kg"}
                type={"number"}
                step={"any"}
              />
            </div>
            <div className={"form-group"}>
              <span className={"form-label"}>{"Landing bay"}</span>
              <select
                className={"form-input"}
                id={"f-1-0-bay"}
                defaultValue={"Landing Bay 1"}
              >
                <option>{"Landing Bay 1"}</option>
                <option>{"Landing Bay 2"}</option>
              </select>
            </div>
            <div className={"form-group"}>
              <span className={"form-label"}>{"For order"}</span>
              <select
                className={"form-input"}
                id={"f-1-0-order"}
                defaultValue={"Stock"}
              >
                <option>{"Stock"}</option>
                <option>{"ORD-1042"}</option>
                <option>{"ORD-1041"}</option>
                <option>{"ORD-1040"}</option>
                <option>{"ORD-1039"}</option>
              </select>
            </div>
          </div>
          <div className="receiving-area-8" />
        </div>
      </div>
      <div className={"card"}>
        <div className={"card-head"}>
          <div className={"card-title"}>{"📝 Landing QC slip"}</div>
          <div className="receiving-area-6">
            <button className={"btn btn-outline btn-sm"}>{"💬 In chat"}</button>
            <button className={"btn btn-primary btn-sm"}>{"Save slip"}</button>
          </div>
        </div>
        <div className={"card-body"}>
          <div className="receiving-area-7">
            <div className={"form-group"}>
              <span className={"form-label"}>{"Batch"}</span>
              <select
                className={"form-input"}
                id={"f-1-1-batch"}
                defaultValue={"BT-0295"}
              >
                <option>{"BT-0295"}</option>
              </select>
            </div>
            <div className={"form-group"}>
              <span className={"form-label"}>{"Result"}</span>
              <select
                className={"form-input"}
                id={"f-1-1-result"}
                defaultValue={"Pass"}
              >
                <option>{"Pass"}</option>
                <option>{"Hold"}</option>
                <option>{"Fail"}</option>
              </select>
            </div>
          </div>
          <div className="receiving-area-8" />
        </div>
      </div>{" "}
      <div className={"card"}>
        <div className={"card-head"}>
          <div className={"card-title"}>
            {"⚖️ Receiving slips — plant weight vs vendor slip"}
          </div>
        </div>
        <div className={"card-body receiving-area-9"}>
          <table>
            <thead>
              <tr>
                <th>{"Slip"}</th>
                <th>{"Vendor"}</th>
                <th>{"Species"}</th>
                <th>{"Vendor slip"}</th>
                <th>{"Vendor kg"}</th>
                <th>{"Plant kg"}</th>
                <th>{"Variance"}</th>
                <th>{"Batch"}</th>
                <th>{"Status"}</th>
              </tr>
            </thead>
            <tbody>
              {slips?.length > 0 ? (
                filteredSlips.map((slip) => {
                  const receiving = slip.receiving || {};
                  const varianceKg = Number(receiving.varianceKg || 0);
                  const variancePct = Number(receiving.variancePct || 0);
                  const status = receiving.status || "-";

                  return (
                    <tr key={slip._id}>
                      <td className={"mono"}>{slip.slipCode || "-"}</td>

                      <td>{slip.vendorId?.name || "-"}</td>

                      <td>{slip.species || "-"}</td>

                      <td className={"mono"}>
                        {receiving.vendorSlipNo || "-"}
                      </td>

                      <td className={"mono"}>
                        {Number(receiving.vendorSlipKg || 0).toLocaleString(
                          "en-IN",
                        )}
                      </td>

                      <td className={"mono"}>
                        {Number(receiving.plantScaleKg || 0).toLocaleString(
                          "en-IN",
                        )}
                      </td>

                      <td
                        className={`mono ${
                          variancePct < -1
                            ? "receiving-area-11"
                            : "receiving-area-10"
                        }`}
                      >
                        {`${varianceKg.toLocaleString("en-IN")} kg (${variancePct.toFixed(2)}%)`}
                      </td>

                      <td className={"mono"}>{slip.batchCode || "-"}</td>

                      <td>
                        <span
                          className={`chip ${
                            status === "Matched"
                              ? "chip-green"
                              : status === "Variance"
                                ? "chip-amber"
                                : "chip-amber"
                          }`}
                        >
                          {status}
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="9" className="text-center">
                    {loading
                      ? "Loading receiving slips..."
                      : "No receiving slips found"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <div className={"card"}>
        <div className={"card-head"}>
          <div className={"card-title"}>
            {"🧾 Recent slips — Receiving Area"}
          </div>
        </div>
        <div className={"card-body receiving-area-5"}>
          <table>
            <thead>
              <tr>
                <th>{"Slip"}</th>
                <th>{"Batch / lot"}</th>
                <th>{"Entry"}</th>
              </tr>
            </thead>
            <tbody>
              {recent?.length > 0 ? (
                filteredRecent.map((slip) => {
                  const receiving = slip.receiving || {};

                  return (
                    <tr key={slip._id}>
                      <td className={"mono"}>{slip.slipCode || "-"}</td>

                      <td className={"mono"}>
                        {slip.batchCode || slip.lotCode || "-"}
                      </td>

                      <td>
                        {`${slip.vendorId?.name || "-"} · ${Number(
                          receiving.plantScaleKg || 0,
                        ).toLocaleString("en-IN")} kg vs vendor slip ${Number(
                          receiving.vendorSlipKg || 0,
                        ).toLocaleString("en-IN")} kg`}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="3" className="text-center">
                    {loading
                      ? "Loading recent slips..."
                      : "No recent slips found"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
