import React, { useState } from 'react'
import s from './Pinkod.module.css'

const Pinkod = () => {
    const [pass, setPass] = useState('')


    function login(e) {
        e.preventDefault()
        if (e.target[0].value === "temur") {
            localStorage.setItem("Admin", pass)
            window.location.href = "/admin"
        } else {
            window.location.reload()
        }
    }


    return (
        <>
            <div className="container">
                <form onSubmit={login} className={s.wrap}>
                    <img src="/logo.webp" alt="" />
                    <input value={pass} onChange={(e) => setPass(e.target.value)} type="password" required placeholder=' password' className={s.input} />
                    <button>Submit</button>
                </form>
            </div>
        </>
    )
}

export default Pinkod
