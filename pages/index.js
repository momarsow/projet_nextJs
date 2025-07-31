import Head from "next/head";
import Navbar from "../components/Navbar";
import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <>
      <Head>
        <title>Momar Sow | Portfolio</title>
      </Head>
      <Navbar />
      <main className={styles.main}>
        <h1>Salut, moi c’est Momar Sow</h1>
        <p>Ingénieur logiciel passionné, MERN stack & plus encore.</p>
      </main>
    </>
  );
}
