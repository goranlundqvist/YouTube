/**
 * Catalog Client Script: WD Demo 3 - GlideAjax with flag
 * Type: onSubmit | UI Type: Mobile / Service Portal
 * Purpose: Blocks the first submit, asks the server, then submits again if allowed.
 * Release: Brazil (demo instance)
 * Requirements: Script Include WD_SubmitCheck, catalog variable deny_submit
 * Note: g_form.ajaxComplete is our own flag, not an official property.
 */
function onSubmit() {
    // Second pass: the server said yes. Reset the flag and let the form go.
    if (g_form.WitchDoctor) {
        g_form.WitchDoctor = false;
        return true;
    }

    // First pass: ask the server, and stop the form for now.
    askServer();
    return false;
}

function askServer() {
    var ga = new GlideAjax('WD_SubmitCheck');
    ga.addParam('sysparm_name', 'canSubmit');
    ga.addParam('sysparm_deny', g_form.getValue('deny_submit'));

    ga.getXMLAnswer(function(answer) {
        if (answer === 'true') {
            g_form.WitchDoctor = true;
            g_form.submit(); // calls onSubmit again
        } else {
            g_form.addErrorMessage('Denied by the server through GlideAjax call.');
        }
    });
}