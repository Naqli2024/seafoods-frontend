import "../assets/styles/Sidebar.css";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { LogOut } from "lucide-react";
import { toast } from "react-toastify";
import { NAV } from "../nav";
import { logout, clearAuth } from "../redux/AuthSlice";

export default function Sidebar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const sections = [...new Set(NAV.map((n) => n.section))];
  const handleLogout = async () => {
    try {
      const response = await dispatch(logout()).unwrap();

      toast.success(response?.message || "Logout successful");

      dispatch(clearAuth());

      navigate("/", { replace: true });
    } catch (error) {
      // Clear local authentication even if API fails
      dispatch(clearAuth());

      toast.error(error?.message || error || "Logout failed");

      navigate("/", { replace: true });
    }
  };
  return (
    <nav id="sidebar">
      <div className={"sidebar-logo"}>
        <div className={"bz"}>
          <div className={"bz-mark"}>{"B"}</div>
          <div className={"brand-text"}>
            <div className={"bz-word"}>{"Bizoop"}</div>
            <div className={"bz-sub"}>{"Seafood BOS"}</div>
          </div>
        </div>{" "}
        <div className={"brand"}>{"SOMS"}</div>{" "}
        <div className={"tagline"}>{"Seafood Ops Management"}</div>
      </div>
      {sections.map((section) => (
        <div className="nav-section" key={section}>
          {section && <div className="nav-label">{section}</div>}
          {NAV.filter((n) => n.section === section).map((n) => (
            <NavLink
              key={n.id}
              to={"/" + n.id}
              className={({ isActive }) =>
                "nav-item" + (isActive ? " active" : "")
              }
            >
              <span className="nav-icon">{n.icon}</span>{" "}
              <span className="nav-txt">{n.label}</span>
            </NavLink>
          ))}
        </div>
      ))}
      <div className="sidebar-footer">
        <span className="online-dot" />
        <span className="ft">Live · v3.1.0</span>
      </div>
      {/* Logout */}
      <button type="button" className="sidebar-logout" onClick={handleLogout}>
        <LogOut size={18} />
        <span>Logout</span>
      </button>
    </nav>
  );
}
