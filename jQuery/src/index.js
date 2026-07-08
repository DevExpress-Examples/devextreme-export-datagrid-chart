$(function () {
  window.jsPDF = window.jspdf.jsPDF;

  var gridInstance  = InitGrid('data-grid');
  var chartInstance = InitChart('chart');
  InitPdfPopup(gridInstance, chartInstance);
  InitExcelPopup(gridInstance, chartInstance);
  InitButtons();
});

function AddChartToPDF(pdfDoc, element, x, y, sourceW, sourceH) {
  var chartInstance = $(element).dxChart('instance');

  chartInstance.option('export.enabled', false);

  var pageWidth = pdfDoc.internal.pageSize.getWidth();
  var pageHeight = pdfDoc.internal.pageSize.getHeight();

  var maxW = pageWidth - x * 2;
  var maxH = pageHeight - y - 30;

  var ratio = Math.min(maxW / sourceW, maxH / sourceH);
  var scaledW = sourceW * ratio;
  var scaledH = sourceH * ratio;

  return htmlToImage.toPng(element, {
    cacheBust: true,
    backgroundColor: '#ffffff',
    skipFonts: true
  })
  .then(function(dataUrl) {
    pdfDoc.addImage(dataUrl, 'PNG', x, y, scaledW, scaledH);
  })
  .finally(function() {
    chartInstance.option('export.enabled', true);
  });
}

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

function InitChart(id) {
  return $('#' + id).dxChart({
    dataSource: dataSource,
    commonSeriesSettings: {
      argumentField: 'state',
      type:          'bar',
      hoverMode:     'allArgumentPoints',
      selectionMode: 'allArgumentPoints',
      label: {
        visible: true,
        format:  { type: 'fixedPoint', precision: 0 }
      }
    },
    series: [
      { valueField: 'year2004', name: '2004' },
      { valueField: 'year2001', name: '2001' },
      { valueField: 'year1998', name: '1998' }
    ],
    title:  'Gross State Product within the Great Lakes Region',
    legend: { verticalAlignment: 'center', horizontalAlignment: 'right' },
    export: { enabled: true },
    onPointClick: function (e) { e.target.select(); }
  }).dxChart('instance');
}

function InitButtons() {
  $('#btnExportPdf').dxButton({
    text:        'Export to PDF',
    icon:        'exportpdf',
    type:        'default',
    stylingMode: 'contained',
    onClick: function () {
      $('#pdfPopup').dxPopup('instance').show();
    }
  });

  $('#btnExportExcel').dxButton({
    text:        'Export to Excel',
    icon:        'xlsxfile',
    type:        'success',
    stylingMode: 'contained',
    onClick: function () {
      $('#excelPopup').dxPopup('instance').show();
    }
  });
}

var pdfFormData = { pageSize: 'A4', orientation: 'p' };

function InitPdfPopup(gridInstance, chartInstance) {
  $('#pdfPopup').dxPopup({
    title:           'Export to PDF',
    visible:         false,
    width:           380,
    height:          'auto',
    showCloseButton: true,
    contentTemplate: function (contentElement) {
      $('<div id="pdfForm"></div>').appendTo(contentElement).dxForm({
        formData:      pdfFormData,
        labelLocation: 'top',
        colCount:      1,
        items: [
          {
            dataField:  'pageSize',
            label:      { text: 'Page Format' },
            editorType: 'dxSelectBox',
            editorOptions: {
              items: ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'Letter', 'Legal']
            }
          },
          {
            dataField:  'orientation',
            label:      { text: 'Orientation' },
            editorType: 'dxSelectBox',
            editorOptions: {
              dataSource: [
                { text: 'Portrait',  value: 'p' },
                { text: 'Landscape', value: 'l' }
              ],
              displayExpr: 'text',
              valueExpr:   'value'
            }
          }
        ]
      });
    },
    toolbarItems: [
      {
        widget:   'dxButton',
        toolbar:  'bottom',
        location: 'after',
        options: {
          text:        'Export',
          type:        'default',
          stylingMode: 'contained',
          onClick: function () {
            var data = $('#pdfForm').dxForm('instance').option('formData');
            exportGridToPDF(data.pageSize, data.orientation, gridInstance, chartInstance);
            $('#pdfPopup').dxPopup('instance').hide();
          }
        }
      },
      {
        widget:   'dxButton',
        toolbar:  'bottom',
        location: 'after',
        options: {
          text:    'Cancel',
          onClick: function () {
            $('#pdfPopup').dxPopup('instance').hide();
          }
        }
      }
    ]
  });
}

