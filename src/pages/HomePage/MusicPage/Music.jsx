import React from 'react'
import './Music.css'
import musicimg from './assets/musicimg.png'

function Music() {
  return (
    <section className="music">
       <div className="music-sec">
         <div className="music-text">
            <h3>Categories</h3>
            <p>Enhance Your Music Experience</p>
            <div className="music-date">
                 
                  <div className="date-hour equal-time">
                      <div style={{fontSize:16}}>{new Date().getHours()}</div>
                      <div>Hours</div>
                  </div>
                  <div className="date-day equal-time">
                      <div style={{fontSize:16}}>{new Date().getDate()}</div>
                      <div>Days</div>
                  </div>
                  <div className="date-minute equal-time">
                      <div style={{fontSize:16}}>{new Date().getMinutes()}</div>
                      <div>Minutes</div>
                  </div>
                  <div className="date-second equal-time">
                      <div style={{fontSize:16}}>{new Date().getSeconds()}</div>
                      <div>Seconds</div>
                  </div>
                
            </div>
            <button>Buy Now</button>
        </div>
        <div className="music-img">
            <img src={musicimg} alt="Music" />
        </div>
       </div>
    </section>
  )
}

export default Music