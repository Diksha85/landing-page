import {
  FiHome,
  FiDatabase,
  FiUsers,
  FiFileText,
  FiAlertTriangle,
  FiCreditCard,
  FiBox,
  FiBell,
  FiMonitor,
  FiPhoneCall,
  FiLogOut,
} from "react-icons/fi";
import "../styles/panel.css";


export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">FIRSTHALE</div>

      <ul className="sidebar-menu">

        <li>
          <FiHome className="icon" />
          Overview
        </li>

        <li>
          <FiDatabase className="icon" />
          Data Center
        </li>

        <li>
          <FiUsers className="icon" />
          Drivers
        </li>

        <li>
          <FiFileText className="icon" />
          Policies
        </li>

        <li>
          <FiAlertTriangle className="icon" />
          Claims
        </li>

        <li>
          <FiCreditCard className="icon" />
          Payment
        </li>

        <li>
          <FiBox className="icon" />
          Apps Integrations
        </li>

        <li>
          <FiBell className="icon" />
          Notification
        </li>

        <li>
          <FiMonitor className="icon" />
          Logged Devices
        </li>

        <li>
          <FiPhoneCall className="icon" />
          Callback Requests
        </li>

      </ul>

      <div className="logout-box">
        <FiLogOut className="icon" />
        Logout
      </div>
    </div>
  );
}
