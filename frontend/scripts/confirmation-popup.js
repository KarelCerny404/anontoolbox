const popup = document.getElementById('confirmationPopup');
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

/* Show a popup with given status, text and optionally duration
 * Status should be 'confirm' for a green confirmation popup
 * or 'error' for a red error popup
 * Text is the text shown on the popup
 * Duration is the time for which the popup is shown in seconds
 */
export async function showPopup(status, text, duration) {
    if (status == 'confirm') {
        popup.classList.remove('isError');
        popup.classList.add('isVisible');
        popup.classList.add('isConfirm');
        popup.innerHTML = text;
        if (duration) {
            await sleep(duration*1000);
            hidePopup();
        }
    } else {
        popup.classList.remove('isConfirm');
        popup.classList.add('isError');
        popup.classList.add('isVisible');
        popup.innerHTML = text;
        if (duration) {
            await sleep(duration*1000);
            hidePopup();
        }
    }
}


/* Manually hide popup, though it's recommended to use duration
 */
export function hidePopup() {
    popup.classList.remove('isVisible');
    popup.innerHTML = '';
}