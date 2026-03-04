import React from 'react'
import './FirstSection.css'
import { FaChevronRight } from "react-icons/fa";
import imgfirstsec from './assets/first-sec-img.png'
import { FaArrowRight } from "react-icons/fa";
import { SiApple } from "react-icons/si";

function FirstSection() {
  return (
    <section className="first-section">
        <div className="ul-first-sec">
          <p>Woman’s Fashion <div className="icon-first-sec"><FaChevronRight /></div></p>
          <p>Men’s Fashion <div className="icon1-first-sec"><FaChevronRight /></div></p>
          <p>Electronics</p>
          <p>Home & Lifestyle</p>
          <p>Medicine</p>
          <p>Sports & Outdoor</p>
          <p>Baby’s & Toys</p>
          <p>Groceries & Pets</p>
          <p>Health & Beauty</p>
        </div>
        <div className="chiziq"></div>
        <div className="img-frist-sec">
          <div className="img-first-sec-text">
<div className="c-img-first">
          <h3><div className="iphone-icon"><SiApple /></div> iPhone 14 Series</h3>
          <p className='big_p_class'>Up to 10% off Voucher</p>
          <p className='underline-p'>Shop Now <div className="icon-first-sec"><FaArrowRight style={{marginLeft:-50}}/></div></p>
        </div>
          </div>
          <div className="img-first-sec-img">
          <img src={imgfirstsec} alt="" />
          </div>
        </div>
    </section>
  )
}

export default FirstSection
