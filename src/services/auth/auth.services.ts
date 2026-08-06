import { loginDto, refreshLoginDto } from "../../models/authDto";
import { apiConfigAuth } from "../config-api-auth";
import { localSession } from "../config-local-session";

export const authService = {

    async login(loginDTO: loginDto){
        const response = await apiConfigAuth.post('/auth/login', loginDTO);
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