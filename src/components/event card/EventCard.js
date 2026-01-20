import React from 'react';
import "./eventCard.css"
import event from "../../assets/images/event.png";

export default function EventCard(){
    return(
        <div className='event-card'>
            <img loading='lazy' src={event}  alt='event'/>
            <div className='event-border'></div>
            <div className='overlay'>
                <div className='title'>DELEGATES INTERVIEW</div>
            </div>
        </div>
    )
}