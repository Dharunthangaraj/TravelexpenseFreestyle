sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel"
], function (UIComponent, JSONModel) {
    "use strict";

    return UIComponent.extend("expense.Component", {

        metadata: {
            manifest: "json"
        },

        init: function () {

            UIComponent.prototype.init.apply(this, arguments);

            var oModel = new JSONModel();

            oModel.loadData(
                sap.ui.require.toUrl("expense/model/expense.json")
            );

            this.setModel(oModel, "expense");

            this.getRouter().initialize();
        }
    });
});