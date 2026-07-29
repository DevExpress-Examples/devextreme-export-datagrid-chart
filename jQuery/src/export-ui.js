function InitButtons() {
  $('#btnExportPdf').dxButton({
    text: 'Export to PDF',
    icon: 'exportpdf',
    type: 'default',
    stylingMode: 'contained',
    onClick: function () {
      $('#pdfPopup').dxPopup('instance').show();
    }
  });

  $('#btnExportExcel').dxButton({
    text: 'Export to Excel',
    icon: 'xlsxfile',
    type: 'success',
    stylingMode: 'contained',
    onClick: function () {
      $('#excelPopup').dxPopup('instance').show();
    }
  });
}

function InitPdfPopup(gridInstance, chartInstance) {
  var pdfFormData = { pageSize: 'A4', orientation: 'p' };

  $('#pdfPopup').dxPopup({
    title: 'Export to PDF',
    visible: false,
    width: 380,
    height: 'auto',
    showCloseButton: true,
    contentTemplate: function (contentElement) {
      $('<div id="pdfForm"></div>').appendTo(contentElement).dxForm({
        formData: pdfFormData,
        labelLocation: 'top',
        colCount: 1,
        items: [
          {
            dataField: 'pageSize',
            label: { text: 'Page Format' },
            editorType: 'dxSelectBox',
            editorOptions: { items: ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'Letter', 'Legal'] }
          },
          {
            dataField: 'orientation',
            label: { text: 'Orientation' },
            editorType: 'dxSelectBox',
            editorOptions: {
              dataSource: [
                { text: 'Portrait', value: 'p' },
                { text: 'Landscape', value: 'l' }
              ],
              displayExpr: 'text',
              valueExpr: 'value'
            }
          }
        ]
      });
    },
    toolbarItems: [
      {
        widget: 'dxButton',
        toolbar: 'bottom',
        location: 'after',
        options: {
          text: 'Export',
          type: 'default',
          stylingMode: 'contained',
          onClick: function () {
            var data = $('#pdfForm').dxForm('instance').option('formData');
            exportGridToPDF(data.pageSize, data.orientation, gridInstance, chartInstance);
            $('#pdfPopup').dxPopup('instance').hide();
          }
        }
      },
      {
        widget: 'dxButton',
        toolbar: 'bottom',
        location: 'after',
        options: {
          text: 'Cancel',
          onClick: function () {
            $('#pdfPopup').dxPopup('instance').hide();
          }
        }
      }
    ]
  });
}

function InitExcelPopup(gridInstance, chartInstance) {
  var excelFormData = { fileName: 'DataGrid', imageCol: 1, imageRow: 1 };

  $('#excelPopup').dxPopup({
    title: 'Export to Excel',
    visible: false,
    width: 380,
    height: 'auto',
    showCloseButton: true,
    contentTemplate: function (contentElement) {
      $('<div id="excelForm"></div>').appendTo(contentElement).dxForm({
        formData: excelFormData,
        labelLocation: 'top',
        colCount: 1,
        items: [
          {
            dataField: 'fileName',
            label: { text: 'File Name' },
            editorType: 'dxTextBox',
            editorOptions: { placeholder: 'Enter file name' }
          },
          {
            itemType: 'group',
            caption: 'Chart Image Offset from DataGrid (cells)',
            colCount: 2,
            items: [
              {
                dataField: 'imageCol',
                label: { text: 'Column Offset' },
                editorType: 'dxNumberBox',
                editorOptions: { min: 0, showSpinButtons: true }
              },
              {
                dataField: 'imageRow',
                label: { text: 'Row Offset' },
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
        widget: 'dxButton',
        toolbar: 'bottom',
        location: 'after',
        options: {
          text: 'Export',
          type: 'success',
          stylingMode: 'contained',
          onClick: function () {
            var data = $('#excelForm').dxForm('instance').option('formData');
            exportGridToExcel(data.fileName || 'DataGrid', data.imageCol, data.imageRow, gridInstance, chartInstance);
            $('#excelPopup').dxPopup('instance').hide();
          }
        }
      },
      {
        widget: 'dxButton',
        toolbar: 'bottom',
        location: 'after',
        options: {
          text: 'Cancel',
          onClick: function () {
            $('#excelPopup').dxPopup('instance').hide();
          }
        }
      }
    ]
  });
}

function InitExportUI(gridInstance, chartInstance) {
  InitPdfPopup(gridInstance, chartInstance);
  InitExcelPopup(gridInstance, chartInstance);
  InitButtons();
}