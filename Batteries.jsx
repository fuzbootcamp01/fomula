import React from 'react'
import s from "./Batteries.module.css"
import { FaCar } from "react-icons/fa";
import { FaMotorcycle } from "react-icons/fa6";
import { FaTruck } from "react-icons/fa";
import { FaBell } from "react-icons/fa";
import { MdIso } from "react-icons/md";


const Batteries = () => {
  return (
    <>
      <div className="container">
        <div className={s.obwiy}>
            <div className={s.s_section}>
            <img src="/icon1.svg" alt="" />
            <div className={s.label44}>
              <h2>Batteries For Your Car</h2>
              <p>Our best wheels, tires, and batteries in one place.</p>
            </div>
          </div>

          <span>
            <div className={s.main}>
              <label>Preferred Brand</label>
              <select>
                <option>Formula Plus</option>
                <option>Michelin</option>
                <option>Pirelli</option>
              </select>
            </div>
            <div className={s.main}>
              <label>Available of Batteries</label>
              <select>
                <option>40AH</option>
                <option>60AH</option>
                <option>90AH</option>
              </select>
            </div>
          </span>

        </div>
      </div>
      <div className="container">
        <div className={s.wrap}>

          <h3>Cervo Tires - Evrolux</h3> <br />
          <div className={s.card44}>
            <img src="/batteries.png" alt="" />
            <img src="/batteries.png" alt="" />
          </div>
        </div>
      </div>
      <div className={s.wrapper}>
        <div className={s.container}>

          <div className={s.left}>
            <h1>Cervo Accumulators</h1>
            <h4>Feel the Comfort Every Day</h4>

            <p>
              CERVO BATTERIES are specially designed to efficiently meet the power
              supply demands of equipment and engines across a wide range of car
              makes and models. These high-performance batteries ensure stable
              and reliable operation even under the most demanding conditions.
            </p>

            <p>
              Thanks to advanced technologies and specially formulated chemical
              compositions, CERVO BATTERIES are known for their long service life,
              resistance to deep discharge, and high starting power.
            </p>
          </div>


          <div className={s.right}>
            <div className={s.spec}>
              <div className={s.icons}>
                <FaBell />
              </div>
              <div>
                <p>Power</p>
                <h3>40AH</h3>
              </div>
            </div>

            <div className={s.spec}>
              <div className={s.icons}>
                <MdIso />
              </div>
              <div>
                <p>ISO</p>
                <h3>9001</h3>
              </div>
            </div>

            <div className={s.spec}>

              <div>
                <p>Type</p>
                <div className={s.icons}>
                  <FaCar />
                  <FaTruck />
                  <FaMotorcycle />

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default Batteries
