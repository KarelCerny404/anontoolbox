import { checkInputSyntax } from './input-syntax-check.js';
import { hidePopup, showPopup } from './confirmation-popup.js';

const generateButton = document.getElementById('generateButton');
const aliasInput = document.getElementById('aliasInput');
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));


/* Setup generate button to check syntax of entered email and alias
 * and show corresponding confirmation popup
 */
export function setupGenerateButton() {
    generateButton.addEventListener('click', async () => {
        let alias = '';
        if (aliasInput.disabled == true) {
            alias = aliasInput.placeholder;
        } else {
            alias = aliasInput.value;
        }
        let email = document.getElementById('emailInput').value;
        let syntaxResp = checkInputSyntax(email, alias);

        if (syntaxResp === true) {
            try {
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
                    hidePopup();
                    await sleep(200);
                    showPopup('confirm', 'Email successfully generated, address: ' + data.address);
                } else {
                    hidePopup();
                    await sleep(200);
                    showPopup('error', data.error);
                }
            } catch {
                hidePopup();
                await sleep(200);
                showPopup('error', 'Failed to call API');
            }
        } else {
            hidePopup();
            await sleep(200);
            showPopup('error', syntaxResp);
        }
    });
}