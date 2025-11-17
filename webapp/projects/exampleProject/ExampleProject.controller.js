sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
  "use strict";

  return Controller.extend("sap.ui.demo.template.projects.exampleProject.ExampleProject", {
    
    onInit: function () {
      // Initialize the view with any required data
      const oData = {
        project: {
          name: "Example Project",
          status: "Active",
          description: "A new SAPUI5 project prototype ready for customization."
        }
      };
      
      const oModel = new JSONModel(oData);
      this.getView().setModel(oModel, "data");
    },
    
    /**
     * Navigation back handler
     */
    onNavBack: function () {
      const oHistory = sap.ui.core.routing.History.getInstance();
      const sPreviousHash = oHistory.getPreviousHash();
      
      if (sPreviousHash !== undefined) {
        window.history.go(-1);
      } else {
        const oRouter = this.getOwnerComponent().getRouter();
        oRouter.navTo("home", {}, true);
      }
    },
    
    /**
     * Action button press handler
     */
    onActionPress: function () {
      MessageToast.show("Action button pressed - customize this handler for your needs");
    }
  });
});

