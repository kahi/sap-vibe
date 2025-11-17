sap.ui.define([
  "sap/ui/core/mvc/Controller"
], function (Controller) {
  "use strict";

  return Controller.extend("sap.ui.demo.template.controller.App", {
    
    onInit: function () {
      // Controller initialization
    },
    
    /**
     * Navigate to Object Page floorplan
     */
    onNavigateToObjectPage: function () {
      this.getOwnerComponent().getRouter().navTo("objectPage");
    },
    
    /**
     * Navigate to Analytical List Page floorplan
     */
    onNavigateToALP: function () {
      this.getOwnerComponent().getRouter().navTo("analyticalListPage");
    },
    
    /**
     * Navigate to List Report floorplan
     */
    onNavigateToListReport: function () {
      this.getOwnerComponent().getRouter().navTo("listReport");
    }
    
  });
});
