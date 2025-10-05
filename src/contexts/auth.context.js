import { createContext } from "react";

export const AuthContext = createContext({
  user: null,
  status: "pending",
  setAuthState: () => {},
  logout: () => {},
});
