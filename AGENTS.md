# AGENTS.md

## Generate OG/Social Image (Codex)

Use this process when creating the repository hero/social image:

1. Open the app at `http://localhost:3001`.
2. Set the viewport to `1200x1200`.
3. Take a full screenshot and save it as `public/templateapp-og-image.png`.
4. Remove any other non-square hero/social placeholder image variants.

### Codex / MCP reference

```js
await mcp__chrome-devtools__new_page({ url: "http://localhost:3001" });
await mcp__chrome-devtools__resize_page({ width: 1200, height: 1200 });
await mcp__chrome-devtools__take_screenshot({
  filePath: "public/templateapp-og-image.png",
});
```

### Optional verification

```bash
sips -g pixelWidth -g pixelHeight public/templateapp-og-image.png
```

Expect equal width and height (square image).
