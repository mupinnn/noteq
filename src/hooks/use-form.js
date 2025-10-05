import { useState } from "react";

export function useForm(initialState = {}) {
  const [form, set] = useState(initialState);

  function setForm(e) {
    set({ ...form, [e.target.name]: e.target.value });
  }

  return { form, setForm };
}
