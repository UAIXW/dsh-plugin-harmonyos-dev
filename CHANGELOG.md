# Changelog

## 0.3.2 — 2026-12-23

- Tighten the right-sidebar type scale and spacing: a 0.84em base (about 13–14px
  under the host default), smaller hero title, buttons, status pills, inputs and
  example cards, with slightly denser section and card padding.

## 0.3.1 — 2026-12-23

- Fix the workbench header being compressed and clipped inside the scrolling flex
  column: direct children of `.hdev-root` now keep their natural height.

## 0.3.0 — 2026-12-23

- Visual polish for the right-sidebar workbench: tonal gradient hero, accent-marked
  section headings, status pills on service rows, softer cards and inputs, pill-shaped
  accent buttons, elevated prompt cards, refined scrollbar/focus rings and reduced-motion
  handling. Layout and accessibility semantics stay the same.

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
