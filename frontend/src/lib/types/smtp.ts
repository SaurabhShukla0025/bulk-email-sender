export interface SMTPConfig {
    id?: string;

    name: string;

    host: string;

    port: number;

    secure: boolean;

    user: string;

    pass: string;

    fromEmail: string;

    fromName: string;

    isDefault: boolean;
}