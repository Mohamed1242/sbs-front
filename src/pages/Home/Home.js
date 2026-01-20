import LayOut from "../../components/layout/LayOut";
import "./home.css";
import welcome from "../../assets/images/welcome Day.png";
import structure from"../../assets/images/structure.png"
import EventCard from "../../components/event card/EventCard";
import dotpy from "../../assets/images/dotoy.png";
import youth from "../../assets/images/youth scpoe.png";
import asme from "../../assets/images/asme.png";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const[result,setResult]=useState([])
  useEffect(()=>{
    async function getData() {
      try {
        const token = localStorage.getItem('token');
        let res=await axios.get("http://localhost:8000/api/committees",{
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        setResult(res.data)
      } catch (error) {
        console.log(error);
      }
    }
    getData()
  },[])
  return (
    <LayOut>
      <div className="hero d-flex flex-column justify-content-end ">
        <div className="hero-content container">
          <h1>
            delegates<br></br> <span className="text-light">recruitment</span>
          </h1>
          <p>Secure Your place</p>
          <button>Learn more</button>
        </div>
      </div>
      <div className="pb-5 d-flex align-items-center flex-column bg-light">
        <div className="container align-items-center justify-content-between  who-we-are row m-0 ">
          <div className="who-we-are-content col-lg-6 col-sm-12 d-flex flex-column justify-content-around ">
            <h2> who we are</h2>
            <p>
              SBS Student Activity is a student entity that aims to develop
              ambitious minds by spreading professional concepts of work life.
              We aspire to expand across all universities to reach those who
              seek to gain experience and enhance their skills We strive to
              challenge expectations and keep up with the latest developments in
              the job market.
            </p>
            <button>see more</button>
          </div>
          <div className="col-lg-6 col-sm-12 mt-3 mb-3 who-we-img ">
            <img loading="lazy" src={welcome} alt="welcome day"></img>
          </div>
        </div>
        <div className="col-12 latest-events">
          <h2 className="text-center">LASTES EVENTS</h2>
          <div className="events-container ">
            <EventCard/>
            <EventCard/>
            <EventCard/>
          </div>
        </div>
      </div>
      <div className="bg-light">
        <img loading="lazy" alt="structure" src={structure} className="w-100"/>
      </div>
      <div className="bg-light sponsers d-flex flex-column align-items-center gap-5">
        <h2>our sponsors</h2>
        <p>Explore the remarkable companies and organizations that have joined forces with us. These valued sponsors contribute knowledge, innovation, and resources, fostering a vibrant and flourishing community.</p>
        <div className="sponsers-icons w-100 d-flex flex-lg-row flex-column align-items-center justify-content-evenly">
            <img loading="lazy" alt="sponser" src={youth}></img>
            <img loading="lazy" alt="sponser" src={asme}></img>
            <img loading="lazy" alt="sponser" src={dotpy}></img>
        </div>
      </div>
    </LayOut>
  );
}
