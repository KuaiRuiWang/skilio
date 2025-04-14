import { setup as setupRouter } from '../router';
import { setup as setupIcon } from './icon.js';
import { setup as setupElementUI } from './element-plus.js';
import { setup as setupStorage } from './storage';

export function setupPlugin(app) {
  setupIcon(app);
  setupStorage();
  setupRouter(app);
  setupElementUI(app);
}
