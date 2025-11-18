sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageToast",
  "sap/m/MessageBox",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator",
  "sap/ui/model/Sorter",
  "sap/ui/model/type/Date"
], function (Controller, JSONModel, MessageToast, MessageBox, Filter, FilterOperator, Sorter, DateType) {
  "use strict";

  return Controller.extend("sap.ui.demo.template.floorplans.listReport.ListReport", {
    
    onInit: function () {
      // Load list report data
      const oData = this._getListReportData();
      const oModel = new JSONModel(oData);
      this.getView().setModel(oModel);
      
      // Also set listReport model for backward compatibility
      this.getView().setModel(oModel, "listReport");
      
      // Initialize filter conditions model for MDC FilterBar
      const oFilterModel = new JSONModel({
        conditions: {
          name: [],
          description: [],
          category: []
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
        ProductCollection: [
          {
            Name: "MacBook Air 13\" (M3)",
            Category: "Laptops",
            ProductPicUrl: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba13-m3-spacegray-select-202310?wid=400&hei=400&fmt=jpeg&qlt=90&.v=1697230830209",
            Quantity: 25,
            DeliveryDateStr: "15/12/2024",
            Price: 1099,
            Currency: "USD",
            OrdersLastMonth: 42,
            LastOrderOn: "05/12/2024",
            LastOrderBy: "John Smith"
          },
          {
            Name: "MacBook Air 15\" (M3)",
            Category: "Laptops",
            ProductPicUrl: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba15-m3-spacegray-select-202310?wid=400&hei=400&fmt=jpeg&qlt=90&.v=1697230831093",
            Quantity: 18,
            DeliveryDateStr: "20/12/2024",
            Price: 1299,
            Currency: "USD",
            OrdersLastMonth: 28,
            LastOrderOn: "10/12/2024",
            LastOrderBy: "Sarah Johnson"
          },
          {
            Name: "MacBook Pro 14\" (M3 Pro)",
            Category: "Laptops",
            ProductPicUrl: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=400&hei=400&fmt=jpeg&qlt=90&.v=1697230830209",
            Quantity: 12,
            DeliveryDateStr: "10/12/2024",
            Price: 1999,
            Currency: "USD",
            OrdersLastMonth: 15,
            LastOrderOn: "08/12/2024",
            LastOrderBy: "Michael Brown"
          },
          {
            Name: "MacBook Pro 16\" (M3 Pro)",
            Category: "Laptops",
            ProductPicUrl: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-spacegray-select-202310?wid=400&hei=400&fmt=jpeg&qlt=90&.v=1697230830209",
            Quantity: 8,
            DeliveryDateStr: "18/12/2024",
            Price: 2499,
            Currency: "USD",
            OrdersLastMonth: 9,
            LastOrderOn: "12/12/2024",
            LastOrderBy: "Emily Davis"
          },
          {
            Name: "MacBook Pro 14\" (M3 Max)",
            Category: "Laptops",
            ProductPicUrl: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=400&hei=400&fmt=jpeg&qlt=90&.v=1697230830209",
            Quantity: 5,
            DeliveryDateStr: "25/12/2024",
            Price: 3199,
            Currency: "USD",
            OrdersLastMonth: 6,
            LastOrderOn: "15/12/2024",
            LastOrderBy: "David Wilson"
          }
        ],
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
      const oTable = this.byId("table");
      const oBinding = oTable.getBinding("items");
      
      if (!oBinding) {
        return;
      }
      
      // Get filter conditions from FilterBar
      const mConditions = oFilterBar.getConditions();
      
      // Log conditions for debugging
      console.log("Filter conditions:", mConditions);
      
      // Build filters array
      const aFilters = [];
      
      // Process Name filter
      if (mConditions.name && mConditions.name.length > 0) {
        const oNameCondition = mConditions.name[0];
        if (oNameCondition && oNameCondition.values && oNameCondition.values.length > 0) {
          const sNameValue = oNameCondition.values[0];
          if (sNameValue) {
            aFilters.push(new Filter("Name", FilterOperator.Contains, sNameValue));
          }
        }
      }
      
      // Process Description filter
      if (mConditions.description && mConditions.description.length > 0) {
        const oDescriptionCondition = mConditions.description[0];
        if (oDescriptionCondition && oDescriptionCondition.values && oDescriptionCondition.values.length > 0) {
          const sDescriptionValue = oDescriptionCondition.values[0];
          if (sDescriptionValue) {
            aFilters.push(new Filter("Description", FilterOperator.Contains, sDescriptionValue));
          }
        }
      }
      
      // Process Category filter
      if (mConditions.category && mConditions.category.length > 0) {
        const oCategoryCondition = mConditions.category[0];
        if (oCategoryCondition && oCategoryCondition.values && oCategoryCondition.values.length > 0) {
          const sCategoryValue = oCategoryCondition.values[0];
          if (sCategoryValue) {
            aFilters.push(new Filter("Category", FilterOperator.Contains, sCategoryValue));
          }
        }
      }
      
      // Apply filters to table binding
      oBinding.filter(aFilters);
      
      // Show message with filter count
      const iFilterCount = aFilters.length;
      if (iFilterCount > 0) {
        MessageToast.show(iFilterCount + " filter(s) applied");
      } else {
        MessageToast.show("All filters cleared");
      }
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
    },
    
    /**
     * Sort by delivery date
     */
    sortDeliveryDate: function (oEvent) {
      const oTable = this.byId("table");
      const oBinding = oTable.getBinding("items");
      if (oBinding) {
        const oSorter = new Sorter("DeliveryDateStr", false);
        oBinding.sort([oSorter]);
      }
    },
    
    /**
     * Sort ascending across Categories and Name
     */
    sortCategoriesAndName: function () {
      const oTable = this.byId("table");
      const oBinding = oTable.getBinding("items");
      if (oBinding) {
        const aSorters = [
          new Sorter("Category", false),
          new Sorter("Name", false)
        ];
        oBinding.sort(aSorters);
        MessageToast.show("Sorted by Category and Name");
      }
    },
    
    /**
     * Sort Categories in addition to current sorting
     */
    sortCategories: function () {
      const oTable = this.byId("table");
      const oBinding = oTable.getBinding("items");
      if (oBinding) {
        const aSorters = oBinding.aSorters || [];
        
        // Check if Category sorter already exists
        const bHasCategorySorter = aSorters.some(function(oSorter) {
          return oSorter.sPath === "Category";
        });
        
        if (!bHasCategorySorter) {
          aSorters.push(new Sorter("Category", false));
          oBinding.sort(aSorters);
          MessageToast.show("Added Category sorting");
        } else {
          MessageToast.show("Category sorting already applied");
        }
      }
    },
    
    /**
     * Clear all sortings
     */
    clearAllSortings: function () {
      const oTable = this.byId("table");
      const oBinding = oTable.getBinding("items");
      if (oBinding) {
        oBinding.sort([]);
        // Clear sort indicators on all columns
        oTable.getColumns().forEach(function(oColumn) {
          oColumn.setSorted(false);
          oColumn.setSortOrder("None");
        });
        MessageToast.show("All sortings cleared");
      }
    },
    
    /**
     * Handle column header sort event
     */
    onSort: function (oEvent) {
      const oColumn = oEvent.getParameter("column");
      const sSortProperty = oColumn.getSortProperty();
      const sCurrentSortOrder = oColumn.getSortOrder();
      
      const oTable = this.byId("table");
      const oBinding = oTable.getBinding("items");
      
      if (oBinding && sSortProperty) {
        // Determine new sort order: None -> Ascending -> Descending -> None
        let sNewSortOrder;
        let bDescending = false;
        
        if (sCurrentSortOrder === "None" || sCurrentSortOrder === "Descending") {
          sNewSortOrder = "Ascending";
          bDescending = false;
        } else {
          sNewSortOrder = "Descending";
          bDescending = true;
        }
        
        // Clear sort indicators on all columns except the clicked one
        oTable.getColumns().forEach(function(oCol) {
          if (oCol !== oColumn) {
            oCol.setSorted(false);
            oCol.setSortOrder("None");
          } else {
            oCol.setSorted(true);
            oCol.setSortOrder(sNewSortOrder);
          }
        });
        
        // Apply sorting
        const oSorter = new Sorter(sSortProperty, bDescending);
        oBinding.sort([oSorter]);
      }
    },
    
    /**
     * Format price with currency
     */
    formatPrice: function (fPrice, sCurrency) {
      if (!fPrice) {
        return "";
      }
      const sFormattedPrice = fPrice.toLocaleString("en-US", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      });
      return sCurrency ? sCurrency + " " + sFormattedPrice : sFormattedPrice;
    },
    
    /**
     * Handle image press - open full image in new window
     */
    onImagePress: function (oEvent) {
      const oAvatar = oEvent.getSource();
      const sImageUrl = oAvatar.getSrc();
      if (sImageUrl) {
        window.open(sImageUrl, "_blank");
      }
    }
  });
});

