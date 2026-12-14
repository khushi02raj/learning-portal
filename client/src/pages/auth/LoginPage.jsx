import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { authActions } from "../../store/auth/slice";

function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [portal, setPortal] = useState("student");
  const [registering, setRegistering] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`/api/v1/auth/${registering ? "register/student" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registering ? { name, email, password } : { email, password, portal }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Authentication failed");
      dispatch(authActions.setSession({ user: data.user, token: data.token }));
      navigate(location.state?.from?.pathname || "/", { replace: true });
    } catch (err) {
      setError(err.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <div className="login-card">
        <h1>MMP Unified Portal</h1>
        <div className="login-actions">
          <form onSubmit={handleSubmit}>
            {registering && <input type="text" placeholder="Name" aria-label="Name" minLength={2} required value={name} onChange={(event) => setName(event.target.value)} />}
            <input type="email" placeholder="Email" aria-label="Email" required value={email} onChange={(event) => setEmail(event.target.value)} />
            <input type="password" placeholder="Password" aria-label="Password" minLength={6} required value={password} onChange={(event) => setPassword(event.target.value)} />
            {!registering && <select aria-label="Portal" value={portal} onChange={(event) => setPortal(event.target.value)}>
              <option value="student">Student</option>
              <option value="manager">Manager</option>
              <option value="super_admin">Super admin</option>
            </select>}
            {error && <p role="alert">{error}</p>}
            <button type="submit" disabled={loading}>{loading ? "Please wait..." : registering ? "Register" : "Login"}</button>
            <button type="button" disabled={loading} onClick={() => { setRegistering(!registering); setError(""); }}>
              {registering ? "Back to login" : "Register as student"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

export default LoginPage;
