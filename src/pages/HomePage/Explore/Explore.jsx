import React from 'react'
import './Explore.css'
import explore from './Explore.json'
import rating from './assets/rating.png'
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";

function Explore() {
  return (
    <section className="explore">
<div className="title-explore">
                <div className="name-explore">
                    <div></div>
                    <h2>Our Products</h2>
                </div>
                <div className="about-title-explore">
                    <h3>Explore Our Products</h3>
                    <div className="iconchaexplore">
                        <div><FaArrowLeft /></div>
                        <div><FaArrowRight /></div>
                    </div>
                </div>
                </div>
                <div className="cards-explore">
                    {explore.map((item, index) => (
                        <div key={index} className="card-explore">
                            <img src={item.thumbnail} alt={item.title} />
                            <h4>{item.title}</h4>
                            <p>{item.price} $ <span style={{textDecoration:"line-through"}}>{item.discountPercentage}%</span></p>
                            <img src={rating} alt="" />
                        </div>
                    ))}
                </div>
                <div className="btn-explore">
                  <button>View All Products</button>
                </div>
    </section>
  )
}

export default Explore
