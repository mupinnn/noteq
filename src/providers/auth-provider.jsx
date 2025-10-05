import { useState, useEffect } from "react";
import { RiLoaderLine } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/auth.context";
import { getUserLogged, removeAccessToken } from "../libs/api.lib";

export function AuthProvider({ children }) {
  const [state, setAuthState] = useState({
    user: null,
    status: "pending",
  });
  const navigate = useNavigate();

  useEffect(() => {
    getUserLogged().then((res) => {
      setAuthState({ status: "success", user: res.data });
    });
  }, []);

  function logout() {
    removeAccessToken();
    setAuthState((p) => ({ ...p, user: null }));
  }

  if (state.status === "pending") {
    return (
      <div className="h-svh p-4 flex items-center justify-center">
        <RiLoaderLine className="size-20 animate-spin text-amber-500" />
      </div>
    );
  }

  return (
    <AuthContext value={{ ...state, setAuthState, logout }}>
      {children}
    </AuthContext>
  );
}
