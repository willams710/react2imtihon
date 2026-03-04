import React from 'react'
import './Features.css'
import {Link} from 'react-router-dom'

function Features() {
  return (
    <section className="features">
        <div className="left-side">
            <h3>PlayStation 5</h3>
            <p>Black and White version of the PS5 coming out on sale.</p>
            <Link to="/">Show Now</Link>
        </div>
        <div className="right-side">
            <div className="right-top">
                <h3>Women’s Collections</h3>
            <p>Featured woman collections that give you another vibe.</p>
            <Link to="/">Show Now</Link>
            </div>
            <div className="right-bottom">
                <div className="right-bottom-left">
                    <h3>Speakers</h3>
            <p>Amazon wireless speakers</p>
            <Link to="/">Show Now</Link>
                </div>
                <div className="right-bottom-right"><h3>Perfume</h3>
            <p>GUCCI INTENSE OUD EDP</p>
            <Link to="/">Show Now</Link></div>
            </div>
        </div>
    </section>
  )
}

export default Features
