<div align="center">
  <h1>popii-plugin-yourplugin</h1>
  <p><b>A plugin for the <a href="https://npmjs.com/package/popii">Popii</a> Discord bot framework.</b></p>
</div>

---

## Installation

```bash
bunx popii add yourplugin
```

Or manually:

```bash
bun add popii-plugin-yourplugin
```

## Usage

```ts
import { popiiClient } from "popii";
import { yourPlugin } from "popii-plugin-yourplugin";

const client = popiiClient({
  token: process.env.DISCORD_TOKEN!,
  plugins: [
    yourPlugin({
      // options
    }),
  ],
});

client.start();
```

## Options

| Option | Type | Required | Description |
|--------|------|----------|-------------|
| —      | —    | —        | No options yet |

## Development

This plugin was built with the [popii-plugin-template](https://github.com/popii-dev/popii-plugin-template).

```bash
bun install       # install dependencies
bun run typecheck # type check
bun run build     # build for publishing
```

To publish a new version, push a git tag:

```bash
git tag v0.1.1
git push --tags
```

The [publish workflow](.github/workflows/publish.yml) will build and push to npm automatically. Make sure `NPM_TOKEN` is set in your repository secrets.

## License

MIT
