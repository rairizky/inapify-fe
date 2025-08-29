"use client";

import { Shared } from "@/component";
import styles from "./main.module.scss";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.MainLayout}>
      {/* navbar */}
      <Shared.Navbar />

      {/* content */}
      <div className={styles.Content}>{children}</div>

      {/* footer */}
      <Shared.Footer />
    </div>
  );
}
