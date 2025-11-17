sap.ui.define([
  "sap/ui/mdc/FilterBarDelegate"
], function (FilterBarDelegate) {
  "use strict";

  const JSONFilterBarDelegate = Object.assign({}, FilterBarDelegate);

  JSONFilterBarDelegate.fetchProperties = function (oFilterBar) {
    return Promise.resolve([
      {
        name: "name",
        label: "Name",
        dataType: "sap.ui.model.type.String"
      },
      {
        name: "description",
        label: "Description",
        dataType: "sap.ui.model.type.String"
      }
    ]);
  };

  return JSONFilterBarDelegate;
}, true);

