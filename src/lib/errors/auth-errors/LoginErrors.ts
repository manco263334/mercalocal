export class EmailNotVerifiedError extends Error {
    constructor (message: string) {
        super(message);
    }
}

export class InvalidCredentialsError extends Error {
    constructor (message: string) {
        super(message);
    }
}