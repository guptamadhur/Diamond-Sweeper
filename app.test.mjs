import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";

test("Board dimensions and hidden diamonds", async (t) => {
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  t.after(() => server.close());
  const { randomizeBoard } = await server.ssrLoadModule(
    "/src/client/component/DiamondSweeper/utils/index.js",
  );
  for (const size of [1, 4, 8]) {
    const board = randomizeBoard(size);
    assert.equal(board.length, size ** 2);
    assert.equal(board.filter((value) => value === "DIAMOND").length, size);
  }
});
