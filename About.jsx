import React from 'react'
import s from './About.module.css'

const About = () => {
  return (
    <>

      <div className="container">
        <section className={s.about}>
          <div className={s.wrap}>

            <div className={s.left}>
              <h2 className={s.title}>
                <img className={s.icon} src="/icon1.svg" alt="" />
                About us
              </h2>

              <p className={s.text}>
                Formulaplus is a brand with over 22 years of experience in the automotive industry.
                In 2023, we launched the FormulaPlus trademark to unify our expertise under one name
                and offer customers a trusted source for high-quality wheels, tires, and batteries.
                In 2024, our brand and logo were officially patented internationally.
              </p>

              <p className={s.text}>
                In 2025, we went online to make our products more accessible — and now, Formulaplus
                is actively seeking international partners for collaboration.
              </p>

              <div className={s.stats}>
                <div className={s.card}>
                  <h3>200+</h3>
                  <p>Happy Customers</p>
                </div>
                <div className={s.card}>
                  <h3>10k+</h3>
                  <p>Properties For Clients</p>
                </div>
                <div className={s.card}>
                  <h3>16+</h3>
                  <p>Years of Experience</p>
                </div>
              </div>
            </div>

            <div className={s.right}>
              <img src="/car.webp" alt="Formula Plus Car" />
            </div>

          </div>
        </section>
      </div>
      <div className="container">
        <section className={s.timeline}>
          <div className={s.tWrap}>
            <div className={s.tLeft}>
              <img src="/car.webp" alt="FormulaPlus Car" />
            </div>
            <div className={s.tRight}>
              <h3 className={s.tTitle}>In 2015 Formulaplus</h3>
              <p className={s.tText}>
                In 2015 we went online to make our products more accessible — and now
                FormulaPlus is actively seeking international partners for collaboration
                and global distribution.
              </p>
            </div>
          </div>
        </section>

      </div>


      <div className="container">
        <section className={s.timeline}>
          <div className={s.tWrap}>
            <div className={s.tLeft}>
              <img src="/car.webp" alt="FormulaPlus Car" />
            </div>
            <div className={s.tRight}>
              <h3 className={s.tTitle}>In 2017 Formulaplus</h3>
              <p className={s.tText}>
                In 2017 we expanded our production and confirmed our leadership in the market, offering premium quality products and solutions for clients worldwide.
              </p>
            </div>

          </div>
        </section>

      </div>
      <div className="container">
        <section className={s.timeline}>
          <div className={s.tWrap}>
            <div className={s.tLeft}>
              <img src="/car.webp" alt="FormulaPlus Car" />
            </div>
            <div className={s.tRight}>
              <h3 className={s.tTitle}>In 2020 Formulaplus</h3>
              <p className={s.tText}>
                In 2020 we entered new markets and built long-term partnerships around the world, reinforcing our reputation for excellence and trust.
              </p>
            </div>

          </div>
        </section>

      </div>
                  <div className="container">
                      <div className={s.s_section}>
                          <img src="/icon1.svg" alt="" />
                          <div>
                              <h2>Warranties for Our Products</h2>
                              <p>This warranty document outlines the terms and conditions of the one-year warranty provided <br /> for our products manufactured by FormulaPlus.</p>
                          </div>
                      </div>
                  </div>


    </>
  )
}

export default About
