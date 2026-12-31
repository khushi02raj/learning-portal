import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { GraduationCap } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted/40 p-4">
      <div className="flex items-center gap-2 font-semibold">
        <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <GraduationCap className="size-5" aria-hidden="true" />
        </span>
        MMP Learning
      </div>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>
            <h1 className="text-xl">
              {registering ? "Create your account" : "Welcome back"}
            </h1>
          </CardTitle>
          <CardDescription>
            {registering
              ? "Register as a student to start learning."
              : "Log in to continue."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form className="space-y-4" onSubmit={handleSubmit}>
            {registering && (
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  autoComplete="name"
                  minLength={2}
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                autoComplete={registering ? "new-password" : "current-password"}
                minLength={6}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>
            {!registering && (
              <div className="space-y-2">
                <Label htmlFor="portal">Log in as</Label>
                <Select value={portal} onValueChange={setPortal}>
                  <SelectTrigger id="portal" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="student">Student</SelectItem>
                    <SelectItem value="manager">Manager</SelectItem>
                    <SelectItem value="super_admin">Super admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={loading}
            >
              {loading
                ? "Please wait..."
                : registering
                  ? "Create account"
                  : "Log in"}
            </Button>
          </form>
          <p className="text-center text-sm text-muted-foreground">
            {registering ? "Already have an account?" : "New student?"}{" "}
            <Button
              type="button"
              variant="link"
              className="h-auto p-0"
              disabled={loading}
              onClick={() => {
                setRegistering(!registering);
                setError("");
              }}
            >
              {registering ? "Log in" : "Create an account"}
            </Button>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}

export default LoginPage;
