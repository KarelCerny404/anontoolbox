import { checkInputSyntax } from './input-syntax-check.js';
import { showPopup } from './confirmation-popup.js';

const generateButton = document.getElementById('generateButton');


/* Setup generate button to check syntax of entered email and alias
 * and show corresponding confirmation popup
 */
export function setupGenerateButton() {
    generateButton.addEventListener('click', async () => {
        let alias = document.getElementById('aliasInput').value;
        let email = document.getElementById('emailInput').value;
        let syntaxResp = checkInputSyntax();

        if (syntaxResp === true) {
            let resp = await fetch('https://sb-41b4bqtrxkkv.vercel.run/proxy/8000/api/v1/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: email,
                    alias: alias
                })
            });

            let data = await resp.json();

            if (data.status) {
                showPopup('confirm', 'Email successfully generated, address: ' + data.address);
            } else {
                showPopup('error', data.error)
            }
        } else {
            showPopup('error', syntaxResp)
        }
    });
}