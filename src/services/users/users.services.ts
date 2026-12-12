import { apiConfigUsers } from "../config-api-users";
import { createUserDto } from "../../models/userDto";

export const usersService = {

    async getUser() {
        return await apiConfigUsers.get('/user');
    },

    /**
     * Create (register) a user.
     * The x-id-token and Authorization: Bearer headers are injected
     * automatically by apiConfigUsers, so only the payload is needed here.
     */
    async createUser(payload: createUserDto) {
        return await apiConfigUsers.post('/user', payload);
    },
}
