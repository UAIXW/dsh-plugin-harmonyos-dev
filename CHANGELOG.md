# Changelog

## 0.2.1 — 2026-12-23

- Fix the workbench RPC channel not registering on a fresh DSH start: wait for both
  `connection` and `webServer` before calling `connection.rpc.handle`.
- Registry test now reproduces the two-service dependency.

## 0.2.0 — 2026-12-23

- First public release as `dsh-plugin-harmonyos-dev`.
- `harmonyos-dev` skill, Huawei developer-knowledge MCP, local DevEco CodeGenie MCP.
- Right-sidebar workbench: service/environment/project status, project locate, ArkTS
  change check, build, device list/refresh, app launch, operation polling/cancel and
  tool output. Live-localized title, Chinese/English copy, theme tokens, accessible
  labels and clipboard fallback.
- Portable environment detection; relative bundle entry; tests, MIT license and
  third-party notices; macOS arm64 package constraint.
