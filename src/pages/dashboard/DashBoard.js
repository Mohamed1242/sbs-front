import SideBar from "../../components/sideBar/SideBar";
import "./dashboerd.css"
import logo from "../../assets/images/footer icon.png"
import { Outlet } from "react-router-dom";
export default function DashBoard(){
    return(
       <div className="dashboard-container">
        <div className="dash-nav row m-0  align-items-center justify-content-between">
            <img className="col-1" src={logo} alt="sps logo"></img>
            <h5 className="log-out col-1 text-light">logout</h5>
        </div>
         <div className="row m-0">
            <SideBar/>
            <div className="col-10">
                <Outlet></Outlet>
            </div>
        </div>
       </div>
    )
}