import React from 'react'
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { IoIosPhonePortrait } from "react-icons/io";
import { RiComputerFill } from "react-icons/ri";
import { BsSmartwatch } from "react-icons/bs";
import { IoCameraOutline } from "react-icons/io5";
import { PiHeadphonesLight } from "react-icons/pi";
import { LuGamepad } from "react-icons/lu";
import './Categories.css'

function Categories() {
  return (
    <section className="categories">
        <div className="title-categories">
        <div className="name-title">
            <div></div>
            <h2>Categories</h2>
        </div>
        <div className="about-title-category">
            <h3>Browse by Category</h3>
            <div className="iconcha">
                <div><FaArrowLeft /></div>
                <div><FaArrowRight /></div>
            </div>
        </div>
        </div>
        <div className="boxes-categories">
           <div className="box-category">
               <IoIosPhonePortrait className='icon-category'/>
               <p>Phones</p>
           </div>
           <div className="box-category">
               <RiComputerFill className='icon-category'/>
               <p>Computers</p>
           </div>
           <div className="box-category">
               <BsSmartwatch className='icon-category'/>
               <p>Smartwatch</p>
           </div>
           <div className="box-category">
               <IoCameraOutline className='icon-category'/>
               <p>Camera</p>
           </div>
           <div className="box-category">
               <PiHeadphonesLight className='icon-category'/>
               <p>Headphones</p>
           </div>
           <div className="box-category">
               <LuGamepad className='icon-category'/>
               <p>Gaming</p>
           </div>
        </div>
    </section>
  )
}

export default Categories
