import React from 'react'
import s from './Contact.module.css'
import { Link } from 'react-router-dom'

const Contact = () => {

  const contacts = [
    {
      label: "Address",
      value: "Tashkent, Chilonzor district, Farxod Bazaar",
    },
    {
      label: "Phone number",
      value: "+998 71 200 85 55",
    },
    {
      label: "Mail",
      value: "info@formalplus.uz",
    },
  ];

  const ContactCards = () => {
    const handleCopy = (text, btn) => {
      navigator.clipboard.writeText(text);
      btn.textContent = "✅";
      setTimeout(() => {
        btn.textContent = "📋";
      }, 1200);
    };
  }


  return (
    <>
      <div className="container">
        <div className={s.s_section}>
          <img src="/icon1.svg" alt="" />
          <div className={s.label44}>
            <h2>Contact with Us</h2>
            <p>Our best wheels, tires, and batteries in one place.</p>
          </div>
        </div>
      </div>

      <div className="container">
      <iframe className={s.karta} src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d47947.48315751168!2d69.24322902882187!3d41.315004575594536!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b697cf06257%3A0x50597933d3b67a47!2zODdINisyMzIsINCi0LDRiNC60LXQvdGCLCBUYXNoa2VudCwg0KPQt9Cx0LXQutC40YHRgtCw0L0!5e0!3m2!1sru!2s!4v1770546629060!5m2!1sru!2s" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>

        <div className={s.category}>
          <Link className={s.card}>
            <img className={s.vector} src="/vector431.svg" alt="" />
            <h2>Address</h2>
            <p>Tashkent, Chilanzar district, Farxod Bazaar</p>
          </Link>
          <Link className={s.card}>
            <img className={s.vector} src="/vector431.svg" alt="" />
            <h2>Phone number</h2>
            <p>+998 71 200 85 55</p>
          </Link>
          <Link className={s.card}>
            <img className={s.vector} src="/vector431.svg" alt="" />
            <h2>Mail</h2>
            <p>Info@formulaplus.uz</p>
          </Link>
        </div>
      </div>
      {/* <div className="container">
        <div className={s.s_section}>
          <img src="/icon1.svg" alt="" />
          <div className={s.label44}>
            <h2>Featured Products</h2>
            <p>Our best wheels, tires, and batteries in one place.</p>
          </div>
        </div>
        
      </div> */}
    </>
  )
}

export default Contact
