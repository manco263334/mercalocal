export class EmailAlreadyExistsError extends Error {
    constructor (message: string) {
        super(message);
    }
}

export class UsernameAlreadyOnUseError extends Error {
    constructor (message: string) {
        super(message);
    }
}