import { apiConfigUsers } from "../config-api-users";

export const usersService = {

    async getUser(){
        return await apiConfigUsers.get('/user');
    }
}
