import React from 'react'
import './Contact.css'
import { IoCall } from "react-icons/io5";
import { IoIosMail } from "react-icons/io";

function Contact() {
  return (
    <section className="contact">
      <div className="contact_about">
        <div className="c-about-first">
          <h3><div className="call_icon"><IoCall /></div> Call to Us</h3>
          <p>We are available 24/7,7 days a week</p>
          <p>Phone: +8801611112222</p>
        </div>
        <div className="c-about-second">
          <h3><div className='mail-icon'><IoIosMail /></div> Write To US</h3>
          <p>Fill out our form and we will contact you within 24 hours.</p>
          <p>Emails: customer@exclusive.com</p>
          <p>Emails: support@exclusive.com</p>
        </div>

      </div>
      <div className="contact_form">
        <div className="c-form-ffloor">
          <input type="text" placeholder="Name" />
          <input type="email" placeholder="Your Email" />
          <input type="password" placeholder="Password" />
        </div>
        <div className="c-form-secondfloor">
          <textarea placeholder="Your Message"></textarea>
        </div>
        <div className="c-form-third">
          <button className='send-btn-third'>Send Message</button>
        </div>
      </div>
    </section>
  )
}

export default Contact
