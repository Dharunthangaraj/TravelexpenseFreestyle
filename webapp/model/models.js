sap.ui.define([
    "sap/ui/model/json/JSONModel"
], function (JSONModel) {
    "use strict";

    return {
        createExpenseModel: function () {
            return new JSONModel("model/expense.json");
        }
    };
});