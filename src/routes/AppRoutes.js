import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home/Home";
import About from "../pages/about/About";
import Events from "../pages/events/Events";
import Conference from "../pages/conference/Conference";
import NotFound from "../pages/not found/NotFound";
import Conferences from "../pages/conferences/Conferences";
import ComingSoon from "../pages/coming soon/CominSoon";
import Login from "../pages/auth/Login";
import UserAuth, { User } from "../contexts/Auth";
import DashBoard from "../pages/dashboard/DashBoard";
import JoinUs from "../pages/join us/JoinUs";
import Rigster from "../pages/dashboard/forms/register/Rigster";
import Committe from "../pages/dashboard/committeess/Committee";
import HeadsApplicants from "../pages/dashboard/applicants/heads/HaedsApplicants";
import InstructoreMember from "../pages/dashboard/applicants/instructor-member/InstructoreMember";
import DelegatesApplicants from "../pages/dashboard/applicants/delegates/DelegatesApplicants";

export default function AppRoutes(){
    return (
        <UserAuth>
                <Routes>
                <Route path="*" element={<NotFound/>}/>
                <Route path="/" element={<Home/>}/>
                <Route path="/about" element={<About/>}/>
                <Route path="/events" element={<Events/>}/>
                <Route path="/conference/teams" element={<Conference/>}/>
                <Route path="/conference" element={<Conferences/>}/>
                <Route path="/coming" element={<ComingSoon/>}/>
                <Route path="/admin-login" element={<Login/>}/>
                <Route path="/apply" element={<JoinUs/>}/>
                <Route path="/dashboard" element={<DashBoard/>}>
                    <Route path="register" element={<Rigster/>}/>
                    <Route path="committee" element={<Committe/>}/>
                    <Route path="heads-Applicants" element={<HeadsApplicants/>}/>
                    <Route path="instractor-member-Applicants" element={<InstructoreMember/>}/>
                    <Route path="delegates-applicants" element={<DelegatesApplicants/>}/>
                </Route>
                
        </Routes>
        </UserAuth>
    )
}