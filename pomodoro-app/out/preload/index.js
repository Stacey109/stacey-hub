"use strict";
const electron = require("electron");
electron.contextBridge.exposeInMainWorld("electronAPI", {
  showNotification: (title, body) => electron.ipcRenderer.invoke("show-notification", { title, body })
});
