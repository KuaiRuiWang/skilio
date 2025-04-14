import { setup as setupRouter } from '../router';
import { setup as setupIcon } from './icon.js';
import { setup as setupElementUI } from './element-plus.js';
import { setup as setupStorage } from './storage';
import { setup as setupImageProxy } from './imageProxy';

export function setupPlugin(app) {
  setupIcon(app);
  setupStorage();
  setupRouter(app);
  setupElementUI(app);
  setupImageProxy(app);
}
