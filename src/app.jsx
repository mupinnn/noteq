import { BrowserRouter, Routes, Route } from "react-router-dom";

import { HomePage } from "./pages/home.page";
import { NoteDetailPage } from "./pages/note-detail.page";
import { NotFoundPage } from "./pages/not-found.page";
import { ArchivePage } from "./pages/archive.page";
import { AppBar } from "./components/app-bar";
import { NavLinkButton } from "./components/ui/nav-link-button";

export function App() {
  return (
    <BrowserRouter>
      <main className="p-4 container mx-auto flex flex-col gap-8">
        <AppBar />

        <nav className="flex items-center gap-4">
          <NavLinkButton to="/">Catatan Aktif</NavLinkButton>
          <NavLinkButton to="/archive">Arsip</NavLinkButton>
        </nav>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/archive" element={<ArchivePage />} />
          <Route path="/note/:noteId" element={<NoteDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
