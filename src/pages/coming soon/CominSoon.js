import LayOut from "../../components/layout/LayOut";
import coming from"../../assets/images/coming.png"
export default function ComingSoon(){
    return(
        <LayOut>
            <div className="w-100" >
                <img className="w-100" loading="lazy" alt="coming soon" src={coming}></img>
            </div>
        </LayOut>
    )
}