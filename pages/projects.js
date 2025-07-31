import Navbar from "../components/Navbar";

export default function Projects() {
  return (
    <>
      <Navbar />
      <main style={{ padding: "2rem" }}>
        <h2>Projets</h2>
        <ul>
          <li>Application MERN de gestion de tâches</li>
          <li>Site de films en React</li>
          <li>Portfolio personnel en Next.js</li>
        </ul>
      </main>
    </>
  );
}
