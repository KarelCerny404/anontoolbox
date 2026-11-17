/* On keydown
 * If key forbidden, prevent typing it
 */
export function catchCharacter() {
    var e = event || window.event;
    var key = e.key || e.which;
    const aliasField = document.getElementById('aliasInput');


    // If current key is in array of forbidden keys, prevent it
    if ([' ', '	', '(', ')', '<', '>', '[', ']', ':', ';', '@', '\\', ',', '\"'].includes(key)) {
        if (e.preventDefault) e.preventDefault();
        console.log(e.preventDefault);
        e.returnValue = null;
    }


    // If current key is . and it's first, prevent it
    if (aliasField.value[0] == null && key == '.') {
        if (e.preventDefault) e.preventDefault();
        e.returnValue = null;
    }


    // If current key is . and the key before it is also . , prevent it
    if (aliasField.value[aliasField.value.length - 1] == "." && key == '.') {
        if (e.preventDefault) e.preventDefault();
        e.returnValue = null;
    }
}