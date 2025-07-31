import Navbar from "../components/Navbar";

export default function About() {
  return (
    <>
      <Navbar />
      <main style={{ padding: "2rem" }}>
        <h2>À propos</h2>
        <p>
          Je suis un développeur passionné par la création d applications
          modernes avec JavaScript, Node.js, React et MongoDB. Je poursuis un
          parcours ambitieux avec plusieurs masters en informatique.
        </p>
      </main>
    </>
  );
}
