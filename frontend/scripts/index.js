import { loadSharedHead } from './app.js'
import { catchCharacter } from './restrict-input.js'
import { setupAliasToggle } from './alias-toggle.js'
import { setupRandomAlias } from './random.js'

loadSharedHead();
document.getElementById('aliasInput').addEventListener('keydown', catchCharacter)
setupAliasToggle();
setupRandomAlias();