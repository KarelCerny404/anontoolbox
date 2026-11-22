const emailInput = document.getElementById('emailInput');
const aliasInput = document.getElementById('aliasInput');

/* Check email and alias for illegal characters or sequences
 *
 */
export function checkInputSyntax() {
    let emailSyntax = checkEmailSyntax();
    let aliasSyntax = checkAliasSyntax();
    if (aliasSyntax === true && emailSyntax === true) return true;
    if (aliasSyntax === true) return emailSyntax;
    return aliasSyntax; 
}

export function checkEmailSyntax() {
    const emailInputValue = emailInput.value;
    
    if (emailInputValue == '') return 'email must not be empty';
    if (emailInputValue[0] == '.') return 'email must not begin with a dot (.)';
    if (emailInputValue[0] == '@') return 'email must not begin with an at (@)';
    if (emailInputValue.length < 6) return 'email must be 6 characters or longer';

    let atCount = 0;
    let atPosition = 0;
    let domainDotPosition = 0;

    for (let i = 0; i < emailInputValue.length; i++) {
        if (emailInputValue[i] == '@') {
            atCount++;
            atPosition = i;
        }

        if (emailInputValue[i] == '.') {
            if (atCount == 1) {
                domainDotPosition = i;
            }
        }

        if (emailInputValue[i] == '.' && emailInputValue[i-1] == '.') return 'email must not contain two or more consequtive dots (..)';
        if ([' ', '	', '(', ')', '<', '>', '[', ']', ':', ';', '\\', ',', '\"'].includes(emailInputValue[i])) return 'email must not contain illegal characters';
    };

    if (atCount > 1 || atCount == 0) return 'email must have exactly one at (@)';
    if (emailInputValue[atPosition+1] == '-') return 'first character of domain must not be a dash (-)';
    if (emailInputValue[atPosition-1] == '.') return 'last character of local part must not be a dot (.)';
    if (domainDotPosition - atPosition > 64) return 'email domain label must not be longer than 63 characters';
    if (domainDotPosition == '0' || domainDotPosition < atPosition) return 'email must be in the right format';

    for (let i = atPosition; i < emailInputValue.length; i++) {
        if (emailInputValue[i] == '_') return 'email domain part must not contain an underscore (_)';
    }

    return true;
}

export function checkAliasSyntax() {
    const aliasInputValue = aliasInput.value;

    if (aliasInputValue == '') return 'alias must not be empty';
    if (aliasInputValue[0] == '.') return 'alias must not begin with a dot (.)';
    if (aliasInputValue.length < 3) return 'alias must be 3 characters or longer';

    for (let i = 0; i < aliasInputValue.length; i++) {
        if (aliasInputValue[i] == '.' && aliasInputValue[i-1] == '.') return 'alias must not contain two or more consequtive dots (..)';
        if ([' ', ' ', '(', ')', '<', '>', '[', ']', ':', ';', '\\', ',', '\"', '@'].includes(aliasInputValue[i])) return 'alias must not contain illegal characters';
    }

    return true
}