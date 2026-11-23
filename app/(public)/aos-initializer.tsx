"use client";

import { useEffect } from "react";

let aosInitialized = false;

export default function AosInitializer() {
  useEffect(() => {
    let active = true;

    void import("aos")
      .then(({ default: AOS }) => {
        if (!active) {
          return;
        }

        if (aosInitialized) {
          AOS.refreshHard();
          return;
        }

        AOS.init({
          duration: 700,
          easing: "ease-out",
          once: true,
          offset: 100,
        });
        aosInitialized = true;
      })
      .catch((error: unknown) => {
        console.error("No se pudo inicializar AOS.", error);
      });

    return () => {
      active = false;
    };
  }, []);

  return null;
}
