import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useLazyGetMeQuery } from "../../app/api";
import { useAppDispatch } from "../../app/hooks";
import { loggedIn } from "./authSlice";
import { login } from "./authService";

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [getMe] = useLazyGetMeQuery();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // que el formulario no recargue la página
    setError(null);

    // Sin correo o sin contraseña, ni siquiera llamamos a la API
    if (!email || !password) {
      setError("Escribe el correo y la contraseña.");
      return;
    }

    setLoading(true);
    try {
      const token = await login(email, password);
      dispatch(loggedIn(token));

      // El login solo da el token: el usuario se pide a "/me"
      const user = await getMe(token).unwrap();
      navigate(user.role === "staff" ? "/staff" : "/classes");
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se ha podido entrar.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Entrar</h1>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <label htmlFor="email">Correo</label>
      <input
        id="email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <label htmlFor="password">Contraseña</label>
      <input
        id="password"
        type="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      <button type="submit" disabled={loading}>
        {loading ? "Entrando..." : "Entrar"}
      </button>
      <p>
        ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
      </p>
    </form>
  );
}
