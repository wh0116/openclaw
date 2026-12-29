import type { z } from "zod";
import type { SecretInput } from "./types.secrets.js";
import type { GatewayConfigSchema } from "./zod-schema.gateway.js";
import type { OpenClawSchemaShape } from "./zod-schema.root-shape.js";
import type { TalkSchema } from "./zod-schema.root-support.js";

type GatewayConfigInput = NonNullable<z.input<typeof GatewayConfigSchema>>;
type TalkConfigInput = z.input<typeof TalkSchema>;

export type GatewayBindMode = NonNullable<GatewayConfigInput["bind"]>;

export type GatewayTlsConfig = NonNullable<GatewayConfigInput["tls"]>;

export type GatewayOpenClawIdConfig = NonNullable<GatewayConfigInput["openclawId"]>;

export type DiscoveryConfig = NonNullable<z.input<typeof OpenClawSchemaShape.discovery>>;
export type MdnsDiscoveryConfig = NonNullable<DiscoveryConfig["mdns"]>;
export type MdnsDiscoveryMode = NonNullable<MdnsDiscoveryConfig["mode"]>;

export type TalkProviderConfig = NonNullable<TalkConfigInput["providers"]>[string];
export type TalkRealtimeConfig = NonNullable<TalkConfigInput["realtime"]>;

export type ResolvedTalkConfig = {
  provider: string;
  config: TalkProviderConfig;
};

export type TalkConfig = TalkConfigInput;

export type TalkConfigResponse = TalkConfig & {
  resolved?: ResolvedTalkConfig;
};

export type GatewayControlUiConfig = Omit<
  NonNullable<GatewayConfigInput["controlUi"]>,
  "github" | "dangerouslyDisableDeviceAuth"
> & {
  /** @deprecated Doctor-only legacy input. */
  chatMessageMaxWidth?: string;
  /**
   * @deprecated Upgrade-only transport input. Retained so releases that shipped
   * this break-glass flag can migrate an unpaired browser safely.
   */
  dangerouslyDisableDeviceAuth?: boolean;
  github?: { host?: string; token?: SecretInput };
};

export type GatewayAuthMode = NonNullable<GatewayAuthConfig["mode"]>;

export type GatewayTrustedProxyConfig = NonNullable<GatewayAuthConfig["trustedProxy"]>;

export type GatewayAuthConfig = Omit<
  NonNullable<GatewayConfigInput["auth"]>,
  "token" | "password"
> & {
  token?: SecretInput;
  password?: SecretInput;
  /**
   * kaiwu 定制：信任的 loopback 浏览器 Origin 白名单（完整 Origin 字符串精确匹配）。
   * 语义：桌面端 WebView（Tauri）内嵌前端页面连本机 Gateway 时，WS 请求强制携带
   * 浏览器 Origin 头（无法去除），会被本地 backend 自配对豁免的"无浏览器 Origin"
   * 关卡拒绝，导致自声明 scopes 被 clearUnboundScopes 清空（missing scope:
   * operator.write）。命中白名单的 Origin 视同一等本地客户端，保留 scopes。
   * 安全边界：仅对 loopback 直连生效（locality 判定在前），白名单无法放开外网；
   * 默认 undefined = 行为与上游完全一致。示例：
   *   ["http://localhost:5173", "http://tauri.localhost", "tauri://localhost"]
   */
  trustedLoopbackOrigins?: string[];
};

export type GatewayAuthRateLimitConfig = NonNullable<GatewayAuthConfig["rateLimit"]>;

export type GatewayTailscaleMode = NonNullable<GatewayTailscaleConfig["mode"]>;

export type GatewayTailscaleConfig = Omit<
  NonNullable<GatewayConfigInput["tailscale"]>,
  "preserveFunnel"
> & {
  /** @deprecated Migrate to `mode="funnel"`, which uses managed ingress. */
  preserveFunnel?: boolean;
};

export type GatewayPortalIngressConfig = NonNullable<
  NonNullable<GatewayConfigInput["portals"]>["ingress"]
>;

export type GatewayPortalPermanentConfig = NonNullable<
  NonNullable<GatewayConfigInput["portals"]>["permanent"]
>;

export type GatewayRemoteConfig = NonNullable<GatewayConfigInput["remote"]>;

export type GatewayReloadMode = "off" | "restart" | "hot" | "hybrid";

export type GatewayReloadConfig = {
  mode?: GatewayReloadMode;
};

type GatewayHttpConfigInput = NonNullable<GatewayConfigInput["http"]>;
type GatewayHttpEndpointsConfigInput = NonNullable<GatewayHttpConfigInput["endpoints"]>;

export type GatewayHttpChatCompletionsConfig = NonNullable<
  GatewayHttpEndpointsConfigInput["chatCompletions"]
>;

export type GatewayHttpResponsesConfig = NonNullable<GatewayHttpEndpointsConfigInput["responses"]>;

export type GatewayNodePairingConfig = NonNullable<
  NonNullable<GatewayConfigInput["nodes"]>["pairing"]
>;

export type GatewayNodesConfig = NonNullable<GatewayConfigInput["nodes"]> & {
  /** @deprecated Doctor-only legacy input. */
  skills?: { enabled?: boolean };
  /** @deprecated Doctor-only legacy input. */
  allowCommands?: string[];
  /** @deprecated Doctor-only legacy input. */
  denyCommands?: string[];
};

export type GatewayOperatorRoleDefinition = NonNullable<
  GatewayConfigInput["roles"]
>["definitions"][string];

export type GatewayOperatorRolesConfig = NonNullable<GatewayConfigInput["roles"]>;

export type GatewayConfig = Omit<
  GatewayConfigInput,
  "controlUi" | "nodes" | "roles" | "reload" | "auth" | "tailscale"
> & {
  auth?: GatewayAuthConfig;
  controlUi?: GatewayControlUiConfig;
  nodes?: GatewayNodesConfig;
  roles?: GatewayOperatorRolesConfig;
  reload?: GatewayReloadConfig;
  tailscale?: GatewayTailscaleConfig;
};
