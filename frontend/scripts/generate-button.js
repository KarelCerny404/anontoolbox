import { checkInputSyntax } from './input-syntax-check.js';
import { showPopup } from './confirmation-popup.js';

const generateButton = document.getElementById('generateButton')


/* Setup generate button to check syntax of entered email and alias
 * and show corresponding confirmation popup
 */
export function setupGenerateButton() {
    generateButton.addEventListener('click', () => {
        const resp = checkInputSyntax()

        if (resp === true) {
            showPopup('confirm', 'Email successfully generated, address: [alias@domain]')
        } else {
            showPopup('error', resp)
        }
    });
}