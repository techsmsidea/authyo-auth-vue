export { AuthyoPlugin } from "./plugin";
export { useAuthyo } from "./composable";
export type { AuthyoPluginOptions } from "./plugin";
export { AUTHYO_CLIENT_KEY } from "./symbol";

// Re-export types from @authyo/auth-js for convenience
export type {
  AuthyoClient,
  AuthyoClientConfig,
  ApiEnvelope,
  SendOtpRequest,
  SendOtpResponse,
  VerifyOtpResponse,
  VerifyTokenResponse,
  AuthMethod,
  DeviceInfo
} from "@authyo/auth-js";

