import { inject } from "vue";
import { AuthyoClient } from "@authyo/auth-js";
import { AUTHYO_CLIENT_KEY } from "./symbol";

/**
 * Composable to access AuthyoClient in Vue components.
 * 
 * @throws Error if used outside of AuthyoPlugin setup
 * @returns AuthyoClient instance
 * 
 * @example
 * ```vue
 * <script setup>
 * import { useAuthyo } from '@authyo/auth-vue';
 * 
 * const authyo = useAuthyo();
 * 
 * const sendOtp = async () => {
 *   const result = await authyo.sendOtp({
 *     to: 'user@example.com',
 *     authWay: 'Email',
 *     otpLength: 6
 *   });
 *   console.log(result);
 * };
 * </script>
 * ```
 */
export function useAuthyo(): AuthyoClient {
  const client = inject(AUTHYO_CLIENT_KEY);
  
  if (!client) {
    throw new Error(
      "useAuthyo() must be used within a component tree that has AuthyoPlugin installed. " +
      "Make sure to call app.use(AuthyoPlugin, options) in your app setup."
    );
  }

  return client;
}

