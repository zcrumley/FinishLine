import * as FaIcons from "react-icons/fa6";
import * as GiIcons from "react-icons/gi";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <p className="footer-text">
          <FaIcons.FaCopyright />
          2025
          <GiIcons.GiCheckeredFlag />
          FinishLine
          <GiIcons.GiCheckeredFlag style={{ transform: "scaleX(-1)" }} />          
          — All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
