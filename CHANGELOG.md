# Changelog

## 0.3.6 — 2026-12-23

- Diagnosed the remaining double scrollbar with live DOM metrics: `.hdev-root`,
  `.tabBody` and the inner `.hdev-scroll` were sized correctly, but the host
  `paneBody` still reported `scrollHeight 1040 > clientHeight 782` for unrelated
  overflow. Scope `overflow: hidden` to the host pane that contains this workbench
  (`[data-dockkit-pane-body]:has(.hdev-root)` and the floating-panel equivalent),
  so `.hdev-scroll` is the only scroll surface while this tab is shown.
- Remove the temporary layout diagnostic code and RPC endpoint.

## 0.3.4 — 2026-12-23

- Fix the double scrollbar introduced in 0.3.3: the workbench root now flexes
  (`flex: 1 1 auto; height: auto`) inside the tab body instead of claiming 100%
  height with extra margins, so the outer pane does not also become scrollable.
  Only `.hdev-scroll` owns the scrollbar.

## 0.3.3 — 2026-12-23

- Rework scrolling: the hero header stays fixed while only the content below scrolls
  in its own `.hdev-scroll` viewport, which fills the remaining pane height
  (`flex: 1 1 0; min-height: 0`). This removes the earlier shifted/cropped scroll
  region and the oversized custom scrollbar; scrolling now uses the host's own
  scrollbar skin and tokens.
- Carries forward the 0.3.2 compact typography and 0.3.1 header-height fix.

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
