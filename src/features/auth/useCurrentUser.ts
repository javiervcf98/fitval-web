import { skipToken } from "@reduxjs/toolkit/query";
import { useGetMeQuery } from "../../app/api";
import { useAppSelector } from "../../app/hooks";

// ¿Quién soy? Lee el token del store y pide el usuario a "/me".
// Sin token no hace ninguna petición (skipToken)
export function useCurrentUser() {
  const token = useAppSelector((state) => state.auth.token);
  const { data: user, isLoading } = useGetMeQuery(token ?? skipToken);

  return { user: token ? user : undefined, isLoading };
}
