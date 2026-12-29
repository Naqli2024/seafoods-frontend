import "../assets/styles/ProcessingAreaGradingPage.css";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getGradingSummary, getPrepSummary } from "../redux/batches/BatchSlice";

export default function ProcessingAreaGradingPage() {
  const dispatch = useDispatch();

  const {
    gradingPendingArea,
    orderSlips,
    gradingRecent,
    gradingLoading,
    gradingError,
    prepSlips,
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
    dispatch(getGradingSummary());
    dispatch(getPrepSummary());
  }, [dispatch]);

  // Find the premises for each grading record using its batchId.
  const filteredRecent = (gradingRecent || []).filter((item) => {
    const batch = (prepSlips || []).find((slip) => slip._id === item.batchId);

    return batch?.premises === selectedPremises;
  });

  // Order slips linked to the filtered grading records.
  const filteredOrderSlips = (orderSlips || []).filter((order) =>
    filteredRecent.some((item) => item.allocation === order.slipCode),
  );

  const filteredPendingArea = (gradingPendingArea || []).filter(
    (item) => item.premises === selectedPremises,
  );

  const pendingKg = filteredPendingArea.reduce(
    (total, item) => total + Number(item.kg || item.quantityKg || 0),
    0,
  );

  const gradedVsOrderKg = filteredRecent.reduce(
    (total, item) => total + Number(item.gradedKg || 0),
    0,
  );

  const slipsEntered = filteredRecent.length;

  return (
    <div id={"panel-zprocessing"} className={"panel active"}>
      <div className={"card"}>
        <div className={"card-head"}>
          <div className={"card-title"}>
            {"📏 Processing Area — Grading"}
            <span className="processing-area-grading-1">{"· Processing"}</span>
          </div>
          <div className="processing-area-grading-2">
            {"Premises "}
            {/* <select
              className={"form-input"}
              defaultValue={"Premises 1 — Main plant"}
            >
              <option>{"Head office (Accounts)"}</option>
              <option>{"Premises 1 — Main plant"}</option>
              <option>{"Premises 2 — Cold store"}</option>
              <option>{"Premises 3 — Annex"}</option>
            </select> */}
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
        <div className={"card-body processing-area-grading-3"}>
          {"Next zone: "}
          <b className="processing-area-grading-4">{"Freezing Area"}</b>{" "}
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
          <div className="kpi-value">{slipsEntered}</div>
          <div className="kpi-sub">in this zone</div>
        </div>
        <div className={"kpi-card "}>
          <div className={"kpi-label"}>{"Graded vs order slips"}</div>
          <div className="kpi-value">
            {gradedVsOrderKg.toLocaleString("en-IN")} kg
          </div>
          <div className="kpi-sub">zone metric</div>
        </div>
      </div>{" "}
      <div className={"card"}>
        <div className={"card-head"}>
          <div className={"card-title"}>{"⏳ Pending area"}</div>
        </div>
        <div className={"card-body processing-area-grading-5"}>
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
                          "Awaiting grading"}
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
                  <td colSpan={6} className="processing-area-grading-6">
                    Nothing pending in this zone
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
            {"📝 Grading slip (size · species · order / free-hold stock sheet)"}
          </div>
          <div className="processing-area-grading-7">
            <button className={"btn btn-outline btn-sm"}>{"💬 In chat"}</button>
            <button className={"btn btn-primary btn-sm"}>{"Save slip"}</button>
          </div>
        </div>
        <div className={"card-body"}>
          <div className="processing-area-grading-8">
            <div className={"form-group"}>
              <span className={"form-label"}>{"Batch"}</span>
              <select className="form-input" id="f-4-0-batch" defaultValue="">
                <option value="" disabled>
                  Select batch
                </option>

                {[
                  ...new Map(
                    filteredRecent.map((item) => [
                      item.batchId,
                      item.batchCode,
                    ]),
                  ),
                ].map(([batchId, batchCode]) => (
                  <option key={batchId} value={batchId}>
                    {batchCode}
                  </option>
                ))}
              </select>
            </div>
            <div className={"form-group"}>
              <span className={"form-label"}>{"Grade / count"}</span>
              <input
                className={"form-input"}
                id={"f-4-0-grade"}
                type={"text"}
                step={"any"}
              />
            </div>
            <div className={"form-group"}>
              <span className={"form-label"}>{"Graded kg"}</span>
              <input
                className={"form-input"}
                id={"f-4-0-kg"}
                type={"number"}
                step={"any"}
              />
            </div>
            <div className={"form-group"}>
              <span className={"form-label"}>{"Order slip / stock sheet"}</span>
              <select
                className="form-input"
                id="f-4-0-target"
                defaultValue="Free-hold stock"
              >
                <option value="Free-hold stock">Free-hold stock</option>

                {filteredOrderSlips.map((order) => (
                  <option key={order._id} value={order.slipCode}>
                    {order.slipCode}
                  </option>
                ))}
              </select>
            </div>
            <div className={"form-group"}>
              <span className={"form-label"}>{"More grades to come?"}</span>
              <select
                className={"form-input"}
                id={"f-4-0-more"}
                defaultValue={"Yes — more grades remain"}
              >
                <option>{"Yes — more grades remain"}</option>
                <option>{"No — finished (rest is reject)"}</option>
              </select>
            </div>
          </div>
          <div className="processing-area-grading-9" />
        </div>
      </div>{" "}
      <div className={"card"}>
        <div className={"card-head"}>
          <div className={"card-title"}>
            {"📝 Order slips — what the customer wants"}
          </div>
          <button className={"btn btn-primary btn-sm"}>
            {"💬 New order slip"}
          </button>
        </div>
        <div className={"card-body processing-area-grading-10"}>
          <table>
            <thead>
              <tr>
                <th>{"Order slip"}</th>
                <th>{"Customer"}</th>
                <th>{"Species"}</th>
                <th>{"Grade"}</th>
                <th>{"Frozen form"}</th>
                <th>{"Pack spec"}</th>
                <th>{"Required"}</th>
                <th>{"Graded"}</th>
                <th>{"Packed"}</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrderSlips.length > 0 ? (
                filteredOrderSlips.map((order) => (
                  <tr key={order._id}>
                    <td className="mono">{order.slipCode}</td>
                    <td>
                      {order.orderRef} · {order.customerName}
                    </td>
                    <td>{order.species}</td>
                    <td className="mono">{order.grade}</td>
                    <td>{order.frozenForm}</td>
                    <td>{order.packSpec}</td>
                    <td className="mono">
                      {Number(order.requiredKg || 0).toLocaleString("en-IN")}
                    </td>
                    <td className="mono">
                      {Number(order.gradedKg || 0).toLocaleString("en-IN")}
                    </td>
                    <td className="mono">
                      {Number(order.packedKg || 0).toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="processing-area-grading-6">
                    No order slips available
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
            {"🧾 Recent slips — Processing Area — Grading"}
          </div>
        </div>
        <div className={"card-body processing-area-grading-5"}>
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
                  <tr key={item.slipCode}>
                    <td className="mono">{item.slipCode}</td>

                    <td className="mono">
                      {item.batchCode || item.lotCode || "-"}
                    </td>

                    <td>
                      Graded {item.gradeCount}{" "}
                      {Number(item.gradedKg || 0).toLocaleString("en-IN")} kg
                      {" → "}
                      {item.allocation || "Free-hold stock"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="processing-area-grading-6">
                    No recent grading slips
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
