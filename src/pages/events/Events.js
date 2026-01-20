import BannerCard from "../../components/banner card/BannerCard";
import Container from "../../components/container/Container";
import LayOut from "../../components/layout/LayOut";
import './events.css'
export default function Events(){
    return(
        <LayOut>
            <Container>
                <h2 className="text-center heading">events</h2>
                <BannerCard/>
            </Container>
        </LayOut>
    )
}