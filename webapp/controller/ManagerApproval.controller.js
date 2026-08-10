sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {

    "use strict";

    return Controller.extend("expense.controller.ManagerApproval", {

        onApprove: function (oEvent) {

            var oItem = oEvent.getSource()
                .getParent()
                .getParent();

            var oContext = oItem.getBindingContext("expense");

            var sPath = oContext.getPath();

            var oModel = this.getOwnerComponent()
                .getModel("expense");

            oModel.setProperty(sPath + "/status", "Approved");

            MessageToast.show("Expense Approved");
        },

        onReject: function (oEvent) {

            var oItem = oEvent.getSource()
                .getParent()
                .getParent();

            var oContext = oItem.getBindingContext("expense");

            var sPath = oContext.getPath();

            var oModel = this.getOwnerComponent()
                .getModel("expense");

            oModel.setProperty(sPath + "/status", "Rejected");

            MessageToast.show("Expense Rejected");
        },
        onSearch: function (oEvent) {

            var sValue = oEvent.getParameter("newValue");

            var oBinding =
                this.byId("approvalTable")
                .getBinding("items");

            var oFilter =
                new sap.ui.model.Filter(
                    "employee",
                    sap.ui.model.FilterOperator.Contains,
                    sValue
                );

            oBinding.filter([oFilter]);
        }
    });
});