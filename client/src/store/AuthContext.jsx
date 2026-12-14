import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem("lms-session")) || null;
    } catch {
      return null;
    }
  });

  const login = (sessionData) => {
    sessionStorage.setItem("lms-session", JSON.stringify(sessionData));
    setSession(sessionData);
  };

  const logout = () => {
    sessionStorage.removeItem("lms-session");
    setSession(null);
  };

  return (
    <AuthContext.Provider value={{ user: session?.user, token: session?.token, isAuthenticated: Boolean(session?.token && session?.user), login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}