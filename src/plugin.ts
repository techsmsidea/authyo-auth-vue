import { App, Plugin } from "vue";
import { AuthyoClient, AuthyoClientConfig } from "@authyo/auth-js";
import { AUTHYO_CLIENT_KEY } from "./symbol";

export interface AuthyoPluginOptions extends AuthyoClientConfig {
  // No additional options for now
}

/**
 * Vue plugin for Authyo authentication.
 * 
 * @example
 * ```ts
 * import { createApp } from 'vue';
 * import { AuthyoPlugin } from '@authyo/auth-vue';
 * 
 * const app = createApp(App);
 * app.use(AuthyoPlugin, {
 *   clientId: 'YOUR_CLIENT_ID',
 *   clientSecret: 'YOUR_CLIENT_SECRET',
 *   baseUrl: 'https://app.authyo.io'
 * });
 * ```
 */
export const AuthyoPlugin: Plugin = {
  install(app: App, options: AuthyoPluginOptions) {
    if (!options.clientId || !options.clientSecret) {
      throw new Error("AuthyoPlugin: clientId and clientSecret are required.");
    }

    const client = new AuthyoClient({
      clientId: options.clientId,
      clientSecret: options.clientSecret,
      baseUrl: options.baseUrl
    });

    app.provide(AUTHYO_CLIENT_KEY, client);
  }
};

