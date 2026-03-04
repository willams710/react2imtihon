import React from 'react'
import { TbTruckDelivery } from "react-icons/tb";
import { TfiHeadphoneAlt } from "react-icons/tfi";
import { AiOutlineSafetyCertificate } from "react-icons/ai";
import "./FastFree.css"

function FastFree() {
    return (
        <section className="fastfree">
            <div className="fast-boxes">
                <div className="fast-box">
                    <div className="icon-fast">
                        <div className="icon-free">
                            <TbTruckDelivery />
                        </div>
                    </div>
                    <h3>FREE AND FAST DELIVERY</h3>
                    <p>Free delivery for all orders over $140</p>
                </div>
                <div className="fast-box">
                      <div className="icon-fast">
                        <div className="icon-free">
                            <TfiHeadphoneAlt />
                        </div>
                    </div>
                    <h3>24/7 CUSTOMER SERVICE</h3>
                    <p>Friendly 24/7 customer support</p>
                </div>
                <div className="fast-box">
                      <div className="icon-fast">
                        <div className="icon-free">
                            <AiOutlineSafetyCertificate />
                        </div>
                    </div>
                    <h3>MONEY BACK GUARANTEE</h3>
                    <p>We reurn money within 30 days</p>
                </div>
            </div>
        </section>
    )
}

export default FastFree
