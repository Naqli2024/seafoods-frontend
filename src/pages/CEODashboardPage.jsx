import { useRecords } from "../components/chat/Records";
import "../assets/styles/CEODashboardPage.css";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getCEODashboard } from "../redux/ceoDashboard";

export default function CEODashboardPage() {
  const { records: chatRecords } = useRecords();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    alerts,
    kpis,
    weeklyChart,
    activeExportOrders,
    activityFeed,
    coldStorageStatus,
    loading,
    error,
  } = useSelector((state) => state.ceoDashboard);

  useEffect(() => {
    dispatch(getCEODashboard());
  }, [dispatch]);
  return (
    <div id={"panel-dashboard"} className={"panel active"}>
      {alerts.length > 0 && (
        <div className="alert-strip">
          <span>⚠️</span>

          <span>
            {alerts.map((alert, index) => (
              <span key={alert._id || index}>
                <strong>{alert.title || alert.module || "Alert"}</strong>{" "}
                {alert.message || alert.description || ""}
                {index !== alerts.length - 1 ? " · " : ""}
              </span>
            ))}
          </span>
        </div>
      )}{" "}
      <div className="kpi-grid">
        {/* Procurement */}
        <div className="kpi-card">
          <div className="kpi-label">Procurement Today</div>
          <div className="kpi-value">
            {Number(kpis?.procurementToday?.kg || 0).toLocaleString("en-IN")}
          </div>
          <div className="kpi-sub">
            kg raw material · {kpis?.procurementToday?.lotsCount || 0} lots
          </div>
          <div
            className={`kpi-trend ${
              Number(kpis?.procurementToday?.vsYesterdayPct || 0) >= 0
                ? "up"
                : "down"
            }`}
          >
            {Number(kpis?.procurementToday?.vsYesterdayPct || 0) >= 0
              ? "↑ "
              : "↓ "}
            {Math.abs(Number(kpis?.procurementToday?.vsYesterdayPct || 0))}%
            {" vs yesterday"}
          </div>
        </div>

        {/* Production */}
        <div className="kpi-card teal">
          <div className="kpi-label">Production Output</div>
          <div className="kpi-value">
            {Number(kpis?.productionOutput?.kg || 0).toLocaleString("en-IN")}
          </div>
          <div className="kpi-sub">kg finished goods today</div>
          <div className="kpi-trend">
            Yield {Number(kpis?.productionOutput?.yieldPct || 0)}%
          </div>
        </div>

        {/* Export Orders */}
        <div className="kpi-card gold">
          <div className="kpi-label">Export Orders Active</div>
          <div className="kpi-value">
            ₹
            {(
              Number(kpis?.exportOrdersActive?.valueInr || 0) / 10000000
            ).toFixed(2)}{" "}
            Cr
          </div>
          <div className="kpi-sub">
            {kpis?.exportOrdersActive?.liveOrdersCount || 0} live orders ·{" "}
            {kpis?.exportOrdersActive?.countriesCount || 0} countries
          </div>
          <div className="kpi-trend">
            {kpis?.exportOrdersActive?.shippedThisWeekCount || 0} shipped this
            week
          </div>
        </div>

        {/* Cold Storage */}
        <div className="kpi-card">
          <div className="kpi-label">Cold Storage Stock</div>
          <div className="kpi-value">
            {Number(kpis?.coldStorageStock?.stockMt || 0)} MT
          </div>
          <div className="kpi-sub">
            across {kpis?.coldStorageStock?.chambersCount || 0} chambers
          </div>
          <div className="kpi-trend">
            Utilization {Number(kpis?.coldStorageStock?.utilizationPct || 0)}%
          </div>
        </div>

        {/* Cash Position */}
        <div className="kpi-card">
          <div className="kpi-label">Cash Position</div>
          <div className="kpi-value">
            ₹
            {(Number(kpis?.cashPosition?.availableInr || 0) / 10000000).toFixed(
              2,
            )}{" "}
            Cr
          </div>
          <div className="kpi-sub">Net available</div>
          <div className="kpi-trend">
            ₹
            {(
              Number(kpis?.cashPosition?.receivedTodayInr || 0) / 100000
            ).toFixed(2)}{" "}
            L received today
          </div>
        </div>

        {/* Supplier Advances */}
        <div className="kpi-card red">
          <div className="kpi-label">Supplier Advances</div>
          <div className="kpi-value">
            ₹
            {(
              Number(kpis?.supplierAdvances?.outstandingInr || 0) / 100000
            ).toFixed(2)}{" "}
            L
          </div>
          <div className="kpi-sub">
            Outstanding · {kpis?.supplierAdvances?.suppliersCount || 0}{" "}
            suppliers
          </div>
        </div>
      </div>{" "}
      <div className={"main-side"}>
        <div>
          <div className={"card"}>
            <div className={"card-head"}>
              <div className={"card-title"}>
                {"📈 Weekly Procurement vs Production (MT)"}
              </div>{" "}
              <span className={"chip chip-teal"}>{"Last 7 Days"}</span>
            </div>{" "}
            <div className={"card-body"}>
              <div className="ceo-dashboard-1">
                <span className="ceo-dashboard-2">
                  {"■ "}
                  <span className="ceo-dashboard-3">{"Procurement"}</span>
                </span>{" "}
                <span className="ceo-dashboard-2">
                  {"■ "}
                  <span className="ceo-dashboard-4">{"Production"}</span>
                </span>
              </div>{" "}
              <div className="ceo-dashboard-5">
                {(() => {
                  const maxValue = Math.max(
                    1,
                    ...weeklyChart.flatMap((item) => [
                      Number(item.procurementMt || 0),
                      Number(item.productionMt || 0),
                    ]),
                  );

                  return weeklyChart.map((item) => (
                    <div className="ceo-dashboard-6" key={item.date}>
                      <div className="ceo-dashboard-7">
                        <div
                          className="ceo-dashboard-8"
                          title={`Procurement: ${item.procurementMt} MT`}
                          style={{
                            height: `${(Number(item.procurementMt || 0) / maxValue) * 100}%`,
                          }}
                        />

                        <div
                          className="ceo-dashboard-9"
                          title={`Production: ${item.productionMt} MT`}
                          style={{
                            height: `${(Number(item.productionMt || 0) / maxValue) * 100}%`,
                          }}
                        />
                      </div>

                      <div className="ceo-dashboard-10">{item.day}</div>
                    </div>
                  ));
                })()}
              </div>
            </div>
          </div>{" "}
          <div className={"card"}>
            <div className={"card-head"}>
              <div className={"card-title"}>{"🌍 Active Export Orders"}</div>{" "}
              <button
                className={"btn btn-outline btn-sm"}
                onClick={() => navigate("/orders")}
              >
                {"View All"}
              </button>
            </div>{" "}
            <div className={"card-body ceo-dashboard-23"}>
              <table>
                <thead>
                  <tr>
                    <th>{"Order #"}</th>
                    <th>{"Customer"}</th>
                    <th>{"Country"}</th>
                    <th>{"Product"}</th>
                    <th>{"Qty (MT)"}</th>
                    <th>{"Status"}</th>
                    <th>{"P&L"}</th>
                  </tr>
                </thead>

                <tbody>
                  {activeExportOrders.length > 0 ? (
                    activeExportOrders.map((order) => (
                      <tr key={order._id}>
                        <td className="mono">{order.orderCode}</td>

                        <td>{order.customerName}</td>

                        <td>{order.country}</td>

                        <td>{order.product}</td>

                        <td className="mono">
                          {Number(order.qtyMt || 0).toFixed(1)}
                        </td>

                        <td>
                          <span className="chip chip-blue">{order.status}</span>
                        </td>

                        <td className="mono ceo-dashboard-24">
                          +{Number(order.marginPct || 0).toFixed(1)}%
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7}>No active export orders</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>{" "}
        <div>
          <div className={"card"}>
            <div className={"card-head"}>
              <div className={"card-title"}>{"⚡ Activity Feed"}</div>
            </div>{" "}
            <div className="card-body">
              {coldStorageStatus.length > 0 ? (
                coldStorageStatus.map((chamber) => (
                  <div className="stat-row" key={chamber._id}>
                    <span className="stat-label">{chamber.name}</span>

                    <span
                      className={`temp-badge ${
                        chamber.status === "OK" ? "temp-ok" : "temp-warn"
                      } ceo-dashboard-26`}
                    >
                      {Number(chamber.currentTempC).toFixed(1)}°C{" "}
                      {chamber.status === "OK" ? "✓" : "⚠"}
                    </span>
                  </div>
                ))
              ) : (
                <p>No chamber information available</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
