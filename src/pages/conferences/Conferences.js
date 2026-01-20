import React from "react";
import LayOut from "../../components/layout/LayOut";
import Container from "../../components/container/Container";
import con25 from "../../assets/images/con'25.png";
import con24 from "../../assets/images/conference'24.png";
import con23 from "../../assets/images/con'23.png";
import "../conference/conference.css";
import { Link } from "react-router-dom";
export default function Conferences() {
  return (
    <LayOut>
      <Container>
        <div className="conference p-4 container ">
          <h2 className="heading">Let's take a look at all the conferences</h2>
          <p>
            its the most significant event of the season, designed as a
            simulation of the real-life experience of startup companies. It
            provides students with a unique opportunity to engage in an
            interactive environment that mirrors the challenges and dynamics of
            the startup ecosystem. Through hands-on activities, workshops, and
            team collaborations, participants gain practical insights into
            entrepreneurship, business development, and innovation. This event
            serves as a bridge between theoretical knowledge and real-world
            application, preparing students for future professional success.
          </p>
          <div>
            <Link to="/coming">
              {" "}
              <img
                loading="lazy"
                className="w-100"
                src={con25}
                alt="ticket"
              ></img>
            </Link>
          </div>
          <div>
            <Link to="/conference/teams">
              <img
                loading="lazy"
                className="w-100"
                src={con24}
                alt="ticket"
              ></img>
            </Link>
          </div>
          <div>
            <img
              loading="lazy"
              className="w-100"
              src={con23}
              alt="ticket"
            ></img>
          </div>
        </div>
      </Container>
    </LayOut>
  );
}
