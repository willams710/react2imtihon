import React from 'react'
import './HeaderTop.css'
import { Link } from 'react-router-dom'

function HeaderTop() {
  return (
   <div className="HeaderTops">
     <div className='headertop'>
       <p className='topheadp'>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%! <Link className='headtoplink' to="/">ShopNow</Link></p>
       <select className='selectorheadtop' name="language" id="language-select">
         <option value="en">English</option>
         <option value="es">Spanish</option>
         <option value="fr">French</option>
       </select>
    </div>
   </div>
  )
}

export default HeaderTop
