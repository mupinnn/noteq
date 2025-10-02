import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HomePage } from "./pages/home.page";
import { NoteDetailPage } from "./pages/note-detail.page";
import { NotFoundPage } from "./pages/not-found.page";

export function App() {
  return (
    <BrowserRouter>
      <main className="p-4 container mx-auto flex flex-col gap-8">
        <header className="bg-amber-600 brutalism-border p-2 max-w-3xl mx-auto w-full">
          <h1 className="font-sans text-2xl text-center font-bold">NoteQ</h1>
        </header>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/note/:noteId" element={<NoteDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
