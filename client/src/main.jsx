import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { store } from "./store/store";
import { authActions } from "./store/auth/slice";
import { authApi } from "./store/services/authApi";

const root = createRoot(document.getElementById("root"));

async function restoreSession() {
  root.render(
    <p
      role="status"
      className="flex min-h-svh items-center justify-center text-sm text-muted-foreground"
    >
      Loading...
    </p>,
  );

  const refreshRequest = store.dispatch(
    authApi.endpoints.refreshSession.initiate(),
  );

  try {
    const data = await refreshRequest.unwrap();
    store.dispatch(
      authActions.setSession({
        user: data.user,
        token: data.token,
      }),
    );
  } catch (error) {
    if (error?.status !== 401) {
      console.error("Could not restore session:", error);
    }
    store.dispatch(authActions.logout());
  } finally {
    refreshRequest.reset();
    root.render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  }
}

restoreSession();
