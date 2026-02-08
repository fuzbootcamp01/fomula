import React, { useState } from 'react'
import s from './Nav.module.css'
import { Link } from 'react-router-dom'
import Apply from '../Apply/Apply'
import { HiViewList, HiX } from "react-icons/hi";

const Nav = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className={s.nav}>
      <div className="container">
        <div className={s.n_main}>
        <div className={s.menuIcon} onClick={() => setOpen(!open)}>
            {open ? <HiX /> : <HiViewList />}
          </div>
          <Link to={'/'}>
            <img src="/logo.webp" alt="" />
          </Link>

   
          <div className={`${s.links} ${open ? s.active : ""}`}>
            <Link to={'/'} onClick={() => setOpen(false)}>Home</Link>
            <Link to={'/tire'} onClick={() => setOpen(false)}>Tire</Link>
            <Link to={'/wheels'} onClick={() => setOpen(false)}>Wheels</Link>
            <Link to={'/batteries'} onClick={() => setOpen(false)}>Batteries</Link>
            <Link to={'/service'} onClick={() => setOpen(false)}>Service</Link>
            <Link to={'/about'} onClick={() => setOpen(false)}>About us</Link>
            <Link to={'/contact'} onClick={() => setOpen(false)}>Contact</Link>

            {localStorage.getItem("Admin") && (
              <Link
                style={{ color: "red" }}
                to={'/admin'}
                onClick={() => setOpen(false)}
              >
                Admin
              </Link>
            )}
          </div>

          <Apply />

       
        
        </div>
      </div>
    </nav>
  )
}

export default Nav
