
import { NavLink } from "react-router-dom"
import "./sideBar.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
export default function SideBar(){
    return(
       <div className="side-bar col-2 d-flex flex-column   align-items-start justify-content-start pt-5 ps-4 gap-3" >
           <NavLink to="register"><FontAwesomeIcon icon="fa-solid fa-user-plus" /> register</NavLink>
           <NavLink to="committee"><FontAwesomeIcon icon="fa-solid fa-user-plus" /> committees</NavLink>
           <NavLink to="heads-Applicants"><FontAwesomeIcon icon="fa-solid fa-user-plus" /> Heads Applicants</NavLink>
           <NavLink to="instractor-member-Applicants"><FontAwesomeIcon icon="fa-solid fa-user-plus" /> ins & mem Applicants</NavLink>
           <NavLink to="delegates-applicants"><FontAwesomeIcon icon="fa-solid fa-user-plus" /> Delegates Applicants</NavLink>
       </div>
    )
}