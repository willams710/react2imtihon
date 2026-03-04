import React from 'react'
import './Footer.css'
import { FaRegCopyright } from "react-icons/fa";
import { BiSolidSend } from "react-icons/bi";
import { FaGooglePlay } from "react-icons/fa";
import { FaAppStoreIos } from "react-icons/fa";
import qrcode from './assets/Qrcode 1.png'
import { FaFacebookF } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";



function Footer() {
  return (
    <footer>
      <div className="footer_box">
        <div className="footer_card1 samebox">
          <h3 className='h3_footer1 text-2x1'>Exclusive</h3>
          <p className='p_footer1'>Subscribe</p>
          <p className='p2_footer1'>Get 10% off your first order</p>
          <div className="footer_input"><input placeholder='Enter you email' type="text" /> <BiSolidSend className='send_icon'/></div>
        </div>
        <div className="footer_card2 samebox">
          <h3>Support</h3>
          <ul className='samesize'>
            <li>111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</li>
            <li>exclusive@gmail.com</li>
            <li>+88015-88888-9999</li>
          </ul>
        </div>
        <div className="footer_card3 samebox">
          <h3>Account</h3>
          <ul className='samesize'>
            <li>My Account</li>
            <li>Login / Register</li>
            <li>Cart</li>
            <li>Wishlist</li>
            <li>Shop</li>
          </ul>
        </div>
        <div className="footer_card4 samebox">
          <h3>Quick Link</h3>
          <ul className='samesize'>
            <li>Privacy Policy</li>
            <li>Terms of Use</li>
            <li>FAQ</li>
            <li>Contact</li>
          </ul>
        </div>
        <div className="footer_card5 samebox">
          <h3>
            Download App
          </h3>
          <p style={{fontSize:12}}>Save $3 with App New User Only</p>
          <div className="app_img">
            <img src={qrcode} 
            alt="" />
            <div className="btn_img_app">
              <div className="google_play">
                <FaGooglePlay className='google_play_icon' />
                <ul>
                  <li style={{fontSize:8}}>GET IT ON</li>
                  <li>Google Play</li>
                </ul>
              </div>
              <div className="app_store">
                <FaAppStoreIos className='app_store_icon' />
                <ul>
                  <li style={{fontSize:8}}>GET IT ON</li>
                  <li>App Store</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="footer_main_icons">
            <FaFacebookF />
            <CiTwitter />
            <FaInstagram />
            <FaLinkedinIn />
          </div>
        </div>
      </div>
      <div className="copyright">
        <FaRegCopyright className='copyright_icon' />
        <p>Copyright Rimel 2022. All right reserved</p>
      </div>
    </footer>
  )
}

export default Footer
