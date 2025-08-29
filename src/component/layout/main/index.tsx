"use client";

import styles from "./main.module.scss";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.MainLayout}>
      <div className={styles.Content}>{children}</div>
    </div>
  );
}
