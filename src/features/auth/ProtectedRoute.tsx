import { Navigate, Outlet } from "react-router";
import { Loading } from "../../components/ui/Loading";
import { useCurrentUser } from "./useCurrentUser";

type ProtectedRouteProps = {
  role: "member" | "staff";
};

// Envuelve rutas: solo deja pasar si hay sesión y el usuario tiene ese rol
export function ProtectedRoute({ role }: ProtectedRouteProps) {
  const { user, isLoading } = useCurrentUser();

  // Hay token, pero todavía no sabemos quién es: esperamos a "/me"
  if (isLoading) {
    return <Loading text="Comprobando la sesión..." />;
  }

  // Sin sesión: a entrar
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Con sesión, pero sin el rol: al inicio
  if (user.role !== role) {
    return <Navigate to="/" replace />;
  }

  // Todo bien: pinta la ruta hija (por ejemplo, StaffPage)
  return <Outlet />;
}
