import "./bannerCard.css";
import banner from "../../assets/images/welcome Day.png";
export default function BannerCard() {
  return (
    <div className="bannr-card row m-0 justify-content-between align-items-center">
      <div className="col-sm-12 col-md-6 h-100">
        <h2 className="heading">who are we</h2>
        <p>
          SBS Student Activity is a student entity that aims to develop
          ambitious minds by spreading professional concepts of work life. We
          aspire to expand across all universities to reach those who seek to
          gain experience and enhance their skills We strive to challenge
          expectations and keep up with the latest developments in the job
          market.
        </p>
      </div>
      <div className="col-sm-12 col-md-6  h-100">
        <img loading="lazy" className="w-100" alt="banner" src={banner}></img>
      </div>
    </div>
  );
}
