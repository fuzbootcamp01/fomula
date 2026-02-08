import { useEffect, useState } from "react";
import s from "./Header.module.css";
import { Link } from "react-router-dom";

const Header = () => {
  const [customers, setCustomers] = useState(0);
  const [products, setProducts] = useState(0);
  const [years, setYears] = useState(0);

  useEffect(() => {
    fastCounter(10000, setCustomers, 200);
    fastCounter(3000, setProducts, 60);
    fastCounter(24, setYears, 1);
  }, []);

  function fastCounter(target, setter, step) {
    let value = 0;

    const interval = setInterval(() => {
      value += step;

      if (value >= target) {
        setter(target);
        clearInterval(interval);
      } else {
        setter(value);
      }
    }, 20); 
  }

  return (
    <>
      <header className={s.hea}>
        <div className={s.overlay}></div>

        <div className="container">
          <div className={s.h_wrap}>

            <div className={s.left}>
              <h1>
                Upgrade Your Car <br />
                with <span>Formula Plus</span>
              </h1>

              <p>
                Modern car accessories for comfort, reliability and confidence on
                the road. Everything your car needs is already here.
              </p>

              <button>
                Apply Now <img src="/check.svg" alt="" />
              </button>

              <div className={s.numbers}>
                <div>
                  <h2>{customers.toLocaleString()}+</h2>
                  <p>Happy Customers</p>
                </div>
                <div>
                  <h2>{products.toLocaleString()}+</h2>
                  <p>Products</p>
                </div>
                <div>
                  <h2>{years}+</h2>
                  <p>Years of Experience</p>
                </div>
              </div>
            </div>

            <div className={s.right}>
              <img src="/tires.webp" alt="" />
            </div>

          </div>
        </div>
      </header>
      <div className={s.category}>
        <Link className={s.card}>
          <img className={s.vector} src="/vector431.svg" alt="" />
          <img src="/icon.svg" alt="" />
          <p>Tires For Your Car</p>
        </Link>
        <Link className={s.card}>
          <img className={s.vector} src="/vector431.svg" alt="" />
          <img src="/icon2.svg" alt="" />
          <p>Wheels Finder</p>
        </Link>
        <Link className={s.card}>
          <img className={s.vector} src="/vector431.svg" alt="" />
          <img src="/icon3.svg" alt="" />
          <p>High-Power Batteries</p>
        </Link>
        <Link className={s.card}>
          <img className={s.vector} src="/vector431.svg" alt="" />
          <img src="/icon4.svg" alt="" />
          <p>Warranty & Service</p>
        </Link>
      </div>



    </>

  )
}

export default Header;
