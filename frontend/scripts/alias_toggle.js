const aliasInput = document.getElementById('alias-input');
const randomButton = document.getElementById('button-random');
const generateButton = document.getElementById('button-generate');


/* (Disable alias input  field and  random  button
 * AND fill alias input field  with random  alias)
 * OR (enable alias input field AND random button)
 * on alias toggle
 */
document.getElementById('alias-toggle').addEventListener('click', () => {
    if (!aliasInput.disabled) {
        if (!aliasInput.value) {
            randomButton.click();
        }
        aliasInput.disabled = true;
        aliasInput.style.color = '#636363'
        randomButton.style.display = 'none';
        generateButton.style.gridColumn = 'span 2';
    } else {
        aliasInput.disabled = false;
        aliasInput.style.color = '';
        randomButton.style.display = '';
        generateButton.style.gridColumn = '';
    }
});