# Third-party notices

This package vendors the unmodified npm artifacts below under `vendor/node_modules`:

- `@deveco-codegenie/mcp@1.1.11`
- `@deveco-codegenie/mcp-darwin-arm64@1.1.11`

They are distributed by the DevEco CodeGenie project as the local
CodeGenie MCP toolchain. The plugin only launches them as a stdio MCP server;
it does not modify their code. Their own `package.json` and
`README.md` files, and the bundled
`vendor/node_modules/@deveco-codegenie/mcp-darwin-arm64/THIRD_PARTY_LICENSES.md`,
contain the upstream notices and third-party license texts. Keep those files
with any redistributed copy of this package.

The plugin's own code is licensed under the MIT License in [`LICENSE`](./LICENSE).
That license does not replace the upstream terms of the vendored packages.

The Huawei HarmonyOS developer-knowledge service is not bundled: it is a
remote MCP service at `https://connect-api.cloud.huawei.com/api/developerknowledge/mcp`
whose use is subject to Huawei's own terms.
