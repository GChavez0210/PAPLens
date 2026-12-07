# PAPLens Development Notes

## Tech Stack

| Layer | Technology |
|-------|------------|
| Shell | Electron 36 |
| UI | React 19 + Vite 7 |
| Charts | Chart.js 4 |
| Database | SQLite via better-sqlite3 |
| Report templating | Handlebars |
| Packaging | electron-builder for NSIS, DMG, and AppImage outputs |

## Run In Development Mode

```bash
npm run dev
```

This opens the Vite dev server on `http://localhost:5173` and launches Electron against it. Renderer changes hot-reload. Main-process changes require restarting Electron.

### Windows exits with `2147483651` before opening a window

This is Windows `0x80000003` (`STATUS_BREAKPOINT`). The exit code alone does
not identify the cause. Check whether the Electron runtime can start without
loading PAPLens:

```powershell
npx --no-install electron --version
```

If this also fails, investigate the native runtime and its launch environment
before changing renderer code or rebuilding SQLite. Retry `npm run dev` from a
normal Windows terminal to compare with an automated or restricted launcher.

A confirmed cause is a **Low Mandatory Level** label inherited by the Electron
runtime from the workspace directory. Windows starts an executable at the lower
of the user's integrity level and the executable's integrity level. Electron's
browser process then cannot create its alternate window station and exits before
loading the application's JavaScript. The observed sandbox result was `12`,
`SBOX_ERROR_CANNOT_CREATE_WINSTATION`, with Windows error `5` (`Access denied`).

Check the executable and a bundled DLL from a normal Windows terminal:

```powershell
icacls .\node_modules\electron\dist\electron.exe
icacls .\node_modules\electron\dist\libEGL.dll
```

If these show `Low Mandatory Level`, restore Medium integrity **only on the
Electron runtime**, from the repository root:

```powershell
icacls .\node_modules\electron\dist /setintegritylevel "(OI)(CI)M" /T
npx --no-install electron --version
npm run dev
```

Apply the repair to the whole runtime directory. Correcting only `electron.exe`
allowed the main process to start but left the renderer crashing with low-labeled
bundled DLLs. Correcting the runtime allowed the actual renderer to load the
profile screen with a temporary, empty data directory. No Electron upgrade was
needed. The repair changes integrity labels, not discretionary access rules or
the application's renderer sandbox. Recheck the labels after reinstalling
Electron in a workspace that still inherits a Low integrity label.

A standalone window-station probe must use Chromium's access masks and security
descriptor to provide a useful comparison. A probe requesting broader access can
fail even when Chromium's exact call succeeds.

References: [Windows Mandatory Integrity Control](https://learn.microsoft.com/en-us/windows/win32/secauthz/mandatory-integrity-control),
[Chromium sandbox result codes](https://github.com/chromium/chromium/blob/main/sandbox/win/src/sandbox_types.h),
and [alternate desktop initialization](https://github.com/chromium/chromium/blob/main/sandbox/win/src/alternate_desktop.cc).

## Development Checks

```bash
npm run lint
npm test
npm run check
```

`tsconfig.json` is kept as a no-emit JavaScript type-checking and IDE configuration for `src/`.

## Test Notes

- Unit tests live next to their source files under `electron/main/**` and `src/**`.
- `npm test` runs the Node test suite.
- Report template binding smoke checks live in `scripts/sim_compile.js`.
- `npm run test-types` is available for an explicit type-checking pass, but is intentionally not included in `npm run check`.
- There are no renderer unit tests; use `npm run lint` and Vite build checks to validate renderer changes.

## PDF Report Generation

PDF reports are generated in the Electron main process using Handlebars and `report.html`, then rendered to PDF with `printToPDF`.
