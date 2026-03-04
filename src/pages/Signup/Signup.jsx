import React from 'react'
import './Signup.css'
import sideimage from './assets/Side Image.png'
import { FaGoogle } from "react-icons/fa";



function Signup() {
  return (
    <section className="signup_main">
      <img src={sideimage} style={{width:750, height:730}} alt="Side Image" />
      <div className="signup_box">
        <h3>Create an Account</h3>
        <p>Enter your details below</p>
        <input type="text" placeholder="Name" />
        <input type="email" placeholder="Email or Phone Number" />
        <input type="password" placeholder="Password" />
        <button className='accaountcreate'>Create Account</button>
        <button className='google-signup'><FaGoogle style={{marginRight:10}}/> Sign Up with Google</button>
        <p style={{marginLeft:70}}>Already have an account? <a className='login_a' href="#">Log In</a></p>
      </div>
    </section>
  )
}

export default Signup
