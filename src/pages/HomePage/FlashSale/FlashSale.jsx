import React from 'react'
import './FlashSale.css'
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import fleshsale from './fleshsale.json'
import rating from './assets/rating.png'

function FlashSale() {
  return (
    <section className="flash-sale">
        <div className="title-flash-sale">
                <div className="name-title-sale">
                    <div></div>
                    <h2>Today's</h2>
                </div>
                <div className="about-title-flashsale">
                    <h3>Flash Sales</h3>
                    <div className="time">

                    </div>
                    <div className="iconchas">
                        <div><FaArrowLeft /></div>
                        <div><FaArrowRight /></div>
                    </div>
                </div>
                </div>
                <div className="cards-flash-sale">
                    {fleshsale.map((item, index) => (
                        <div key={index} className="card-flash-sale">
                            <img src={item.thumbnail} alt={item.title} />
                            <h4>{item.title}</h4>
                            <p>{item.price} $ <span style={{textDecoration:"line-through"}}>{item.discountPercentage}%</span></p>
                            <img src={rating} alt="" />
                        </div>
                    ))}
                </div>
                <div className="btn-sale-flash">
                  <button>View All Products</button>
                </div>
    </section>
  )
}

export default FlashSale
