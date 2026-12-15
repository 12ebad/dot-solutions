"use client";

import { useEffect } from "react";
import { getDeviceTier } from "@/lib/device";

export default function DeviceTierClass() {
  useEffect(() => {
    if (getDeviceTier() === "low") {
      document.documentElement.classList.add("low-tier");
    }
  }, []);

  return null;
}
