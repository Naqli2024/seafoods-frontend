import "../assets/styles/PreProcessingAreaPage.css";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getPrepSummary } from "../redux/batches/BatchSlice";

export default function PreProcessingAreaPage() {
  const dispatch = useDispatch();

  const { prepPendingArea, prepSlips, prepRecent, prepLoading, prepError } =
    useSelector((state) => state.batch);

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

  useEffect(() => {
    dispatch(getPrepSummary());
  }, [dispatch]);

  const filteredSlips = (prepSlips || []).filter(
    (slip) => slip.premises === selectedPremises,
  );

  const filteredRecent = (prepRecent || []).filter(
    (slip) => slip.premises === selectedPremises,
  );

  const filteredPendingArea = (prepPendingArea || []).filter(
    (item) => item.premises === selectedPremises,
  );

  const avgGainPct =
    filteredSlips.length > 0
      ? filteredSlips.reduce(
          (total, slip) => total + Number(slip.preProcessing?.gainPct || 0),
          0,
        ) / filteredSlips.length
      : 0;

  const pendingKg = filteredPendingArea.reduce(
    (total, item) => total + Number(item.kg || item.quantityKg || 0),
    0,
  );

  return (
    <div id={"panel-zprep"} className={"panel active"}>
      <div className={"card"}>
        <div className={"card-head"}>
          <div className={"card-title"}>
            {"🧪 Pre-processing Area"}
            <span className="pre-processing-area-1">{"· Pre-processing"}</span>
          </div>
          <div className="pre-processing-area-2">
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
        <div className={"card-body pre-processing-area-3"}>
          {"Next zone: "}
          <b className="pre-processing-area-4">
            {"Processing Area — Grading"}
          </b>{" "}
          <span className={"chip chip-green"}>{"same premises"}</span>
        </div>
      </div>{" "}
      <div className={"kpi-grid"}>
        <div className={"kpi-card gold"}>
          <div className={"kpi-label"}>{"Pending here"}</div>
          <div className="kpi-value">{filteredPendingArea.length}</div>
          <div className="kpi-sub">
            {pendingKg.toLocaleString("en-IN")} kg waiting
          </div>
        </div>
        <div className={"kpi-card teal"}>
          <div className={"kpi-label"}>{"Slips entered"}</div>
          <div className="kpi-value">{filteredSlips.length}</div>
          <div className="kpi-sub">in this zone</div>
        </div>
        <div className={"kpi-card "}>
          <div className={"kpi-label"}>{"Treatment gain"}</div>
          <div className="kpi-value">{avgGainPct.toFixed(2)}%</div>
          <div className="kpi-sub">zone metric</div>
        </div>
      </div>{" "}
      <div className={"card"}>
        <div className={"card-head"}>
          <div className={"card-title"}>{"⏳ Pending area"}</div>
        </div>
        <div className={"card-body pre-processing-area-5"}>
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
                          "Awaiting pre-processing"}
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
          <div className={"card-title"}>{"📝 Pre-processing slip"}</div>
          <div className="pre-processing-area-6">
            <button className={"btn btn-outline btn-sm"}>{"💬 In chat"}</button>
            <button className={"btn btn-primary btn-sm"}>{"Save slip"}</button>
          </div>
        </div>
        <div className={"card-body"}>
          <div className="pre-processing-area-7">
            <div className={"form-group"}>
              <span className={"form-label"}>{"Batch"}</span>
              <select className="form-input" id="f-3-0-batch" defaultValue="">
                <option value="" disabled>
                  Select batch
                </option>

                {filteredSlips.map((slip) => (
                  <option key={slip._id} value={slip.batchCode}>
                    {slip.batchCode}
                  </option>
                ))}
              </select>
            </div>
            <div className={"form-group"}>
              <span className={"form-label"}>{"Treatment"}</span>
              <select
                className={"form-input"}
                id={"f-3-0-treat"}
                defaultValue={"Soak — phosphate"}
              >
                <option>{"Soak — phosphate"}</option>
                <option>{"Brine soak"}</option>
                <option>{"Ice-water wash"}</option>
                <option>{"Chlorinated wash"}</option>
              </select>
            </div>
            <div className={"form-group"}>
              <span className={"form-label"}>
                {"Weight after treatment kg"}
              </span>
              <input
                className={"form-input"}
                id={"f-3-0-kg"}
                type={"number"}
                step={"any"}
              />
            </div>
            <div className={"form-group"}>
              <span className={"form-label"}>{"Room"}</span>
              <select
                className={"form-input"}
                id={"f-3-0-area"}
                defaultValue={"Pre-process Room 1"}
              >
                <option>{"Pre-process Room 1"}</option>
                <option>{"Pre-process Room 2"}</option>
              </select>
            </div>
          </div>
          <div className="pre-processing-area-8" />
        </div>
      </div>{" "}
      <div className={"card"}>
        <div className={"card-head"}>
          <div className={"card-title"}>
            {"🧾 Recent slips — Pre-processing Area"}
          </div>
        </div>
        <div className={"card-body pre-processing-area-5"}>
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
                filteredRecent.map((slip) => (
                  <tr key={slip._id}>
                    <td className="mono">
                      {slip.preProcessing?.slipCode || "-"}
                    </td>

                    <td className="mono">
                      {slip.batchCode || slip.lotCode || "-"}
                    </td>

                    <td>
                      Pre-processed{" "}
                      {Number(slip.preProcessing?.outputKg || 0).toLocaleString(
                        "en-IN",
                      )}{" "}
                      kg · gain{" "}
                      {Number(slip.preProcessing?.gainKg || 0).toLocaleString(
                        "en-IN",
                      )}{" "}
                      kg
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="text-center">
                    No recent pre-processing slips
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
