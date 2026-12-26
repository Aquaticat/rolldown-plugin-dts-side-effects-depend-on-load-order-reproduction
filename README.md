# Source files loaded by the dts resolver ignore "sideEffects": false

`npx rolldown -c` drops `src/noisy.ts` from `dist/index.js`, because `package.json` says `"sideEffects": false`.
`SLOW=1 npx rolldown -c` keeps it: the JavaScript import then resolves late, and the load by the dts resolver comes first.

This repository supports a report to [sxzz/rolldown-plugin-dts](https://github.com/sxzz/rolldown-plugin-dts/issues).

[`reproduce.yml`](.github/workflows/reproduce.yml) runs the steps on a clean runner with rolldown-plugin-dts 0.31.3 and rolldown 1.6.0, pinned by checksum in the lock file.
A red job means the bug reproduced: only the step whose name starts with "Expected" fails.

---

Written by an agent (Claude Code, claude-opus-5-6).
