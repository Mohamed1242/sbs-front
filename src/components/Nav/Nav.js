import React, { useState } from 'react';
import "./nav.css"
import logo from"../../assets/images/logo.png"
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
function Nav() {
    const[isVisable,setIsVisable]=useState(true)
    function toggleNav(){
        if(isVisable){
            setIsVisable(false)
        }else{
            setIsVisable(true)
        }
    }
    
    return(
        <header className={`${isVisable?"":"visable"}`}>
            <nav className='h-100 w-100 '>
                <div className=' h-100 row m-0 p-2 d-flex align-align-items-center'>
                    <div className=' logo-container col-lg-4 d-flex align-items-center'>
                    <img loading='lazy' alt='logo' src={logo}></img>
                    <FontAwesomeIcon onClick={toggleNav} className='text-light' icon={`fa-solid ${!isVisable?"fa-x":"fa-bars"}`} />
                    </div>
                    <div className='responsive-container col row m-0 d-flex justify-content-between'>
                    <div className='links_container col-lg-6  gap-2  text-uppercase d-flex justify-content-between align-items-center'>
                        <Link to="/">Home</Link>
                        <Link to="/about">About</Link>
                        <Link to="/conference">Conference</Link>
                        <Link to="/events">Events</Link>
                    </div>
                    <div className='col-lg-4 d-flex login-container justify-content-end align-items-center'>
                        {/* <Link to='/login'><button className='outline-button me-3'>LOGIN</button></Link> */}
                        <Link to="/apply"><button className='filled-button'>JOIN US</button></Link>
                    </div>
                    </div>
                </div>
            </nav>
        </header>
    )
}
export default Nav