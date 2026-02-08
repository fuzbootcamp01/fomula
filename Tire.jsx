import React, { useState } from "react";
import s from "./Tire.module.css";

function Tire() {
    const images = [
        "/cet.png",
        "/et.jpg",
        "/wets.jpg",
        "/tire.webp",
    ];

    const [activeImg, setActiveImg] = useState(images[0]);
    const [open, setOpen] = useState(false);

    return (
        <>
            <div className={s.hero}>
                <div className={s.left}>
                    <div className={s.titleBox}>
                        <img src="/icon1.svg" alt="" />
                        <h1>Tires For Your Car</h1>
                    </div>
                    <p>Our best wheels, tires, and batteries in one place.</p>
                </div>

                <div className={s.right}>
                    <label>Preferred Brand</label>
                    <select>
                        <option>Formula Plus</option>
                        <option>Michelin</option>
                        <option>Pirelli</option>
                    </select>
                </div>
            </div>

            <div className={s.card1}>
                <h4>Cervo Tires - Evolux</h4>

                <div className={s.thumbs}>
                    {images.map((img, i) => (
                        <img
                            key={i}
                            src={img}
                            onClick={() => setActiveImg(img)}
                            className={activeImg === img ? s.active : ""}
                            alt=""
                        />
                    ))}
                </div>

                <div className={s.bigBox} onClick={() => setOpen(true)}>
                    <img src={activeImg} alt="" />
                </div>
            </div>

            {open && (
                <div className={s.fullscreen} onClick={() => setOpen(false)}>
                    <span className={s.close}>✕</span>
                    <img src={activeImg} alt="" />
                </div>
            )}

            <div className={s.card}>
                <div className={s.left}>
                    <h2 className={s.title}>Cervo Tires - Evrolux</h2>

                    <p className={s.subtitle}>Feel the Comfort Every Day</p>

                    <p className={s.text}>
                        CERVO EVROLUX car tires – designed to absorb minor vibrations caused by
                        imperfections in the road surface, reduce noise and provide excellent
                        traction.
                    </p>

                    <p className={s.text}>
                        Specifically engineered for the roads of Uzbekistan.
                    </p>
                </div>

                <div className={s.right}>
                    {[
                        "Dry",
                        "Wet",
                        "Snow",
                        "Noise",
                        "Treadwear",
                    ].map((item, i) => (
                        <div key={i} className={s.row}>
                            <span>{item}</span>

                            <div className={s.bar}>
                                <div className={s.fill} />
                            </div>

                            <span className={s.value}>3.9</span>
                        </div>
                    ))}

                    <div className={s.info}>
                        <div>
                            <span className={s.label}>Size</span>
                            <p>R14 – R24</p>
                        </div>

                        <div>
                            <span className={s.label}>Speed</span>
                            <p>180 km/h</p>
                        </div>

                        <div>
                            <span className={s.label}>Type</span>
                            <p>🚗 🚙 🚐</p>
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
}

export default Tire;
