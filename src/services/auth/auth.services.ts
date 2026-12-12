import {
    confirmPasswordDto,
    loginDto,
    refreshLoginDto,
    requiresPasswordChange,
} from "../../models/authDto";
import { apiConfigAuth } from "../config-api-auth";
import { localSession } from "../config-local-session";

export const authService = {

    async login(loginDTO: loginDto){
        const response = await apiConfigAuth.post('/auth/login', loginDTO);
        // When a password change is required the payload is a challenge
        // (userName + session), not a session — do not persist it.
        if (!requiresPasswordChange(response.data?.data)) {
            localSession.saveSession(response.data.data);
        }
        return response;
    },

    async confirmPassword(confirmDTO: confirmPasswordDto){
        const response = await apiConfigAuth.post('/auth/confirm-password', confirmDTO);
        localSession.saveSession(response.data.data);
        return response;
    },

    async refreshLogin(refreshDto: refreshLoginDto){
        const response = await apiConfigAuth.post('/auth/refresh', refreshDto);
        localSession.saveSession(response.data.data);
        return response;
    },

    async logOut(token:string){
        try {
            await apiConfigAuth.post('/auth/logout', {}, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
        } finally {
            localSession.clearSession();
        }
    }
}
