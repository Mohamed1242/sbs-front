import React from 'react';
import notFound from"../../assets/images/not found.png"
export default function NotFound(){
    return(
        <div className='d-flex align-items-center justify-content-center' style={{height:"100vh",background:"black"}}>
            <img className='h-50' alt='not found ' loading='lazy' src={notFound}/>
        </div>
    )
}