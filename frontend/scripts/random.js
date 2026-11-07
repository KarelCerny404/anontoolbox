const wordlistUrl = '../public/assets/wordlist.txt'; // URL of wordlist
const randomButton = document.getElementById('email-button-random');
const aliasInput = document.getElementById('alias-input');
var words = new Array;
var loaded = false; // flag for status of wordlist, true for loaded, false for not loaded


/* Load wordlist from wordlistUrl 
 * Set loaded flag to true
 */ 
function loadWordlist() {
    fetch(wordlistUrl)
        .then(response => {
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            return response.text();
        })
        .then(text => {
            words = text.split(/\r?\n/);
            loaded = true;
        })
        .catch(err => console.error('Failed to load file:', err));
}


// Return a random integer between min and max
function randomInRange(min, max) {
    if (min > max) [min, max] = [max, min];

    return Math.floor(Math.random() * (max - min) + min);
}


/* If not wordlist is not loaded, load it
 * Set alias field's value to three random words spaced by '-'
 */
function onRandomClick() {
    if (!loaded) {
        loadWordlist();
    }
    aliasInput.value = words[randomInRange(0, 2048)] + "-" + words[randomInRange(0, 2048)] + "-" + words[randomInRange(0, 2048)];
}


// Load wordlist when the site loads
document.addEventListener('DOMContentLoaded', loadWordlist);


// Listen to 'random' button clicks
randomButton.addEventListener('click', onRandomClick);