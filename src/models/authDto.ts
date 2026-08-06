export interface loginDto {
    email: string;
    password: string;
}

export interface refreshLoginDto {
    refreshToken: string;
}

export interface loginResponseDto {
    accessToken: string;
    refreshToken: string;
    idToken: string;
    expiresIn: number;
    tokenType: string;
    groups: string[];
}