import { HomeBody } from "@/components/HomeBody";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={`canvas ${styles.surface}`}>
      <HomeBody />
    </main>
  );
}