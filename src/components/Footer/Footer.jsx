import "./Footer.css"

import { FaEnvelope } from "react-icons/fa"

function Footer() {
  return (
    <footer className="footer" >
        <p>Designed and Developed By Dharshan M</p>
        <div className="mail-link">
            <a href="mailto:dharshansachin.m1018@gmail.com" >dharshansachin.m1018@gmail.com<span className="icon">
            <FaEnvelope/></span>
            </a>
        </div>
    </footer>
  )
}

export default Footer