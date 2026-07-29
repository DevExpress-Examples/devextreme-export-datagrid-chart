$(function () {
  window.jsPDF = window.jspdf.jsPDF;

  var gridInstance  = InitGrid('data-grid');
  var chartInstance = InitChart('chart');
  InitExportUI(gridInstance, chartInstance);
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

function InitChart(id) {
  return $('#' + id).dxChart({
    dataSource: stateProducts,
    commonSeriesSettings: {
      argumentField: 'state',
      type: 'bar',
      hoverMode: 'allArgumentPoints',
      selectionMode: 'allArgumentPoints',
      label: {
        visible: true,
        format: { type: 'fixedPoint', precision: 0 }
      }
    },
    series: [
      { valueField: 'year2004', name: '2004' },
      { valueField: 'year2001', name: '2001' },
      { valueField: 'year1998', name: '1998' }
    ],
    title: 'Gross State Product within the Great Lakes Region',
    legend: { verticalAlignment: 'top', horizontalAlignment: 'right' },
    export: { enabled: true },
    onPointClick: function (e) { e.target.select(); }
  }).dxChart('instance');
}
