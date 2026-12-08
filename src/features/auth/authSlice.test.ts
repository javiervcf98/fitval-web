import { describe, expect, it } from "vitest";
import authReducer, { loggedIn, loggedOut } from "./authSlice";

// El slice solo guarda el token (el usuario se pide a "/me"), así que solo comprobamos el token
describe("authSlice", () => {
  it("al entrar, guarda el token", () => {
    // estado de partida (nadie dentro) + la acción loggedIn
    const state = authReducer({ token: null }, loggedIn("abc"));

    expect(state.token).toBe("abc");
  });

  it("al salir, borra el token", () => {
    // estado de partida (con sesión) + la acción loggedOut
    const state = authReducer({ token: "abc" }, loggedOut());

    expect(state.token).toBeNull();
  });
});
