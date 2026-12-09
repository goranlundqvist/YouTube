/**
 * Catalog Client Script: WD Demo 1 - Plain check
 * Type: onSubmit | UI Type: Mobile / Service Portal
 * Purpose: Blocks submit when deny_submit is checked. No server call.
 * Release: Brazil (demo instance)
 * Requirements: Catalog variable deny_submit (checkbox)
 * Status: UNTESTED
 */
function onSubmit() {
    if (g_form.getValue('deny_submit') === 'true') {
        g_form.addErrorMessage('Submit is denied because the checkbox is ticked.');
        return false;
    }
    return true;
}