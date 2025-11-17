sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageToast",
  "sap/m/MessageBox",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator"
], function (Controller, JSONModel, MessageToast, MessageBox, Filter, FilterOperator) {
  "use strict";

  return Controller.extend("sap.ui.demo.template.floorplans.analyticalListPage.AnalyticalListPage", {
    
    onInit: function () {
      // Load analytics data
      const oData = this._getAnalyticsData();
      const oModel = new JSONModel(oData);
      this.getView().setModel(oModel, "alp");
    },
    
    /**
     * Generate sample analytics data
     */
    _getAnalyticsData: function () {
      return {
        // Filters
        filters: {
          regions: [
            { key: "", text: "All Regions" },
            { key: "EMEA", text: "EMEA" },
            { key: "Americas", text: "Americas" },
            { key: "APAC", text: "APAC" }
          ],
          statuses: [
            { key: "", text: "All Statuses" },
            { key: "Completed", text: "Completed" },
            { key: "In Progress", text: "In Progress" },
            { key: "Pending", text: "Pending" },
            { key: "Cancelled", text: "Cancelled" }
          ]
        },
        
        // KPIs
        kpis: {
          totalRevenue: "2.4",
          revenueIndicator: "Up",
          currency: "M€",
          activeOrders: "156",
          ordersIndicator: "Down",
          avgOrderValue: "15.4",
          customerSatisfaction: "94"
        },
        
        // Charts Data
        charts: {
          revenueByRegion: [
            {
              region: "EMEA",
              revenue: "1.2",
              percentage: 100
            },
            {
              region: "Americas",
              revenue: "0.8",
              percentage: 67
            },
            {
              region: "APAC",
              revenue: "0.4",
              percentage: 33
            }
          ],
          ordersTrend: [
            { month: "Jan", value: 120, percentage: 71 },
            { month: "Feb", value: 135, percentage: 79 },
            { month: "Mar", value: 145, percentage: 85 },
            { month: "Apr", value: 160, percentage: 94 },
            { month: "May", value: 155, percentage: 91 },
            { month: "Jun", value: 170, percentage: 100 }
          ]
        },
        
        // Orders Table Data
        orders: [
          {
            orderNumber: "SO-10001",
            product: "Cloud Platform Subscription",
            customer: "Acme Corporation",
            region: "EMEA",
            orderValue: "45000",
            currency: "EUR",
            status: "Completed",
            orderDate: "2024-11-10"
          },
          {
            orderNumber: "SO-10002",
            product: "Analytics Suite License",
            customer: "Global Tech Inc",
            region: "Americas",
            orderValue: "32000",
            currency: "USD",
            status: "In Progress",
            orderDate: "2024-11-09"
          },
          {
            orderNumber: "SO-10003",
            product: "Integration Services",
            customer: "Asia Pacific Ltd",
            region: "APAC",
            orderValue: "28000",
            currency: "USD",
            status: "In Progress",
            orderDate: "2024-11-08"
          },
          {
            orderNumber: "SO-10004",
            product: "Mobile App Development",
            customer: "European Enterprises",
            region: "EMEA",
            orderValue: "55000",
            currency: "EUR",
            status: "Completed",
            orderDate: "2024-11-07"
          },
          {
            orderNumber: "SO-10005",
            product: "Data Warehouse Setup",
            customer: "North America Corp",
            region: "Americas",
            orderValue: "67000",
            currency: "USD",
            status: "Pending",
            orderDate: "2024-11-06"
          },
          {
            orderNumber: "SO-10006",
            product: "Security Assessment",
            customer: "Tech Solutions GmbH",
            region: "EMEA",
            orderValue: "18000",
            currency: "EUR",
            status: "Completed",
            orderDate: "2024-11-05"
          },
          {
            orderNumber: "SO-10007",
            product: "Cloud Migration",
            customer: "Pacific Innovations",
            region: "APAC",
            orderValue: "89000",
            currency: "USD",
            status: "In Progress",
            orderDate: "2024-11-04"
          },
          {
            orderNumber: "SO-10008",
            product: "Training Services",
            customer: "Latin America Systems",
            region: "Americas",
            orderValue: "12000",
            currency: "USD",
            status: "Cancelled",
            orderDate: "2024-11-03"
          },
          {
            orderNumber: "SO-10009",
            product: "Support Package Premium",
            customer: "Middle East Trading",
            region: "EMEA",
            orderValue: "25000",
            currency: "EUR",
            status: "Completed",
            orderDate: "2024-11-02"
          },
          {
            orderNumber: "SO-10010",
            product: "Custom Development",
            customer: "Australian Enterprises",
            region: "APAC",
            orderValue: "72000",
            currency: "AUD",
            status: "In Progress",
            orderDate: "2024-11-01"
          },
          {
            orderNumber: "SO-10011",
            product: "API Integration",
            customer: "Benelux Solutions",
            region: "EMEA",
            orderValue: "34000",
            currency: "EUR",
            status: "Pending",
            orderDate: "2024-10-31"
          },
          {
            orderNumber: "SO-10012",
            product: "IoT Platform License",
            customer: "US Manufacturing",
            region: "Americas",
            orderValue: "51000",
            currency: "USD",
            status: "Completed",
            orderDate: "2024-10-30"
          },
          {
            orderNumber: "SO-10013",
            product: "Machine Learning Services",
            customer: "Singapore Tech Hub",
            region: "APAC",
            orderValue: "95000",
            currency: "SGD",
            status: "In Progress",
            orderDate: "2024-10-29"
          },
          {
            orderNumber: "SO-10014",
            product: "Blockchain Integration",
            customer: "Nordic Group",
            region: "EMEA",
            orderValue: "78000",
            currency: "EUR",
            status: "Pending",
            orderDate: "2024-10-28"
          },
          {
            orderNumber: "SO-10015",
            product: "DevOps Consulting",
            customer: "Canadian Systems",
            region: "Americas",
            orderValue: "42000",
            currency: "CAD",
            status: "Completed",
            orderDate: "2024-10-27"
          }
        ]
      };
    },
    
    /**
     * Format status state for ObjectStatus
     */
    formatStatusState: function (status) {
      switch (status) {
        case "Completed":
          return "Success";
        case "In Progress":
          return "Information";
        case "Pending":
          return "Warning";
        case "Cancelled":
          return "Error";
        default:
          return "None";
      }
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
     * Apply filters
     */
    onFilterGo: function () {
      const oRegionFilter = this.byId("regionFilter");
      const oStatusFilter = this.byId("statusFilter");
      const oDateRangeFilter = this.byId("dateRangeFilter");
      const oTable = this.byId("ordersTable");
      
      const aFilters = [];
      
      // Region filter
      const sRegion = oRegionFilter.getSelectedKey();
      if (sRegion) {
        aFilters.push(new Filter("region", FilterOperator.EQ, sRegion));
      }
      
      // Status filter
      const sStatus = oStatusFilter.getSelectedKey();
      if (sStatus) {
        aFilters.push(new Filter("status", FilterOperator.EQ, sStatus));
      }
      
      // Date range filter
      const oDateRange = oDateRangeFilter.getDateValue();
      if (oDateRange) {
        // Add date filtering logic here
        MessageToast.show("Date filtering applied");
      }
      
      // Apply filters to table
      const oBinding = oTable.getBinding("items");
      oBinding.filter(aFilters);
      
      MessageToast.show("Filters applied");
    },
    
    /**
     * Clear all filters
     */
    onFilterClear: function () {
      this.byId("regionFilter").setSelectedKey("");
      this.byId("statusFilter").setSelectedKey("");
      this.byId("dateRangeFilter").setValue("");
      
      const oTable = this.byId("ordersTable");
      const oBinding = oTable.getBinding("items");
      oBinding.filter([]);
      
      MessageToast.show("Filters cleared");
    },
    
    /**
     * KPI press handler
     */
    onKPIPress: function (oEvent) {
      const sHeader = oEvent.getSource().getHeader();
      MessageToast.show("Drill down to " + sHeader);
    },
    
    /**
     * Search in table
     */
    onSearch: function (oEvent) {
      const sQuery = oEvent.getParameter("query") || oEvent.getParameter("newValue");
      const oTable = this.byId("ordersTable");
      const oBinding = oTable.getBinding("items");
      
      const aFilters = [];
      if (sQuery) {
        aFilters.push(new Filter({
          filters: [
            new Filter("orderNumber", FilterOperator.Contains, sQuery),
            new Filter("customer", FilterOperator.Contains, sQuery),
            new Filter("product", FilterOperator.Contains, sQuery)
          ],
          and: false
        }));
      }
      
      oBinding.filter(aFilters);
    },
    
    /**
     * Export to Excel
     */
    onExport: function () {
      MessageToast.show("Export to Excel - to be implemented");
    },
    
    /**
     * Table settings
     */
    onTableSettings: function () {
      MessageToast.show("Table settings - to be implemented");
    },
    
    /**
     * Order press handler
     */
    onOrderPress: function (oEvent) {
      const oItem = oEvent.getSource();
      const oContext = oItem.getBindingContext("alp");
      const sOrderNumber = oContext.getProperty("orderNumber");
      MessageToast.show("Navigate to order details: " + sOrderNumber);
    },
    
    /**
     * Edit order
     */
    onEditOrder: function (oEvent) {
      const oItem = oEvent.getSource().getParent().getParent();
      const oContext = oItem.getBindingContext("alp");
      const sOrderNumber = oContext.getProperty("orderNumber");
      MessageToast.show("Edit order: " + sOrderNumber);
    },
    
    /**
     * Delete order
     */
    onDeleteOrder: function (oEvent) {
      const oItem = oEvent.getSource().getParent().getParent();
      const oContext = oItem.getBindingContext("alp");
      const sOrderNumber = oContext.getProperty("orderNumber");
      
      MessageBox.confirm("Delete order " + sOrderNumber + "?", {
        title: "Delete Order",
        onClose: function (oAction) {
          if (oAction === MessageBox.Action.OK) {
            MessageToast.show("Order deleted: " + sOrderNumber);
          }
        }
      });
    }
  });
});

