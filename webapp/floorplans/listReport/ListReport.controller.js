sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageToast",
  "sap/m/MessageBox",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator",
  "sap/ui/model/type/Date"
], function (Controller, JSONModel, MessageToast, MessageBox, Filter, FilterOperator, DateType) {
  "use strict";

  return Controller.extend("sap.ui.demo.template.floorplans.listReport.ListReport", {
    
    onInit: function () {
      // Load list report data
      const oData = this._getListReportData();
      const oModel = new JSONModel(oData);
      this.getView().setModel(oModel, "listReport");
      
      // Initialize filter conditions model for MDC FilterBar
      const oFilterModel = new JSONModel({
        conditions: {
          name: [],
          description: []
        }
      });
      this.getView().setModel(oFilterModel, "$filters");
      
      // Wait for FilterBar to be ready
      this.getView().addEventDelegate({
        onAfterRendering: function() {
          const oFilterBar = this.byId("filterBar");
          if (oFilterBar) {
            // Ensure FilterBar is initialized
            oFilterBar.initialized().then(function() {
              console.log("FilterBar initialized successfully");
            }).catch(function(oError) {
              console.error("FilterBar initialization error:", oError);
            });
          }
        }.bind(this)
      });
    },
    
    /**
     * Generate sample list report data
     */
    _getListReportData: function () {
      return {
        forms: [
          {
            name: "IntegrationTest",
            type: "Form",
            description: "Simple Form for Integration Testing /w JUnit",
            lastChangedBy: "tester_grdc_7",
            lastChangedOn: "2023-01-17T16:29:37"
          },
          {
            name: "Demo Form",
            type: "Form",
            description: "Demo Forms",
            lastChangedBy: "tester_grdc_12",
            lastChangedOn: "2021-06-01T08:36:14"
          },
          {
            name: "REAL_BIG_FORM",
            type: "Form",
            description: "Performance Test",
            lastChangedBy: "TESTER_GRDC_10",
            lastChangedOn: "2023-02-22T14:51:40"
          }
        ]
      };
    },
    
    /**
     * Navigate back
     */
    onNavBack: function () {
      window.history.go(-1);
    },
    
    /**
     * Refresh data
     */
    onRefresh: function () {
      MessageToast.show("Data refreshed");
    },
    
    /**
     * Settings
     */
    onSettings: function () {
      MessageToast.show("Settings - to be implemented");
    },
    
    /**
     * Handle filter bar search
     */
    onFilterSearch: function (oEvent) {
      const oFilterBar = oEvent.getSource();
      
      // Get filter conditions from FilterBar
      const mConditions = oFilterBar.getConditions();
      
      // Log conditions for debugging
      console.log("Filter conditions:", mConditions);
      
      MessageToast.show("Filters applied - " + JSON.stringify(mConditions));
    },
    
    /**
     * Create form
     */
    onCreate: function () {
      MessageToast.show("Create form - to be implemented");
    },
    
    /**
     * Copy form
     */
    onCopyForm: function () {
      MessageToast.show("Copy form - to be implemented");
    },
    
    /**
     * Move down
     */
    onMoveDown: function () {
      MessageToast.show("Move down - to be implemented");
    },
    
    /**
     * Delete
     */
    onDelete: function () {
      const oTable = this.byId("formsTable");
      const aSelectedItems = oTable.getSelectedItems();
      
      if (aSelectedItems.length === 0) {
        MessageToast.show("Please select items to delete");
        return;
      }
      
      MessageBox.confirm("Delete " + aSelectedItems.length + " selected item(s)?", {
        title: "Delete Forms",
        onClose: function (oAction) {
          if (oAction === MessageBox.Action.OK) {
            MessageToast.show("Items deleted");
          }
        }
      });
    },
    
    /**
     * Table settings
     */
    onTableSettings: function () {
      MessageToast.show("Table settings - to be implemented");
    },
    
    /**
     * Search in table
     */
    onSearch: function (oEvent) {
      const sQuery = oEvent.getParameter("query") || oEvent.getParameter("newValue");
      const oTable = this.byId("formsTable");
      const oBinding = oTable.getBinding("items");
      
      const aFilters = [];
      if (sQuery) {
        aFilters.push(new Filter({
          filters: [
            new Filter("name", FilterOperator.Contains, sQuery),
            new Filter("description", FilterOperator.Contains, sQuery),
            new Filter("lastChangedBy", FilterOperator.Contains, sQuery)
          ],
          and: false
        }));
      }
      
      oBinding.filter(aFilters);
    },
    
    /**
     * Form press handler
     */
    onFormPress: function (oEvent) {
      const oItem = oEvent.getSource();
      const oContext = oItem.getBindingContext("listReport");
      const sFormName = oContext.getProperty("name");
      MessageToast.show("Navigate to form details: " + sFormName);
    }
  });
});

