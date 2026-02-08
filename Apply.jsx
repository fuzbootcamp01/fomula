import React, { useState } from "react";
import s from "./Apply.module.css";

const Apply = () => {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    lastName: "",
    firstName: "",
    middleName: "",
    city: "",
    state: "",
    address: "",
    company: "",
    phone: "",
    email: "",
    comment: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendToTelegram = async () => {
    const BOT_TOKEN = "8540424557:AAG6y78zEneJyJ-aM7w4kGObd1fsIJ8QphI";
    const CHAT_ID = "8268018160";

    const text = `
📝 New Application
Last name: ${form.lastName}
First name: ${form.firstName}
Middle name: ${form.middleName}
City: ${form.city}
State: ${form.state}
Address: ${form.address}
Company: ${form.company}
Phone: ${form.phone}
Email: ${form.email}
Comment: ${form.comment}
    `;

    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text,
      }),
    });

    setOpen(false);
    alert("✅ Zayavka yuborildi");
  };

  return (
    <>
      <button className={s.openBtn} onClick={() => setOpen(true)}>
        Apply Now <img src="/check.svg" alt="" />
      </button>

      {open && (
        <div className={s.overlay}>
          <div className={s.modal}>
            <div className={s.header}>
              <h2>Application</h2>
              <button className={s.close} onClick={() => setOpen(false)}>✕</button>
            </div>

            <div className={s.grid}>
              <input name="lastName" placeholder="Last name" onChange={handleChange} />
              <input name="firstName" placeholder="First name" onChange={handleChange} />
              <input name="middleName" placeholder="Middle name" onChange={handleChange} />

              <input name="city" placeholder="City" onChange={handleChange} />
              <input name="state" placeholder="State" onChange={handleChange} />
              <input name="address" placeholder="Address" onChange={handleChange} />

              <input name="company" placeholder="Company" onChange={handleChange} />
              <input name="phone" placeholder="Phone number" onChange={handleChange} />
              <input name="email" placeholder="Email address" onChange={handleChange} />
            </div>

            <textarea
              className={s.textarea}
              name="comment"
              placeholder="Comments"
              onChange={handleChange}
            />

            <button className={s.applyBtn} onClick={sendToTelegram}>
              APPLY <span>✔</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Apply;
