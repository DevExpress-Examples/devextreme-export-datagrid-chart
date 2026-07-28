$(function () {
  window.jsPDF = window.jspdf.jsPDF;

  var gridInstance  = InitGrid('data-grid');
  var chartInstance = InitChart('chart');
  InitGridExport(gridInstance, chartInstance);
});

function InitGrid(id) {
  return $('#' + id).dxDataGrid({
    dataSource:  stateProducts,
    showBorders: true,
    keyExpr:     'state',
    columns: [
      { dataField: 'state', caption: 'State' },
      { dataField: 'year2004', caption: '2004' },
      { dataField: 'year2001', caption: '2001' },
      { dataField: 'year1998', caption: '1998' }
    ]
  }).dxDataGrid('instance');
}
