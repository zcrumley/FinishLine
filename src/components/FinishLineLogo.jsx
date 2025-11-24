import * as GiIcons from "react-icons/gi";

export default function FinishLineLogo() {
  return (
    <h1 className="header-logo">
      <span className="flag">
        <GiIcons.GiCheckeredFlag />
      </span>

      <span className="title-text">FinishLine</span>

      <span className="flag-flip">
        <GiIcons.GiCheckeredFlag style={{ transform: "scaleX(-1)" }} />
      </span>
    </h1>
  );
}
