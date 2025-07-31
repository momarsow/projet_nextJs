import Link from "next/link";
import styles from "../styles/Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <Link href="/">Accueil</Link>
      <Link href="/about">A propos</Link>
      <Link href="/projects">Projets</Link>
      <Link href="/contact">Contact</Link>
    </nav>
  );
}
