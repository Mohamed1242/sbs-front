import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import "./container.css"
export default function Container({children}){
    return(
       <div className="container">
         <div className="main-contanier">
            {children}
            <h2>follow us</h2>
            <div className="container-social">
                    <FontAwesomeIcon icon="fa-brands fa-tiktok" />
                    <FontAwesomeIcon icon="fa-brands fa-instagram" />
                    <FontAwesomeIcon icon="fa-brands fa-facebook" />
            <FontAwesomeIcon icon="fa-brands fa-linkedin" />
            </div>
            </div>
       </div>
    )
}