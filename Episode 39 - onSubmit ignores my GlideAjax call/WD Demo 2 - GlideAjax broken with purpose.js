/**
 * Catalog Client Script: WD Demo 2 - GlideAjax, broken on purpose
 * Type: onSubmit | UI Type: Mobile / Service Portal
 * Purpose: Shows that onSubmit does not wait for the GlideAjax answer.
 * Release: Brazil (demo instance)
 * Requirements: Script Include WD_SubmitCheck, catalog variable deny_submit
 * Status: UNTESTED
 */
function onSubmit() {
    var ga = new GlideAjax('WD_SubmitCheck');
    ga.addParam('sysparm_name', 'canSubmit');
    ga.addParam('sysparm_deny', g_form.getValue('deny_submit'));

    ga.getXMLAnswer(function(answer) {
        if (answer === 'false') {
            g_form.addErrorMessage('Denied by the server.');
            return false; // too late: this return goes to the callback, not to onSubmit
        }
    });

    // onSubmit ends here with no return value, so the form submits
}