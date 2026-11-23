import { loadSharedHead } from './app.js';
import { catchCharacter } from './restrict-input.js';
import { setupAliasToggle } from './alias-toggle.js';
import { setupRandomAlias } from './random.js';
import { setupGenerateButton } from './generate-button.js';
import { setupThemeSwitcher } from './theme-switcher.js';

const aliasInput = document.getElementById('aliasInput');
aliasInput.value = '';
loadSharedHead();
aliasInput.addEventListener('keydown', catchCharacter);
setupRandomAlias();
setupAliasToggle();
setupGenerateButton();
setupThemeSwitcher();

document.getElementById('heading').addEventListener('click', () => {window.location.href = '.'});