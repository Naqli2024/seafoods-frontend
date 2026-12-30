import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { getZoneMap } from "../redux/ZoneSlice";
import "../assets/styles/PlantZoneMapPage.css";

export default function PlantZoneMapPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    premisesOptions,
    hierarchy,
    zones,
    transferSlips,
    loading,
    error,
  } = useSelector((state) => state.zone);

  useEffect(() => {
    dispatch(getZoneMap());
  }, [dispatch]);

  // Preserve your existing application routes
  const zoneRoutes = {
    Purchase: "/zpurchase",
    Receiving: "/zreceiving",
    Peeling: "/zpeeling",
    "Pre-processing": "/zprep",
    Grading: "/zprocessing",
    Freezing: "/zfreezing",
    Packing: "/zpacking",
    Warehouse: "/zwarehouse",
  };

  const zoneIcons = {
    Purchase: "🛒",
    Receiving: "⚖️",
    Peeling: "🧼",
    "Pre-processing": "🧪",
    Grading: "📏",
    Freezing: "❄️",
    Packing: "📦",
    Warehouse: "🏬",
  };

  const openZone = (key) => {
    const path = zoneRoutes[key];
    if (path) navigate(path);
  };

  return (
    <div id="panel-zmap" className="panel active">

      {loading && <p>Loading plant zone map...</p>}

      {error && (
        <p className="error-message">{error}</p>
      )}

      {!loading && !error && (
        <>
          {/* PLANT ZONE HIERARCHY */}
          <div className="card">
            <div className="card-head">
              <div className="card-title">
                {"🗺️ Plant zone hierarchy"}
              </div>

              <span className="chip chip-gray">
                {"click a zone to open its slip desk"}
              </span>
            </div>

            <div className="card-body">
              <div className="fl-rib">
                {hierarchy.map((item) => (
                  <div
                    className="fl-st"
                    key={item.key}
                    onClick={() => openZone(item.key)}
                    role="button"
                  >
                    <b>{item.count ?? 0}</b>

                    <span>
                      {zoneIcons[item.key] || "📍"}{" "}
                      {item.key}
                    </span>

                    <div className="plant-zone-map-1">
                      {item.premises}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ZONES, PREMISES AND ENTRY SLIPS */}
          <div className="card">
            <div className="card-head">
              <div className="card-title">
                {"🏢 Zones, premises & entry slips"}
              </div>
            </div>

            <div className="card-body plant-zone-map-2">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Zone</th>
                    <th>Premises</th>
                    <th>Pending</th>
                    <th>Slip(s) entered here</th>
                    <th>Hand-off</th>
                  </tr>
                </thead>

                <tbody>
                  {zones.length > 0 ? (
                    zones.map((zone) => (
                      <tr key={zone.key}>
                        <td>{zone.order}</td>

                        <td
                          className="plant-zone-map-3"
                          onClick={() => openZone(zone.key)}
                        >
                          {zoneIcons[zone.key] || "📍"}{" "}
                          {zone.label}
                        </td>

                        <td>
                          <select
                            className="form-input plant-zone-map-4"
                            defaultValue={zone.premises}
                          >
                            {premisesOptions.map((premises) => (
                              <option
                                key={premises}
                                value={premises}
                              >
                                {premises}
                              </option>
                            ))}
                          </select>
                        </td>

                        <td className="mono">
                          {(zone.pendingCount ?? 0).toLocaleString(
                            "en-IN"
                          )}
                          {" · "}
                          {(zone.pendingKg ?? 0).toLocaleString(
                            "en-IN"
                          )}
                          {" kg"}
                        </td>

                        <td>{zone.slips || "-"}</td>

                        <td>
                          {zone.handOff === "Inter-premises transfer" ? (
                            <span className="chip chip-amber">
                              {zone.handOff}
                            </span>
                          ) : zone.handOff === "Same premises" ? (
                            <span className="chip chip-green">
                              {zone.handOff}
                            </span>
                          ) : (
                            zone.handOff || "-"
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="text-center">
                        No zone records found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* INTER-PREMISES TRANSFER SLIPS */}
          <div className="card">
            <div className="card-head">
              <div className="card-title">
                {"🚚 Inter-premises transfer slips"}
              </div>
            </div>

            <div className="card-body plant-zone-map-5">
              <table>
                <thead>
                  <tr>
                    <th>Slip</th>
                    <th>Lot</th>
                    <th>From</th>
                    <th>To</th>
                    <th>Kg</th>
                  </tr>
                </thead>

                <tbody>
                  {transferSlips.length > 0 ? (
                    transferSlips.map((slip) => (
                      <tr key={slip._id}>
                        <td>{slip.slipCode || "-"}</td>

                        <td>{slip.lotCode || "-"}</td>

                        <td>
                          <div>{slip.fromZone}</div>
                          <small>{slip.fromPremises}</small>
                        </td>

                        <td>
                          <div>{slip.toZone}</div>
                          <small>{slip.toPremises}</small>
                        </td>

                        <td className="mono">
                          {(slip.kg ?? 0).toLocaleString("en-IN")}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        className="plant-zone-map-6"
                        colSpan={5}
                      >
                        No inter-premises transfers yet — they are
                        raised automatically when a lot leaves a zone
                        for one on different premises.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
