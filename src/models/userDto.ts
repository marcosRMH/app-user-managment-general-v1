export interface CreateUserAttributes {
    email: string;
    'custom:role': string;
    [attribute: string]: string;
}

export interface createUserDto {
    username: string;
    temporaryPassword: string;
    userAttributes: CreateUserAttributes;
}
