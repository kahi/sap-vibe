sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageToast",
  "sap/m/MessageBox"
], function (Controller, JSONModel, MessageToast, MessageBox) {
  "use strict";

  return Controller.extend("sap.ui.demo.template.floorplans.objectPage.ObjectPage", {
    
    onInit: function () {
      // Load sample data
      const oData = this._getEmployeeData();
      const oModel = new JSONModel(oData);
      this.getView().setModel(oModel, "data");
    },
    
    /**
     * Sample employee data following Object Page pattern
     */
    _getEmployeeData: function () {
      return {
        employee: {
          id: "E001234",
          name: "Sarah Johnson",
          firstName: "Sarah",
          lastName: "Johnson",
          title: "Senior Software Engineer",
          photo: "https://ui5.sap.com/test-resources/sap/m/images/Woman_avatar_02.png",
          department: "Engineering",
          email: "sarah.johnson@company.com",
          phone: "+1 555 123 4567",
          hireDate: "2018-03-15",
          
          // Personal Information
          dateOfBirth: "1990-05-20",
          nationality: "United States",
          maritalStatus: "Single",
          gender: "Female",
          
          // Contact Information
          address: {
            street: "123 Tech Street",
            city: "San Francisco",
            postalCode: "94105",
            country: "USA"
          },
          emergencyContact: "Michael Johnson",
          emergencyPhone: "+1 555 987 6543",
          
          // Employment Details
          jobTitle: "Senior Software Engineer",
          employmentType: "Full-time",
          workLocation: "San Francisco HQ",
          manager: "John Smith",
          salary: 125000,
          salaryCurrency: "USD",
          
          // Performance Reviews
          performanceReviews: [
            {
              reviewDate: "2024-01-15",
              reviewPeriod: "2023 Annual",
              rating: "Excellent",
              reviewer: "John Smith",
              comments: "Outstanding performance, exceeded all goals"
            },
            {
              reviewDate: "2023-01-10",
              reviewPeriod: "2022 Annual",
              rating: "Good",
              reviewer: "John Smith",
              comments: "Strong technical skills, good team collaboration"
            },
            {
              reviewDate: "2022-01-12",
              reviewPeriod: "2021 Annual",
              rating: "Excellent",
              reviewer: "Jane Doe",
              comments: "Exceptional leadership on key projects"
            }
          ],
          
          // Documents
          documents: [
            {
              id: "DOC001",
              name: "Employment Contract",
              description: "Signed employment contract",
              uploadDate: "2018-03-01"
            },
            {
              id: "DOC002",
              name: "Performance Review 2023",
              description: "Annual performance review document",
              uploadDate: "2024-01-15"
            },
            {
              id: "DOC003",
              name: "Certifications",
              description: "Professional certifications and training",
              uploadDate: "2023-06-20"
            }
          ]
        }
      };
    },
    
    /**
     * Formatter for performance rating state
     */
    formatRatingState: function (rating) {
      switch (rating) {
        case "Excellent":
          return "Success";
        case "Good":
          return "Information";
        case "Needs Improvement":
          return "Warning";
        default:
          return "None";
      }
    },
    
    /**
     * Edit button handler
     */
    onEdit: function () {
      MessageToast.show("Edit functionality - to be implemented");
    },
    
    /**
     * Delete button handler
     */
    onDelete: function () {
      MessageBox.confirm("Are you sure you want to delete this employee record?", {
        title: "Delete Employee",
        onClose: function (oAction) {
          if (oAction === MessageBox.Action.OK) {
            MessageToast.show("Employee record deleted");
            // Navigate back or to list
          }
        }
      });
    },
    
    /**
     * Share button handler
     */
    onShare: function () {
      MessageToast.show("Share functionality - to be implemented");
    },
    
    /**
     * Manager link handler
     */
    onManagerPress: function () {
      MessageToast.show("Navigate to manager's profile - to be implemented");
    },
    
    /**
     * Document press handler
     */
    onDocumentPress: function (oEvent) {
      const oItem = oEvent.getSource();
      const sDocumentName = oItem.getTitle();
      MessageToast.show("Open document: " + sDocumentName);
    }
  });
});

