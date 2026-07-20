$(function () {
  window.jsPDF = window.jspdf.jsPDF;

  var gridInstance  = InitGrid('data-grid');
  var chartInstance = InitChart('chart');
  InitGridExport(gridInstance, chartInstance);
});

function InitGrid(id) {
  return $('#' + id).dxDataGrid({
    dataSource:  employees,
    showBorders: true,
    keyExpr:     'ID',
    columns: [
      'FirstName',
      'LastName',
      'City',
      'State',
      { dataField: 'Position', width: 130 }
    ]
  }).dxDataGrid('instance');
}
