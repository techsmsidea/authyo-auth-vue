import { InjectionKey } from "vue";
import { AuthyoClient } from "@authyo/auth-js";

/**
 * Injection key for AuthyoClient in Vue's provide/inject system.
 */
export const AUTHYO_CLIENT_KEY: InjectionKey<AuthyoClient> = Symbol("authyo-client");

