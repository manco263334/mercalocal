import { BaseEntity } from "./base";

export interface User extends BaseEntity {
    email: string;
    name: string;
    username: string;
    roles: Array<string>;
}