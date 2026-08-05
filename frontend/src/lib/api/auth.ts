import api from "./client";
import type {
    LoginRequest,
    RegisterRequest,
    AuthResponse,
} from "$lib/types/auth";

export const authApi = {

    login(data: LoginRequest) {
        return api.post<AuthResponse>("/auth/login", data);
    },

    register(data: RegisterRequest) {
        return api.post<AuthResponse>("/auth/register", data);
    },

    logout() {
        return api.post("/auth/logout");
    },

    me() {
        return api.get<AuthResponse>("/auth/me");
    }

};