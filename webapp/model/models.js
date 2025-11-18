sap.ui.define([
  "sap/ui/model/json/JSONModel",
  "sap/ui/Device"
], function (JSONModel, Device) {
  "use strict";

  return {
    createDeviceModel: function () {
      var deviceModel = new JSONModel(Device);
      deviceModel.setDefaultBindingMode("OneWay");
      return deviceModel;
    },

    createProductsModel: function () {
      var data = {
        products: [
          { id: 0, name: "Laptop Pro 15", price: 1899, currency: "EUR", stock: 12 },
          { id: 1, name: "Noise Canceling Headphones", price: 299, currency: "EUR", stock: 34 },
          { id: 2, name: "4K Monitor 27\"", price: 449, currency: "EUR", stock: 18 },
          { id: 3, name: "Mechanical Keyboard", price: 129, currency: "EUR", stock: 50 },
          { id: 4, name: "Wireless Mouse", price: 79, currency: "EUR", stock: 41 }
        ]
      };
      return new JSONModel(data);
    }
  };
});










