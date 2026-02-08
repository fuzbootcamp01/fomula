import React, { useEffect, useState } from 'react'
import axios from 'axios'
import s from "./Admin.module.css"


const Admin = () => {
    const [wheels, setWheels] = useState([])

    const [form, setForm] = useState({
        name: "",
        image: "",
        sizes: "",
        material: ""
    })


    function logout() {
        localStorage.removeItem("Admin")
        window.location.reload()
    }

    function deleteFunc(id) {
        axios.delete(`http://localhost:7777/wheels/${id}`)
            .then(() => window.location.reload())
            .catch((err) => alert(err))
    }

    useEffect(() => {
        axios.get('http://localhost:7777/wheels')
            .then(res => setWheels(res.data))
    }, [])

    useEffect(() => {
        if (!localStorage.getItem("Admin")) {
            window.location.href = "/"
        }
    }, [])


    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }


    const createWheel = async () => {
        if (!form.name || !form.image || !form.sizes) {
            alert("Hamma maydonlarni toldir ❌")
            return
        }

        const newWheel = {
            name: form.name,
            image: form.image,
            sizes: form.sizes.split(",").map(s => s.trim()), // R17,R18,R19
            material: form.material
        }

        try {
            const res = await axios.post(
                "http://localhost:7777/wheels",
                newWheel
            )

            setWheels(prev => [...prev, res.data])

            setForm({
                name: "",
                image: "",
                sizes: "",
                material: ""
            })

            alert("Wheel qo‘shildi ✅")
        } catch (err) {
            console.log(err)
            alert("Xatolik ❌")
        }
    }

    return (
        <div className="container">


            <div className={s.form}>
                <input
                    type="text"
                    placeholder="Name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    placeholder="Image URL"
                    name="image"
                    value={form.image}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    placeholder="Sizes (R17,R18,R19)"
                    name="sizes"
                    value={form.sizes}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    placeholder="Material"
                    name="material"
                    value={form.material}
                    onChange={handleChange}
                />

                <button onClick={createWheel}>
                    Create Wheel
                </button>
            </div>

            <div className={s.wrap}>
                {wheels.map(el => (
                    <div className={s.card} key={el.id}>
                        <img src={el.image} alt={el.name} />
                        <h3>{el.name}</h3>
                        <p>{el.material}</p>

                        <div className={s.sizes}>
                            {el?.sizes.map(size => (
                                <span key={size}>{size} </span>
                            ))}
                        </div>

                        <button onClick={() => deleteFunc(el?.id)}>Delete car❌</button>
                    </div>
                ))}
                <button className={s.logoutBtn} onClick={logout}>
                    Logout
                </button>
            </div>


        </div>
    )
}

export default Admin
