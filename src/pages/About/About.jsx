import React from 'react'
import './About.css'
import aboutImg from './assets/about-img1.png'
import { CiShop } from "react-icons/ci";
import { AiOutlineDollar } from "react-icons/ai";
import { FaShoppingBag } from "react-icons/fa";
import { FaSackDollar } from "react-icons/fa6";
import { CiTwitter } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import tomcruise from './assets/tomcruise.png'
import emmawatson from './assets/emma-watson.png'
import willsmith from './assets/will-smith.png'

function About() {
  return (
    <section className="about-page">
      <div className="about-part-1">
        <div className="text-about-page">
          <h2>Our Story</h2>
          <p style={{marginBottom:24}}>Launced in 2015, Exclusive is South Asia’s premier online shopping makterplace with an active presense in Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sallers and 300 brands and serves 3 millioons customers across the region. </p>
          <p>Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse assotment in categories ranging  from consumer.</p>
        </div>
        <img src={aboutImg} alt="About Us" />
      </div>
      <div className="about-part-2">
        <div className="about-box">
          <div className="Icon_Abput_box"><CiShop className='box-shop'/></div>
          <h2>10.5K</h2>
          <p>Seller active our site</p>
        </div>
        <div className="about-box">
          <div className="Icon_Abput_box"><AiOutlineDollar className='box-shop'/></div>
          <h2>33K</h2>
          <p>Mopnthly Produduct Sale</p>
        </div>
        <div className="about-box">
          <div className="Icon_Abput_box"><FaShoppingBag className='box-shop'/></div>
          <h2>45.5K</h2>
          <p>Customer active in our site</p>
        </div>
        <div className="about-box">
          <div className="Icon_Abput_box"><FaSackDollar className='box-shop'/></div>
          <h2>25K</h2>
          <p>Anual gross sale in our site</p>
        </div>
      </div>
      <div className="about-part-3">
       <div className="col-card">
         <div className="about-card">
          <img src={tomcruise} alt="Tom Cruise" />
          <h3>Tom Cruise</h3>
          <p>Founder & Chairman</p>
          <div className="about-card-icon">
               <CiTwitter />
            <FaInstagram />
            <FaLinkedinIn />
          </div>
        </div>
         <div className="about-card">
          <img src={emmawatson} alt="Emma Watson" />
          <h3>Emma Watson</h3>
          <p>Managing Director</p>
          <div className="about-card-icon">
               <CiTwitter />
            <FaInstagram />
            <FaLinkedinIn />
          </div>
        </div>
         <div className="about-card">
          <img src={willsmith} alt="Will Smith" />
          <h3>Will Smith</h3>
          <p>Product Designer</p>
          <div className="about-card-icon">
               <CiTwitter />
            <FaInstagram />
            <FaLinkedinIn />
          </div>
        </div>
       </div>
       <div className="points">
        <div className="point"></div>
        <div className="point"></div>
        <div className="point"></div>
        <div className="point"></div>
        <div className="point"></div>
       </div>
      </div>
      <div className="about-part-4"></div>
    </section>
  )
}

export default About
