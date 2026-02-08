import React, { useEffect, useState } from 'react'
import s from "./Wheels.module.css"
import axios from 'axios'

const Wheels = () => {
  const [wheels, setWheels] = useState([])
  const [filteredWheels, setFilteredWheels] = useState([])
  const [material, setMaterial] = useState('All')
  const [activeWheel, setActiveWheel] = useState(null) 
  useEffect(() => {
    axios.get('http://localhost:7777/wheels')
      .then(res => {
        setWheels(res.data)
        setFilteredWheels(res.data)
      })
      .catch(err => alert(err))
  }, [])

  useEffect(() => {
    if (material === 'All') {
      setFilteredWheels(wheels)
    } else {
      const filtered = wheels.filter(
        el => el.material === material
      )
      setFilteredWheels(filtered)
    }
  }, [material, wheels])

  return (
    <>
      <div className="container">
        <div className={s.s_section}>
          <span>
            <img src="/icon1.svg" alt="" />
            <div>
              <h2>Featured Products</h2>
              <p>Our best wheels, tires, and batteries in one place</p>
            </div>
          </span>

          <div className={s.filter}>
            <button
              className={material === 'All' ? s.active : ''}
              onClick={() => setMaterial('All')}
            >
              All
            </button>

            <button
              className={material === 'Aluminum' ? s.active : ''}
              onClick={() => setMaterial('Aluminum')}
            >
              Aluminum
            </button>

            <button
              className={material === 'Forged' ? s.active : ''}
              onClick={() => setMaterial('Forged')}
            >
              Forged
            </button>
          </div>
        </div>
      </div>

      <div className="container">
        <div className={s.wrap}>
          {filteredWheels.map(el => (
            <div
              className={s.card}
              key={el.id}
              onClick={() => setActiveWheel(el)} 
            >
              <div className={s.imgBox}>
                <img src={el.image} alt={el.name} />
              </div>
              <h3>{el.name}</h3>
              <span>
                {el.sizes.map(size => (
                  <p key={size}>{size}</p>
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>

    
      {activeWheel && (
        <div className={s.modal} onClick={() => setActiveWheel(null)}>
          <div
            className={s.modalCard}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={s.close}
              onClick={() => setActiveWheel(null)}
            >
              ✕
            </button>

            <img src={activeWheel.image} alt={activeWheel.name} />
            <h3>{activeWheel.name}</h3>
            <p>{activeWheel.sizes.join(', ')}</p>
          </div>
        </div>
      )}
    </>
  )
}

export default Wheels
