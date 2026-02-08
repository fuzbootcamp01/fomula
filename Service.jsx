import React, { useEffect, useState } from 'react'
import s from "./Service.module.css"
import { services } from '../../db/data'

const Service = () => {
  const [filteredWheels, setFilteredWheels] = useState([])
  const [material, setMaterial] = useState('Batteries')

  useEffect(() => {
    if (material === 'Batteries') {
    
      const filtered = services.filter(el => el.id === 1)
      setFilteredWheels(filtered)
    } else if (material === 'Tires') {
      const filtered = services.filter(el => el.name === 'Tires')
      setFilteredWheels(filtered)
    } else if (material === 'Wheels') {
      const filtered = services.filter(el => el.name === 'Wheels')
      setFilteredWheels(filtered)
    }
  }, [material])

  return (
    <>
      <div className="container">
        <div className={s.s_section}>
          <div>
            <img src="/icon1.svg" alt="" />
            <h2>Warranties for Our Products</h2>
            <p>
              This warranty document outlines the terms and conditions of the one-year warranty provided <br />
              for our products manufactured by FormulaPlus.
            </p>
          </div>
           <div className={s.filter}>
          <button
            className={material === 'Batteries' ? s.active : ''}
            onClick={() => setMaterial('Batteries')}
          >
            Batteries
          </button>

          <button
            className={material === 'Tires' ? s.active : ''}
            onClick={() => setMaterial('Tires')}
          >
            Tires
          </button>

          <button
            className={material === 'Wheels' ? s.active : ''}
            onClick={() => setMaterial('Wheels')}
          >
            Wheels
          </button>
        </div>
        </div>

       
       
      </div>

      <div className="container">
        <div className={s.wrap}>
          <div>
            {filteredWheels?.map((item) => (
              <div key={item.id} style={{ marginBottom: "40px" }}>
                {item.title && <h2>{item.title}</h2>}
                <div
                  dangerouslySetInnerHTML={{ __html: item.text }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default Service
