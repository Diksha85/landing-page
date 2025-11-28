import { HiOutlineMenu } from "react-icons/hi";
import { IoNotificationsOutline } from "react-icons/io5";
import { FaChevronDown } from "react-icons/fa";

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar-left">
        <HiOutlineMenu size={22} className="menu-icon" />
      </div>

      <div className="topbar-right">

        <div className="notif-icon">
          <IoNotificationsOutline size={22} />
          <span className="notif-badge">2</span>
        </div>

        <img
          src="https://flagcdn.com/w20/in.png"
          alt="India"
          className="flag-icon"
        />

        <div className="profile-box">
          <div className="profile-circle">D</div>
          <span className="profile-name">Diksha</span>
          <FaChevronDown size={12} className="drop-icon" />
        </div>

      </div>
    </div>
  );
}