function exportGridToPDF(pageSize, orientation, grid, chart) {
  var pdfDoc = new jsPDF(orientation, 'pt', pageSize.toLowerCase());
  var colW   = 100;

  DevExpress.pdfExporter.exportDataGrid({
    jsPDFDocument: pdfDoc,
    component:     grid,
    topLeft:       { x: 10, y: 15 },
    columnWidths:  [colW, colW, colW, colW, colW]
  }).then(function () {
    var chartEl = chart.element()[0];
    return AddChartToPDF(pdfDoc, chartEl, 50, 300, chartEl.scrollWidth, chartEl.scrollHeight);
  }).then(function () {
    pdfDoc.save('filePDF.pdf');
  });
}

var excelFormData = { fileName: 'DataGrid', imageCol: 1, imageRow: 1 };

function InitExcelPopup(gridInstance, chartInstance) {
  $('#excelPopup').dxPopup({
    title:           'Export to Excel',
    visible:         false,
    width:           380,
    height:          'auto',
    showCloseButton: true,
    contentTemplate: function (contentElement) {
      $('<div id="excelForm"></div>').appendTo(contentElement).dxForm({
        formData:      excelFormData,
        labelLocation: 'top',
        colCount:      1,
        items: [
          {
            dataField:  'fileName',
            label:      { text: 'File Name' },
            editorType: 'dxTextBox',
            editorOptions: { placeholder: 'Enter file name' }
          },
          {
            itemType: 'group',
            caption:  'Chart Image Offset from DataGrid (cells)',
            colCount: 2,
            items: [
              {
                dataField:  'imageCol',
                label:      { text: 'Column Offset' },
                editorType: 'dxNumberBox',
                editorOptions: { min: 0, showSpinButtons: true }
              },
              {
                dataField:  'imageRow',
                label:      { text: 'Row Offset' },
                editorType: 'dxNumberBox',
                editorOptions: { min: 0, showSpinButtons: true }
              }
            ]
          }
        ]
      });
    },
    toolbarItems: [
      {
        widget:   'dxButton',
        toolbar:  'bottom',
        location: 'after',
        options: {
          text:        'Export',
          type:        'success',
          stylingMode: 'contained',
          onClick: function () {
            var data = $('#excelForm').dxForm('instance').option('formData');
            exportGridToExcel(data.fileName || 'DataGrid', data.imageCol, data.imageRow, gridInstance, chartInstance);
            $('#excelPopup').dxPopup('instance').hide();
          }
        }
      },
      {
        widget:   'dxButton',
        toolbar:  'bottom',
        location: 'after',
        options: {
          text:    'Cancel',
          onClick: function () {
            $('#excelPopup').dxPopup('instance').hide();
          }
        }
      }
    ]
  });
}

function exportGridToExcel(fileName, imageCol, imageRow, grid, chart) {
  var workbook  = new ExcelJS.Workbook();
  var worksheet = workbook.addWorksheet('DataGrid');

  DevExpress.excelExporter.exportDataGrid({
    component:         grid,
    worksheet:         worksheet,
    autoFilterEnabled: true
  }).then(function (cellRange) {
    var chartEl = chart.element()[0];
    chart.option('export.enabled', false);

    return htmlToImage.toPng(chartEl, {
      cacheBust:       true,
      backgroundColor: '#ffffff',
      skipFonts:       true
    }).then(function (dataUrl) {
      chart.option('export.enabled', true);

      var imageId = workbook.addImage({ base64: dataUrl, extension: 'png' });
      worksheet.addImage(imageId, {
        tl:  { col: imageCol, row: cellRange.to.row  + imageRow },
        ext: { width: 600, height: 400 }
      });

      return workbook.xlsx.writeBuffer();
    });
  }).then(function (buffer) {
    saveAs(new Blob([buffer], { type: 'application/octet-stream' }), fileName + '.xlsx');
  });
}
