import React from 'react'
import s from './Home.module.css'
import Header from '../../components/Header/Header'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <>
      <Header />

      <section>
        <div className="container">
          <div className={s.s_section}>
            <img src="/icon1.svg" alt="" />
            <div>
              <h2>Warranties for Our Products</h2>
              <p>Find detailed warranty information for all our products in one place.</p>
            </div>
          </div>

          <div className={s.wrap}>
            <Link to="#" className={s.card1}>
              <h3>Drive with Confidence</h3>
              <p>Our wheel warranty ensures strength, style, and safety for years to come.</p>
              <button>Read more</button>
            </Link>

            <Link to="#" className={s.card1}>
              <h3>Wheels Built to Last</h3>
              <p>From daily drives to long journeys, our tire warranty keeps you moving without worry.</p>
              <button>Read more</button>
            </Link>

            <Link to="#" className={s.card1}>
              <h3>Power You Can Trust</h3>
              <p>Our battery warranty guarantees reliable starts and lasting performance.</p>
              <button>Read more</button>
            </Link>
          </div>
        </div>
      </section>


      <section>
        <div className="container">
          <div className={s.s_section}>
            <img src="/icon1.svg" alt="" />
            <div>
              <h2>What Our Clients Say</h2>
              <p>
                Read the success stories and heartfelt testimonials from our valued clients.
                Discover why they chose Formula Plus for their cars.
              </p>
            </div>
          </div>

          <div className={s.wrap}>
            <div className={s.card1}>
              <p>
                "I recently bought a set of wheels and tires from Formula Plus, and I am beyond impressed!"
              </p>
              <img src="/hero.svg" alt="" />
              <h3>John Mans</h3>
              <h5>USA, Nevada</h5>
            </div>

            <div className={s.card1}>
              <p>
                "The customer service was top-notch, and they helped me find the perfect battery."
              </p>
              <img src="/hero2.svg" alt="" />
              <h3>Emelie Thomson</h3>
              <h5>Uzbekistan, Tashkent</h5>
            </div>

            <div className={s.card1}>
              <p>
                "Fast shipping and the products were exactly as described."
              </p>
              <img src="/hero.svg" alt="" />
              <h3>John Mans</h3>
              <h5>USA, Nevada</h5>
            </div>
          </div>
        </div>
      </section>
      
    </>
  )
}

export default Home
