import React, { useState } from "react";
import { Button } from "./ui/button";

const MAX_TITLE_LENGTH = 50;

export function NoteForm({ addNote }) {
  const [form, setForm] = useState({
    title: "",
    body: "",
  });

  function handleFormChange(event, key) {
    const value = event.target.value;

    if (key === "title") {
      if (value.length <= MAX_TITLE_LENGTH) {
        setForm((prev) => ({
          ...prev,
          title: value,
        }));
      }
      return;
    }

    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    addNote(form);
  }

  return (
    <form className="flex flex-col gap-4 mb-4" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-1">
        <span className="self-end">
          {form.title.length}/{MAX_TITLE_LENGTH}
        </span>
        <input
          required
          name="note-title"
          type="text"
          placeholder="Judul catatan"
          value={form.title}
          onChange={(e) => handleFormChange(e, "title")}
        />
      </div>
      <textarea
        name="note-body"
        rows={5}
        placeholder="Isi catatan"
        value={form.body}
        onChange={(e) => handleFormChange(e, "body")}
      />
      <Button type="submit">Simpan</Button>
    </form>
  );
}
