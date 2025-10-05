import { Routes, Route } from "react-router-dom";

import { HomePage } from "./pages/home.page";
import { NoteDetailPage } from "./pages/note-detail.page";
import { NotFoundPage } from "./pages/not-found.page";
import { ArchivePage } from "./pages/archive.page";
import { LoginPage } from "./pages/login.page";
import { RegisterPage } from "./pages/register.page";

import { AppBar } from "./components/app-bar";
import { NavLinkButton } from "./components/ui/nav-link-button";
import { useAuth } from "./hooks/use-auth";

export function App() {
  const { user } = useAuth();

  return (
    <main className="p-4 container mx-auto flex flex-col gap-8">
      <AppBar />

      {user ? (
        <>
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
        </>
      ) : (
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      )}
    </main>
  );
}
