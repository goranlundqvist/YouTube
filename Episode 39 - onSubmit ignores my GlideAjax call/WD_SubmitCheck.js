/*
* Purpose: Tells the client if a submit is allowed. Returns 'true' or 'false' as text.
* The checkbox value stands in for a real server lookup.
* Release: Brazil (demo instance)
* */
var WD_SubmitCheck = Class.create();
WD_SubmitCheck.prototype = Object.extendsObject(global.AbstractAjaxProcessor, {

    canSubmit: function() {
        var deny = String(this.getParameter('sysparm_deny'));
        return (deny === 'true') ? 'false' : 'true';
    },

    type: 'WD_SubmitCheck'
});