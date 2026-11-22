import { checkAliasSyntax } from "./input-syntax-check.js";

const aliasToggle = document.getElementById('aliasToggle');
const aliasInput = document.getElementById('aliasInput');
const randomButton = document.getElementById('randomButton');
const generateButton = document.getElementById('generateButton');


/* (Disable alias input  field and  random  button
 * AND fill alias input field  with random  alias)
 * OR (enable alias input field AND random button)
 * on alias toggle
 */
export function setupAliasToggle() {
    aliasToggle.addEventListener('click', () => {
        if (!aliasInput.disabled) {
            if (checkAliasSyntax() !== true) {
                randomButton.click();
            }
            aliasInput.disabled = true;
            aliasInput.style.color = '#636363';
            randomButton.style.display = 'none';
            generateButton.style.gridColumn = 'span 2';
        } else {
            aliasInput.disabled = false;
            aliasInput.style.color = '';
            randomButton.style.display = '';
            generateButton.style.gridColumn = '';
        }
    });
    if (aliasInput.disabled) {
        aliasToggle.click();
    }
    aliasToggle.click();
}