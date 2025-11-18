sap.ui.define([
  "sap/ui/mdc/FilterBarDelegate"
], function (FilterBarDelegate) {
  "use strict";

  const JSONFilterBarDelegate = Object.assign({}, FilterBarDelegate);

  // Since FilterFields are explicitly defined in XML, return empty array
  // to prevent FilterBar from auto-creating fields that might not have labels
  JSONFilterBarDelegate.fetchProperties = function (oFilterBar) {
    return Promise.resolve([]);
  };

  return JSONFilterBarDelegate;
}, true);

