import React from 'react'
import s from "./Footer.module.css"
import { HiViewList, HiX } from "react-icons/hi";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaEllipsisH } from "react-icons/fa"

const Footer = () => {
    return (
        <>


            <footer className={s.footer}>
                <div className={s.top}>
                    <h2 className={s.title}>
                        Leave your <span>feedback</span> or <span>suggestion</span> — we are
                        always here to help!
                    </h2>

                    <div className={s.rightBox}>
                        <div className={s.formBox}>
                            <input
                                type="text"
                                placeholder="Feedback or suggestion"
                                className={s.input}
                            />
                            <button className={s.sendBtn}>Send</button>
                        </div>

                        <div className={s.checkboxBox}>
                            <input type="checkbox" id="terms" />
                            <label htmlFor="terms">
                                I accept the <span>terms and conditions</span> for the use of my
                                data.
                            </label>
                        </div>
                    </div>
                </div>


                <div className={s.middle}>
                    <div className={s.logoBox}>
                        <img src="/logo.webp" alt="Formula Plus" />
                    </div>

                    <nav className={s.nav}>
                        <a href="#">Home</a>
                        <a href="#">Tire</a>
                        <a href="#">Wheels</a>
                        <a href="#">Batteries</a>
                        <a href="#">Service</a>
                        <a href="#">Company</a>
                    </nav>
                </div>

                <div className={s.bottom}>
                    <p>©2026 Formula Plus. All rights reserved</p>

                    <div className={s.socials}>
                        <img src="/face.png" alt="" />
                        <img src="/twitter.png" alt="" />
                        <img src="/instagram.png" alt="" />
                        <img src="/linkedin.png" alt="" />
                    </div>
                </div>
            </footer>


            
            

        </>
    )
}

export default Footer
