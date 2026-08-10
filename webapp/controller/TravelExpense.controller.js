sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (
    Controller,
    MessageToast,
    Filter,
    FilterOperator
) {

    "use strict";

    return Controller.extend("expense.controller.TravelExpense", {

        onInit: function () {

        },

        onSubmit: function () {

            var oModel = this.getOwnerComponent().getModel("expense");

            var aExpenses = oModel.getProperty("/expenses");

            if (!aExpenses) {
                aExpenses = [];
                oModel.setProperty("/expenses", aExpenses);
            }

            var sEmployee = this.byId("empName").getValue();
            var sCategory = this.byId("category").getSelectedKey();
            var sDate = this.byId("expenseDate").getValue();
            var sLocation = this.byId("location").getValue();
            var sAmount = this.byId("amount").getValue();

            if (
                !sEmployee ||
                !sCategory ||
                !sDate ||
                !sLocation ||
                !sAmount
            ) {

                MessageToast.show("Please fill all fields");
                return;
            }

            aExpenses.push({

                id: "EXP" + Date.now(),

                employee: sEmployee,

                category: sCategory,

                date: sDate,

                location: sLocation,

                amount: Number(sAmount),

                status: "Pending"

            });

            oModel.refresh(true);

            this.byId("empName").setValue("");
            this.byId("category").setSelectedKey("");
            this.byId("expenseDate").setValue("");
            this.byId("location").setValue("");
            this.byId("amount").setValue("");

            MessageToast.show("Expense Submitted Successfully");
        },

        onSearch: function (oEvent) {

            var sValue = oEvent.getParameter("newValue");

            var oBinding =
                this.byId("expenseTable")
                    .getBinding("items");

            var aFilters = [];

            if (sValue) {

                aFilters.push(
                    new Filter(
                        "employee",
                        FilterOperator.Contains,
                        sValue
                    )
                );
            }

            oBinding.filter(aFilters);
        },

        onGoToApproval: function () {

            this.getOwnerComponent()
                .getRouter()
                .navTo("approval");
        },

        onGoToAnalytics: function () {

            this.getOwnerComponent()
                .getRouter()
                .navTo("analytics");
        }

    });

});