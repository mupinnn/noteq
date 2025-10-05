import { RiEarthLine, RiSunLine, RiLogoutBoxLine } from "react-icons/ri";
import { Button } from "./ui/button";
import { useAuth } from "../hooks/use-auth";

export function AppBar() {
  const { user, logout } = useAuth();

  return (
    <header className="bg-amber-600 brutalism-border p-4 flex flex-wrap items-center justify-between gap-4">
      <h1 className="font-sans text-2xl  font-bold">
        NoteQ {user ? `(${user.name})` : null}
      </h1>

      <div className="flex items-center gap-4">
        <Button variant="secondary">
          <span className="sr-only">Change language to Bahasa Indonesia</span>
          <RiEarthLine />
          (EN)
        </Button>
        <Button variant="secondary">
          <span className="sr-only">Change theme to dark</span>
          <RiSunLine />
        </Button>
        {user && (
          <Button variant="secondary" onClick={logout}>
            <span className="sr-only">Logout</span>
            <RiLogoutBoxLine />
          </Button>
        )}
      </div>
    </header>
  );
}
