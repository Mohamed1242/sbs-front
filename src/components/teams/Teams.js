import "./Teams.css";
import banner from "../../assets/images/welcome Day.png";
export default function TeamsCard() {
  return (
    <div className="team-card row m-0 justify-content-between align-items-center">
      <div className="col-sm-12 d-flex flex-column  col-md-6 h-100">
        <h2 className="text-dark">smart senses</h2>
        <p>
          lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem
          lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem
          lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem
          lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem
          lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem
          lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem
          lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem lorem
          lorem lorem lorem lorem lorem lorem lorem
        </p>
      </div>
      <div className="col-sm-12 col-md-6 image-container  h-100">
        <img loading="lazy" className="w-100" alt="banner" src={banner}></img>
      </div>
    </div>
  );
}
