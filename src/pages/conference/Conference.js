import React from "react";
import LayOut from "../../components/layout/LayOut";
import Container from "../../components/container/Container";
import judger from "../../assets/images/judger.png"
import "./conference.css";
import TeamsCard from "../../components/teams/Teams";
export default function Conference() {
  return (
    <LayOut>
      <Container>
        <div className="conference p-4 container ">
          <h2 className="heading">confercnce</h2>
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
          <div><img loading="lazy" className="w-100" src={judger} alt="judger"></img></div>
          <h2 className="heading">our teams</h2>
          <TeamsCard/>
          <TeamsCard/>
          <TeamsCard/>

        </div>
      </Container>
    </LayOut>
  );
}
