"use client";

import { startTransition, type FormEvent } from "react";

/** Submits to an action without React's habit of emptying the form afterwards, so nothing typed is lost to an error. */
export const keepForm = (run: (form: FormData) => void) => (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget, (event.nativeEvent as SubmitEvent).submitter);
  startTransition(() => run(form));
};
