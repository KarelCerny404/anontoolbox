const emailInput = document.getElementById('emailInput');
const aliasInput = document.getElementById('aliasInput');
const generateButton = document.getElementById('generateButton');

export function setupInput() {
    emailInput.addEventListener('keypress', function(event) {
        if (event.key == 'Enter') {
            event.preventDefault();
            generateButton.click();
        } 
    });

    aliasInput.addEventListener('keypress', function(event) {
        if (event.key == 'Enter') {
            event.preventDefault();
            generateButton.click();
        }
    });
}