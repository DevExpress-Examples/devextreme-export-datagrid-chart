function addChartToPDF(pdfDoc, element, x, y, sourceW, sourceH) {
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
    .then(function (dataUrl) {
      pdfDoc.addImage(dataUrl, 'PNG', x, y, scaledW, scaledH);
    })
    .finally(function () {
      chartInstance.option('export.enabled', true);
    });
}

function exportGridToPDF(pageSize, orientation, grid, chart) {
  var pdfDoc = new jsPDF(orientation, 'pt', pageSize.toLowerCase());
  var colW = 100;

  DevExpress.pdfExporter.exportDataGrid({
    jsPDFDocument: pdfDoc,
    component: grid,
    topLeft: { x: 10, y: 15 },
    columnWidths: [colW, colW, colW, colW]
  }).then(function () {
    var chartEl = chart.element()[0];
    return addChartToPDF(pdfDoc, chartEl, 50, 300, chartEl.scrollWidth, chartEl.scrollHeight);
  }).then(function () {
    pdfDoc.save('filePDF.pdf');
  }).catch(function (error) {
    DevExpress.ui.notify('PDF export failed.', 'error', 3000);
    throw error;
  });
}

function exportGridToExcel(fileName, imageCol, imageRow, grid, chart) {
  var workbook = new ExcelJS.Workbook();
  var worksheet = workbook.addWorksheet('DataGrid');

  DevExpress.excelExporter.exportDataGrid({
    component: grid,
    worksheet: worksheet,
    autoFilterEnabled: true
  }).then(function (cellRange) {
    var chartEl = chart.element()[0];
    chart.option('export.enabled', false);

    return htmlToImage.toPng(chartEl, {
      cacheBust: true,
      backgroundColor: '#ffffff',
      skipFonts: true
    }).then(function (dataUrl) {
      var imageId = workbook.addImage({ base64: dataUrl, extension: 'png' });
      worksheet.addImage(imageId, {
        tl: { col: imageCol, row: (cellRange.to && cellRange.to.row ? cellRange.to.row : 0) + imageRow },
        ext: { width: 600, height: 400 }
      });

      return workbook.xlsx.writeBuffer();
    }).finally(function () {
      chart.option('export.enabled', true);
    });
  }).then(function (buffer) {
    saveAs(new Blob([buffer], { type: 'application/octet-stream' }), fileName + '.xlsx');
  }).catch(function (error) {
    DevExpress.ui.notify('Excel export failed.', 'error', 3000);
    throw error;
  });
}