sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (
    Controller,
    JSONModel
) {

    "use strict";

    return Controller.extend(
        "expense.controller.Analytics",
        {

            onInit: function () {

                var oChartData = {

                    CategoryData: [

                        {
                            Category: "Flight",
                            Amount: 28600
                        },

                        {
                            Category: "Hotel",
                            Amount: 16700
                        },

                        {
                            Category: "Food",
                            Amount: 4700
                        },

                        {
                            Category: "Taxi",
                            Amount: 2220
                        }

                    ]
                };

                var oChartModel =
                    new JSONModel(oChartData);

                this.getView().setModel(
                    oChartModel,
                    "chart"
                );

            }

        }
    );

});