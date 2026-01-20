import "./footer.css"
import footerIcon from "../../assets/images/footer icon.png"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
export default function Footer(){
    return(
        <footer>
            <div className="main-footer row m-0 justify-content-around align-content-center">
                <div className="col-lg-3 col-sm-6 ">
                <img loading="lazy" src={footerIcon} alt="footer icon"></img>  
                </div>
                <div className="col-lg-3 col-sm-6 ">
                    <h4>Website Links</h4>
                    <a href="#">Home</a>
                    <a href="#">About</a>
                    <a href="#">conference</a>
                    <a href="#">news</a>
                </div>
                <div className="col-lg-3 col-sm-6 ">
                    <h4>take a look</h4>
                    <a href="#">conference</a>
                    <a href="#">events</a>
                    <a href="#">news</a>
                    <a href="#">contact us</a>
                </div>
                <div className="footer-social col-lg-3 col-sm-6 ">
                    <h4>FOLLOW US</h4>
                    <div className="w-50 d-flex flex-row align-items-center justify-content-between">
                    <FontAwesomeIcon icon="fa-brands fa-linkedin" />
                    <FontAwesomeIcon icon="fa-brands fa-facebook" />
                    <FontAwesomeIcon icon="fa-brands fa-instagram" />
                    <FontAwesomeIcon icon="fa-brands fa-tiktok" />
                    <FontAwesomeIcon icon="fa-solid fa-envelope" />
                    </div>
                </div>
            </div>
            <div className="primary-footer  row m-0 justify-content-between align-content-center">
                <div className="col-12 col-md-6 d-flex align-items-center ">
                    <p>© 2025 All rights reserved.</p>
                </div>
                <div className="col-12 col-md-6 d-flex align-items-center justify-content-end gap-4 ">
                    <a href="#">Terms of Service</a>
                    <a href="#">Privacy Policy</a>
                    <a href="#">Cookies </a>
                </div>
            </div>
        </footer>
    )
}