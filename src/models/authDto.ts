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

export interface passwordChangeRequiredDto {
    requiresPasswordChange: boolean;
    userName: string;
    session: string;
}

export interface confirmPasswordDto {
    username: string;
    newPassword: string;
    session: string;
}

/** The /auth/login data payload is either a session or a password-change challenge. */
export type loginDataDto = loginResponseDto | passwordChangeRequiredDto;

export const requiresPasswordChange = (
    data: loginDataDto | null | undefined,
): data is passwordChangeRequiredDto =>
    !!data && (data as passwordChangeRequiredDto).requiresPasswordChange === true;