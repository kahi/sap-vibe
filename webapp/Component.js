sap.ui.define([
  "sap/ui/core/UIComponent",
  "sap/ui/model/json/JSONModel",
  "sap/ui/Device",
  "./model/models"
], function (UIComponent, JSONModel, Device, models) {
  "use strict";

  return UIComponent.extend("sap.ui.demo.template.Component", {
    metadata: {
      interfaces: ["sap.ui.core.IAsyncContentCreation"],
      manifest: "json"
    },

    init: function () {
      UIComponent.prototype.init.apply(this, arguments);

      this.setModel(models.createDeviceModel(), "device");

      this.getRouter().initialize();
    }
  });
});








