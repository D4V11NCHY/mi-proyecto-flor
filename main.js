const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
  width: 800,
  height: 600,
  icon: 'icono.ico'
});
  win.loadFile('flower.html');
}

app.whenReady().then(createWindow);
