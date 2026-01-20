import Footer from "../footer/Footer";
import Nav from "../Nav/Nav";

export default function LayOut ({children}){
    return(
        <>
        <Nav/>
        {children}
        <Footer/>
        </>
    )
}