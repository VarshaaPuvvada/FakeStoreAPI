import React from 'react'
import { useNavigate } from 'react-router-dom';

const LandingPage =()=>{
    const navigate=useNavigate()
    return (
        <div>
            <h1>Welcome to Landing page</h1>
            <p>This is the landing page of our application</p>
            <button onClick={()=>navigate('/Login')}>Login</button>
            <button onClick={()=>navigate('/Register')}>Register</button>
        </div>
    )
}

export default LandingPage;