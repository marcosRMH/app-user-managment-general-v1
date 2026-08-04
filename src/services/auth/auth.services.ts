import { loginDto, refreshLoginDto } from "../../models/authDto";
import { apiConfigAuth } from "../config-api-auth";

export const authService = {

    async login(loginDTO: loginDto){
        return await apiConfigAuth.post('/auth/login', loginDTO);
    },

    async refreshLogin(refreshDto: refreshLoginDto){
       return apiConfigAuth.post('/auth/refresh', refreshDto); 
    },

    async logOut(token:string){
        return apiConfigAuth.post('/auth/logout', {}, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
    }
}