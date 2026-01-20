import Container from "../../components/container/Container"
import LayOut from "../../components/layout/LayOut"
import headsTicket from "../../assets/images/heads ticket 3.png"
import instuctorTicket from "../../assets/images/instructors ticket.png"
import delegateTicket from "../../assets/images/delegates ticket 3.png"
import soldOut from "../../assets/images/sold out 3.png"

import "./joinUs.css"
export default function JoinUs(){
    return(
        <LayOut>
            <Container>
                <div className="joinUs-container d-flex flex-column align-items-center">
                    <h1>SubmISSIONS</h1>
                    <div className="ticket-container w-100 d-flex " style={{height:"50vh"}}> 
                        <img loading="lazy" alt="head ticket" src={headsTicket}></img>
                        <img loading="lazy" alt="head ticket" src={soldOut}></img>
                    </div>
                    <div className="ticket-container w-100 d-flex " style={{height:"50vh"}}> 
                        <img loading="lazy" alt="head ticket" src={instuctorTicket}></img>
                        <img loading="lazy" alt="head ticket" src={soldOut}></img>
                    </div>
                    <div className="ticket-container w-100 d-flex " style={{height:"50vh"}}> 
                        <img loading="lazy" alt="head ticket" src={delegateTicket}></img>
                        <img loading="lazy" alt="head ticket" src={soldOut}></img>
                    </div>
                </div>
            </Container>
        </LayOut>
    )
}