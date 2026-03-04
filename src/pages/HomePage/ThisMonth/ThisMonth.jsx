import React from 'react'
import './ThisMonth.css'
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import thismonth from './month.json'
import rating from './assets/rating.png'

function ThisMonth() {
  return (
    <section className="this-month">
        <div className="title-this-month">
                <div className="name-title-this-month">
                    <div></div>
                    <h2>This Month</h2>
                </div>
                <div className="about-title-this-month">
                    <h3>Flash Sales</h3>
                    <div className="iconchasi">
                        <div><FaArrowLeft /></div>
                        <div><FaArrowRight /></div>
                    </div>
                </div>
                </div>
                <div className="cards-this-month">
                    {thismonth.map((item, index) => (
                        <div key={index} className="card-this-month">
                            <img className='this-month-img' src={item.thumbnail} alt={item.title} />
                            <h4>{item.title}</h4>
                            <p>{item.price} $ <p style={{textDecoration:"line-through"}}>{item.discountPercentage}%</p></p>
                            <img src={rating} alt="" />
                        </div>
                    ))}
                </div>
    </section>
  )
}

export default ThisMonth
