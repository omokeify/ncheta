"use client";

import { useEffect } from "react";
import { rememberSource } from "./WaitlistForm";

export function SourceCapture() {
  useEffect(rememberSource, []);
  return null;
}
