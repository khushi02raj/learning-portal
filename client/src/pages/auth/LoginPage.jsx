import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { authActions } from "../../store/auth/slice";
import { useLogin, useRegisterStudent } from "../../store/services/authApi";

function LoginPage() {
  const dispatch = useDispatch();
  const [loginRequest] = useLogin();
  const [registerStudentRequest] = useRegisterStudent();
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
      const session = registering
        ? await registerStudentRequest({ name, email, password }).unwrap()
        : await loginRequest({ email, password, portal }).unwrap();

      dispatch(
        authActions.setSession({ user: session.user, token: session.token }),
      );
      navigate(location.state?.from?.pathname || "/", { replace: true });
    } catch (err) {
      setError(err?.data?.message || "Authentication failed");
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
            {registering && (
              <input
                type="text"
                placeholder="Name"
                aria-label="Name"
                minLength={2}
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            )}
            <input
              type="email"
              placeholder="Email"
              aria-label="Email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              aria-label="Password"
              minLength={6}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            {!registering && (
              <select
                aria-label="Portal"
                value={portal}
                onChange={(event) => setPortal(event.target.value)}
              >
                <option value="student">Student</option>
                <option value="manager">Manager</option>
                <option value="super_admin">Super admin</option>
              </select>
            )}
            {error && <p role="alert">{error}</p>}
            <button type="submit" disabled={loading}>
              {loading ? "Please wait..." : registering ? "Register" : "Login"}
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => {
                setRegistering(!registering);
                setError("");
              }}
            >
              {registering ? "Back to login" : "Register as student"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

export default LoginPage;
