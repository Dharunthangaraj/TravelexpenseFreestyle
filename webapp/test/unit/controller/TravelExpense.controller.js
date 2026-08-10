/*global QUnit*/

sap.ui.define([
	"expense/controller/TravelExpense.controller"
], function (Controller) {
	"use strict";

	QUnit.module("TravelExpense Controller");

	QUnit.test("I should test the TravelExpense controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
