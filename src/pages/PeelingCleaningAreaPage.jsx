import "../assets/styles/PeelingCleaningAreaPage.css";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getPeelingSummary } from "../redux/batches/BatchSlice";

export default function PeelingCleaningAreaPage() {
  const dispatch = useDispatch();

  const {
    peelingPendingArea,
    peelingSlips,
    peelingRecent,
    peelingLoading,
    peelingError,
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
    dispatch(getPeelingSummary());
  }, [dispatch]);

  const filteredSlips = (peelingSlips || []).filter(
    (slip) => slip.premises === selectedPremises,
  );

  const filteredRecent = (peelingRecent || []).filter(
    (slip) => slip.premises === selectedPremises,
  );

  const filteredPendingArea = (peelingPendingArea || []).filter(
    (item) => item.premises === selectedPremises,
  );

  const avgWastagePct =
    filteredSlips.length > 0
      ? filteredSlips.reduce(
          (total, slip) => total + Number(slip.peeling?.wastagePct || 0),
          0,
        ) / filteredSlips.length
      : 0;

  const pendingKg = filteredPendingArea.reduce(
    (total, item) => total + Number(item.kg || item.quantityKg || 0),
    0,
  );

  return (
    <div id={"panel-zpeeling"} className={"panel active"}>
      <div className={"card"}>
        <div className={"card-head"}>
          <div className={"card-title"}>
            {"🧼 Peeling / Cleaning Area"}
            <span className="peeling-cleaning-area-1">{"· Cleaning unit"}</span>
          </div>
          <div className="peeling-cleaning-area-2">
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
        <div className={"card-body peeling-cleaning-area-3"}>
          {"Next zone: "}
          <b className="peeling-cleaning-area-4">
            {"Pre-processing Area"}
          </b>{" "}
          <span className={"chip chip-green"}>{"same premises"}</span>
        </div>
      </div>{" "}
      <div className={"kpi-grid"}>
        <div className={"kpi-card gold"}>
          <div className={"kpi-label"}>{"Pending here"}</div>
          <div className={"kpi-value"}>{filteredPendingArea.length}</div>
          <div className={"kpi-sub"}>
            {pendingKg.toLocaleString("en-IN")} kg waiting
          </div>
        </div>
        <div className={"kpi-card teal"}>
          <div className={"kpi-label"}>{"Slips entered"}</div>
          <div className={"kpi-value"}>{filteredSlips.length}</div>
          <div className={"kpi-sub"}>in this zone</div>
        </div>
        <div className={"kpi-card "}>
          <div className={"kpi-label"}>{"Cleaning wastage"}</div>
          <div className={"kpi-value"}>{avgWastagePct.toFixed(2)}%</div>
          <div className={"kpi-sub"}>zone metric</div>
        </div>
      </div>{" "}
      <div className={"card"}>
        <div className={"card-head"}>
          <div className={"card-title"}>{"⏳ Pending area"}</div>
        </div>
        <div className={"card-body peeling-cleaning-area-5"}>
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
                          "Awaiting cleaning"}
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
          <div className={"card-title"}>
            {"📝 Peeling / cleaning slip (internal spec sheet)"}
          </div>
          <div className="peeling-cleaning-area-6">
            <button className={"btn btn-outline btn-sm"}>{"💬 In chat"}</button>
            <button className={"btn btn-primary btn-sm"}>{"Save slip"}</button>
          </div>
        </div>
        <div className={"card-body"}>
          <div className="peeling-cleaning-area-7">
            <div className={"form-group"}>
              <span className={"form-label"}>{"Batch"}</span>
              <select
                className={"form-input"}
                id={"f-2-0-batch"}
                defaultValue={"BT-0294"}
              >
                <option>{"BT-0294"}</option>
              </select>
            </div>
            <div className={"form-group"}>
              <span className={"form-label"}>{"Spec sheet"}</span>
              <select
                className={"form-input"}
                id={"f-2-0-spec"}
                defaultValue={"CL-01 Head-on wash"}
              >
                <option>{"CL-01 Head-on wash"}</option>
                <option>{"CL-02 Head-off (HLSO)"}</option>
                <option>{"CL-03 Peel & devein (PD)"}</option>
                <option>{"CL-04 Peeled undeveined (PUD)"}</option>
                <option>{"CL-05 Squid / cuttle clean"}</option>
              </select>
            </div>
            <div className={"form-group"}>
              <span className={"form-label"}>{"Weight after cleaning kg"}</span>
              <input
                className={"form-input"}
                id={"f-2-0-kg"}
                type={"number"}
                step={"any"}
              />
            </div>
            <div className={"form-group"}>
              <span className={"form-label"}>{"Hall"}</span>
              <select
                className={"form-input"}
                id={"f-2-0-area"}
                defaultValue={"Cleaning Hall A"}
              >
                <option>{"Cleaning Hall A"}</option>
                <option>{"Cleaning Hall B"}</option>
              </select>
            </div>
          </div>
          <div className="peeling-cleaning-area-8" />
        </div>
      </div>{" "}
      <div className={"card"}>
        <div className={"card-head"}>
          <div className={"card-title"}>
            {"🧾 Recent slips — Peeling / Cleaning Area"}
          </div>
        </div>
        <div className={"card-body peeling-cleaning-area-5"}>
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
                    <td className="mono">{slip.peeling?.slipCode || "-"}</td>

                    <td className="mono">
                      {slip.batchCode || slip.lotCode || "-"}
                    </td>

                    <td>
                      Cleaned{" "}
                      {Number(slip.peeling?.outputKg || 0).toLocaleString(
                        "en-IN",
                      )}{" "}
                      kg · wastage{" "}
                      {Number(slip.peeling?.wastageKg || 0).toLocaleString(
                        "en-IN",
                      )}{" "}
                      kg
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="text-center">
                    No recent peeling slips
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
