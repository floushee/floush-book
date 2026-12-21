/**
 * Floush Book as a desktop app: one full-screen window that children cannot leave.
 *
 *   npm run app       builds the web app into dist/ and opens it in kiosk mode
 *   npm run app:dev   opens the Vite dev server in a normal window, with DevTools
 *
 * Parents close the app with Ctrl+Shift+Q (Cmd+Shift+Q on macOS).
 */
import { app, BrowserWindow, Menu } from 'electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const isDevelopment = process.argv.includes('--dev');
const projectFolder = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

// A second start (a double-click on the icon) brings the open window back instead.
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', focusExistingWindow);
  app.whenReady().then(openWindow);
  app.on('window-all-closed', () => app.quit());
}

async function openWindow() {
  // Without a menu there are no shortcuts for reloading, zooming or the DevTools either.
  Menu.setApplicationMenu(null);

  const window = new BrowserWindow({
    // Kiosk: full screen, no window frame, and the Escape and F11 keys do not leave it.
    kiosk: !isDevelopment,
    width: 1280,
    height: 800,
    backgroundColor: '#F7EEDC', // palette.paper, so there is no white flash while loading
    title: 'Floush Book',
    webPreferences: {
      // The page is a plain web app: it gets no access to Node.js or the computer.
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      devTools: isDevelopment,
    },
  });

  keepInsideTheApp(window.webContents);
  quitOnParentShortcut(window.webContents);

  if (isDevelopment) {
    await window.loadURL(await startDevServer());
    window.webContents.openDevTools({ mode: 'detach' });
  } else {
    await window.loadFile(path.join(projectFolder, 'dist', 'index.html'));
  }
}

/** Blocks every way out of the app: links, new windows and zooming the page. */
function keepInsideTheApp(webContents) {
  // The app moves between screens with the #hash only, so a real page change always leads outside.
  webContents.on('will-navigate', (event) => event.preventDefault());
  webContents.setWindowOpenHandler(() => ({ action: 'deny' }));

  // A pinch on a touchpad or touch screen would zoom the page; children do that by accident.
  // (Ctrl + mouse wheel and Ctrl + plus only zoom through the menu, which is gone.)
  webContents.setVisualZoomLevelLimits(1, 1);
}

/**
 * Ctrl+Shift+Q (Cmd+Shift+Q on macOS) closes the app. The kiosk window has no frame and no menu,
 * and Alt+F4 does not reach it under every Linux desktop, so the app listens for this itself.
 * Three keys at once are hard to press by accident, even while mashing keys in the typing game.
 */
function quitOnParentShortcut(webContents) {
  webContents.on('before-input-event', (event, input) => {
    const commandKey = process.platform === 'darwin' ? input.meta : input.control;
    const isQuitShortcut = input.type === 'keyDown' && commandKey && input.shift && input.code === 'KeyQ';
    if (!isQuitShortcut) return;

    event.preventDefault();
    app.quit();
  });
}

/** Starts Vite inside Electron, so `npm run app:dev` needs no second terminal. */
async function startDevServer() {
  const { createServer } = await import('vite');
  const server = await createServer({ root: projectFolder });
  await server.listen();
  app.on('before-quit', () => server.close());
  return server.resolvedUrls.local[0];
}

function focusExistingWindow() {
  const [window] = BrowserWindow.getAllWindows();
  if (!window) return;
  if (window.isMinimized()) window.restore();
  window.focus();
}
