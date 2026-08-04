<!-- default badges list -->
![](https://img.shields.io/endpoint?url=https://codecentral.devexpress.com/api/v1/VersionRange/1288136595/26.1.3%2B)
[![](https://img.shields.io/badge/Open_in_DevExpress_Support_Center-FF7200?style=flat-square&logo=DevExpress&logoColor=white)](https://supportcenter.devexpress.com/ticket/details/T1331608)
[![](https://img.shields.io/badge/📖_How_to_use_DevExpress_Examples-e9f6fc?style=flat-square)](https://docs.devexpress.com/GeneralInformation/403183)
[![](https://img.shields.io/badge/💬_Leave_Feedback-feecdd?style=flat-square)](#does-this-example-address-your-development-requirementsobjectives)
<!-- default badges end -->
# DevExtreme DataGrid and Chart - Export to PDF and Excel

This example configures a combined [DataGrid](https://js.devexpress.com/Documentation/Guide/UI_Components/DataGrid/Overview/) and [Chart](https://js.devexpress.com/Documentation/Guide/UI_Components/Chart/Overview/) export into a single document (PDF or Excel).

![DevExtreme DataGrid and Chart - Export to PDF and Excel example](images/export-datagrid-chart.png)

To export the components, this example implements custom export UI using DevExtreme [Form](https://js.devexpress.com/Documentation/Guide/UI_Components/Form/Overview/) and [Popup](https://js.devexpress.com/Documentation/Guide/UI_Components/Popup/Overview/) components. This UI allows you to configure settings such as the page format and orientation in PDF and the Chart image offset in Excel.

## Implementation Details

The implementation approach is identical for PDF and Excel export:

1. Export DataGrid into an in-memory document using the component's built-in exporting capability ([pdfExporter.exportDataGrid()](https://js.devexpress.com/jQuery/Documentation/ApiReference/Common/Utils/pdfExporter/#exportDataGridoptions) and [excelExporter.exportDataGrid()](https://js.devexpress.com/jQuery/Documentation/ApiReference/Common/Utils/excelExporter/#exportDataGridoptions) methods).
2. Convert Chart to an image using the [html-to-image](https://www.npmjs.com/package/html-to-image) third-party library and insert the image into the in-memory document.
3. Save the document to the user's computer.

### PDF

```js
function addChartToPDF(pdfDoc, element, x, y, sourceW, sourceH) {
    // ...
    
    return htmlToImage.toPng(element, {
        cacheBust: true,
        backgroundColor: '#ffffff',
        skipFonts: true
    })
    .then(function (dataUrl) {
        pdfDoc.addImage(dataUrl, 'PNG', x, y, scaledW, scaledH);
    })
    // ...
}

function exportGridToPDF(pageSize, orientation, grid, chart) {
    var pdfDoc = new jsPDF(orientation, 'pt', pageSize.toLowerCase());
    // ...

    DevExpress.pdfExporter.exportDataGrid({
        jsPDFDocument: pdfDoc,
        // ...
    }).then(function () {
        var chartEl = chart.element()[0];
        return addChartToPDF(pdfDoc, chartEl, 50, 300, chartEl.scrollWidth, chartEl.scrollHeight);
    }).then(function () {
        pdfDoc.save('filePDF.pdf');
    })
    // ...
}
```

### Excel

```js
function exportGridToExcel(fileName, imageCol, imageRow, grid, chart) {
    var workbook = new ExcelJS.Workbook();
    var worksheet = workbook.addWorksheet('DataGrid');

    DevExpress.excelExporter.exportDataGrid({
        component: grid,
        worksheet: worksheet,
        autoFilterEnabled: true
    }).then(function (cellRange) {
        var chartEl = chart.element()[0];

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
        })
        // ...
    }).then(function (buffer) {
        saveAs(new Blob([buffer], { type: 'application/octet-stream' }), fileName + '.xlsx');
    })
    // ...
}
```

## Files to Review

- **Angular**
    - [app.component.html](Angular/src/app/app.component.html)
    - [app.component.ts](Angular/src/app/app.component.ts)
    - [grid-export.ts](Angular/src/app/grid-export.ts)
- **React**
    - [App.tsx](React/src/App.tsx)
    - [useExportDashboard.ts](React/src/hooks/useExportDashboard.ts)
- **Vue**
    - [HomeContent.vue](Vue/src/components/HomeContent.vue)
    - [useExportDashboard.ts](Vue/src/composables/useExportDashboard.ts)
- **jQuery**
    - [index.html](jQuery/src/index.html)
    - [index.js](jQuery/src/index.js)
    - [export-utils.js](jQuery/src/export-utils.js)
- **ASP.NET Core**    
    - [Index.cshtml](ASP.NET%20Core/Views/Home/Index.cshtml)

## Documentation

- [DataGrid - Export](https://js.devexpress.com/Documentation/ApiReference/UI_Components/dxDataGrid/Configuration/export/)
- [Chart - Export](https://js.devexpress.com/Documentation/ApiReference/UI_Components/dxChart/Configuration/export/)
- [pdfExporter - exportDataGrid](https://js.devexpress.com/Documentation/ApiReference/Common/Utils/pdfExporter/)
- [excelExporter - exportDataGrid](https://js.devexpress.com/Documentation/ApiReference/Common/Utils/excelExporter/)

## More Examples

- [DataGrid - ExcelJS Cell Customization Demo](https://js.devexpress.com/Demos/WidgetsGallery/Demo/DataGrid/ExcelJSCellCustomization/)
- [DataGrid - PDF Cell Customization Demo](https://js.devexpress.com/Demos/WidgetsGallery/Demo/DataGrid/PDFCellCustomization/)
<!-- feedback -->
## Does This Example Address Your Development Requirements/Objectives?

[<img src="https://www.devexpress.com/support/examples/i/yes-button.svg"/>](https://www.devexpress.com/support/examples/survey.xml?utm_source=github&utm_campaign=devextreme-export-datagrid-chart&~~~was_helpful=yes) [<img src="https://www.devexpress.com/support/examples/i/no-button.svg"/>](https://www.devexpress.com/support/examples/survey.xml?utm_source=github&utm_campaign=devextreme-export-datagrid-chart&~~~was_helpful=no)

(you will be redirected to DevExpress.com to submit your response)
<!-- feedback end -->
