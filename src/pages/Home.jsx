import { useEffect, useState } from "react";

const Home = () => {
  const [users, setUsers] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setUsers((prev) => prev + 5);
    }, 500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="page hero">
      <h1>We Build Digital Solutions</h1>
      <p>Modern websites & applications for businesses</p>
      <h3>Happy Clients: {users}+</h3>
      <button>Get Started</button>
    </section>
  );
};

export default Home;
