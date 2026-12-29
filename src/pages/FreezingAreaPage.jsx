import "../assets/styles/FreezingAreaPage.css";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getFreezingSummary } from "../redux/batches/BatchSlice";

export default function FreezingAreaPage() {
  const dispatch = useDispatch();

  const {
    freezingPendingArea,
    freezingSlips,
    freezingRecent,
    freezingLoading,
    freezingError,
  } = useSelector((state) => state.batch);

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
      value: "Premises 2 - Cold store",
    },
    {
      label: "Premises 3 — Annex",
      value: "Premises 3 - Annex",
    },
  ];

  const [selectedPremises, setSelectedPremises] = useState(
    "Premises 1 - Main plant",
  );

  useEffect(() => {
    dispatch(getFreezingSummary());
  }, [dispatch]);

  // Filter records by selected premises
  const filteredSlips = (freezingSlips || []).filter(
    (item) => item.premises === selectedPremises,
  );

  const filteredRecent = (freezingRecent || []).filter(
    (item) => item.premises === selectedPremises,
  );

  const filteredPendingArea = (freezingPendingArea || []).filter(
    (item) => item.premises === selectedPremises,
  );

  // KPI calculations
  const pendingCount = filteredPendingArea.length;

  const pendingKg = filteredPendingArea.reduce(
    (total, item) => total + Number(item.kg || item.quantityKg || 0),
    0,
  );

  const slipsEntered = filteredSlips.filter(
    (item) => item.freezing?.slipCode,
  ).length;

  const frozenKg = filteredSlips.reduce(
    (total, item) => total + Number(item.freezing?.frozenKg || 0),
    0,
  );

  // Graded lots available for the freezing form
  const gradedLots = filteredSlips.filter(
    (item) => Number(item.grading?.totalGradedKg || 0) > 0,
  );

  return (
    <div id={"panel-zfreezing"} className={"panel active"}>
      <div className={"card"}>
        <div className={"card-head"}>
          <div className={"card-title"}>
            {"❄️ Freezing Area"}
            <span className="freezing-area-1">{"· Freezing"}</span>
          </div>
          <div className="freezing-area-2">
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
        <div className={"card-body freezing-area-3"}>
          {"Next zone: "}
          <b className="freezing-area-4">{"Packing Area"}</b>{" "}
          <span className={"chip chip-green"}>{"same premises"}</span>
        </div>
      </div>{" "}
      {freezingError && <div className="error-message">{freezingError}</div>}
      <div className={"kpi-grid"}>
        <div className={"kpi-card gold"}>
          <div className={"kpi-label"}>{"Pending here"}</div>
          <div className="kpi-value">{pendingCount}</div>
          <div className="kpi-sub">
            {pendingKg.toLocaleString("en-IN")} kg waiting
          </div>
        </div>
        <div className={"kpi-card teal"}>
          <div className={"kpi-label"}>{"Slips entered"}</div>
          <div className="kpi-value">{slipsEntered}</div>
          <div className="kpi-sub">{"in this zone"}</div>
        </div>
        <div className={"kpi-card "}>
          <div className={"kpi-label"}>{"Frozen kg"}</div>
          <div className="kpi-value">{frozenKg.toLocaleString("en-IN")}</div>
          <div className="kpi-sub">{"zone metric"}</div>
        </div>
      </div>{" "}
      <div className={"card"}>
        <div className={"card-head"}>
          <div className={"card-title"}>{"⏳ Pending area"}</div>
        </div>
        <div className={"card-body freezing-area-5"}>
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
                      {item.ref || item.batchCode || "-"}
                    </td>
                    <td>{item.product || item.species || "-"}</td>
                    <td>
                      {item.from || item.vendorName || "-"}
                      {item.order ? ` · ${item.order}` : ""}
                    </td>
                    <td className="mono">
                      {Number(item.kg || item.quantityKg || 0).toLocaleString(
                        "en-IN",
                      )}
                    </td>
                    <td>
                      <span className="chip chip-amber">
                        {item.pendingReason ||
                          item.reason ||
                          "Awaiting freezing"}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-primary btn-sm">
                        Enter slip
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6}>{"Nothing pending in this zone"}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>{" "}
      <div className={"card"}>
        <div className={"card-head"}>
          <div className={"card-title"}>{"📝 Freezing slip"}</div>
          <div className="freezing-area-7">
            <button className={"btn btn-outline btn-sm"}>{"💬 In chat"}</button>
            <button className={"btn btn-primary btn-sm"}>{"Save slip"}</button>
          </div>
        </div>
        <div className={"card-body"}>
          <div className="freezing-area-8">
            <div className={"form-group"}>
              <span className={"form-label"}>{"Graded lot"}</span>
              <select className="form-input" id="f-5-0-batch" defaultValue="">
                <option value="" disabled>
                  {"Select graded lot"}
                </option>
                {gradedLots.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.batchCode || item.lotCode} - {item.species} (
                    {Number(item.grading?.totalGradedKg || 0).toLocaleString(
                      "en-IN",
                    )}{" "}
                    kg)
                  </option>
                ))}
              </select>
            </div>
            <div className={"form-group"}>
              <span className={"form-label"}>{"Freezing type"}</span>
              <select
                className={"form-input"}
                id={"f-5-0-ftype"}
                defaultValue={"Plate freezing"}
              >
                <option>{"Plate freezing"}</option>
                <option>{"Tunnel freezing"}</option>
                <option>{"IQF"}</option>
                <option>{"Blast freezing"}</option>
                <option>{"Brine freezing"}</option>
              </select>
            </div>
            <div className={"form-group"}>
              <span className={"form-label"}>{"Freezer"}</span>
              <select
                className={"form-input"}
                id={"f-5-0-area"}
                defaultValue={"Plate Freezer 1"}
              >
                <option>{"Plate Freezer 1"}</option>
                <option>{"Tunnel Freezer 1"}</option>
                <option>{"IQF Line 1"}</option>
                <option>{"Blast Freezer 1"}</option>
              </select>
            </div>
            <div className={"form-group"}>
              <span className={"form-label"}>{"Weight frozen kg"}</span>
              <input
                className={"form-input"}
                id={"f-5-0-kg"}
                type={"number"}
                step={"any"}
              />
            </div>
            <div className={"form-group"}>
              <span className={"form-label"}>{"Core temp °C"}</span>
              <input
                className={"form-input"}
                id={"f-5-0-core"}
                type={"number"}
                step={"any"}
              />
            </div>
          </div>
          <div className="freezing-area-9" />
        </div>
      </div>{" "}
      <div className={"card"}>
        <div className={"card-head"}>
          <div className={"card-title"}>
            {"🧾 Recent slips — Freezing Area"}
          </div>
        </div>
        <div className={"card-body freezing-area-5"}>
          <table>
            <thead>
              <tr>
                <th>{"Slip"}</th>
                <th>{"Batch / lot"}</th>
                <th>{"Entry"}</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecent.length > 0 ? (
                filteredRecent.map((item) => (
                  <tr key={item._id}>
                    <td className="mono">{item.freezing?.slipCode || "-"}</td>

                    <td className="mono">
                      {item.batchCode || item.lotCode || "-"}
                    </td>

                    <td>
                      {item.freezing?.freezingType || "-"}{" "}
                      {Number(item.freezing?.frozenKg || 0).toLocaleString(
                        "en-IN",
                      )}{" "}
                      kg · core {item.freezing?.coreTempC ?? "-"}°C
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3}>{"No recent freezing slips"}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {freezingLoading && <p>{"Loading freezing data..."}</p>}
    </div>
  );
}