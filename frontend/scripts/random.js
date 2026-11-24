const wordlistUrl = '../public/assets/wordlist.txt'; // URL of wordlist
let words = [];

/* Load wordlist from wordlistUrl 
 * Generate random words on button click
 * Fill random words to alias input field
 */

export function setupRandomAlias() {
    const randomButton = document.getElementById('randomButton');
    const aliasInput = document.getElementById('aliasInput');


    async function loadWordlist() {
        const response = await fetch(wordlistUrl);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const text = await response.text();
        words = text.split(/\r?\n/).filter(Boolean);
    }

    function randomWord() {
        return words[Math.floor(Math.random() * words.length)];
    }

    async function onRandomClick() {
        try {
            if (words.length === 0) await loadWordlist();

            if (aliasInput.disabled == true) {
                aliasInput.placeholder = `${randomWord()}-${randomWord()}-${randomWord()}`;
            } else {
                aliasInput.value = `${randomWord()}-${randomWord()}-${randomWord()}`;
            }
            
        } catch (err) {
            console.error('Failed to load wordlist:', err);
        }
    }
    randomButton.addEventListener('click', onRandomClick);
}