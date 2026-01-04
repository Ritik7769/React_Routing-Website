import { useState } from "react";

const Contact = () => {
  const [data, setData] = useState({ name: "", email: "" });

  return (
    <section className="page">
      <h1>Contact Us</h1>
      <form className="form">
        <input
          type="text"
          placeholder="Name"
          onChange={(e) => setData({ ...data, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />
        <textarea placeholder="Message"></textarea>
        <button>Send Message</button>
      </form>
    </section>
  );
};

export default Contact;
