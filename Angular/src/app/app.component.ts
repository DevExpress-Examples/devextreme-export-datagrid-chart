import { Component, ChangeDetectionStrategy, ViewChild } from '@angular/core';
import { DxButtonModule } from 'devextreme-angular/ui/button';
import { DxDataGridModule, DxDataGridComponent } from 'devextreme-angular/ui/data-grid';
import { DxChartModule, DxChartComponent } from 'devextreme-angular/ui/chart';
import { DxPopupModule } from 'devextreme-angular/ui/popup';
import { DxiPopupToolbarItemModule } from 'devextreme-angular/ui/popup/nested';
import { DxFormModule } from 'devextreme-angular/ui/form';
import { exportDataGrid as exportDataGridToPdf } from 'devextreme/pdf_exporter';
import { exportDataGrid as exportDataGridToExcel } from 'devextreme/excel_exporter';
import type { dxFormSimpleItem, dxFormGroupItem } from 'devextreme/ui/form';
import { jsPDF } from 'jspdf';
import * as ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';
import * as htmlToImage from 'html-to-image';
import type dxChart from 'devextreme/viz/chart';
import type dxDataGrid from 'devextreme/ui/data_grid';
import { employees, chartDataSource } from './data';

interface PdfFormData {
  pageSize: string;
  orientation: string;
}

interface ExcelFormData {
  fileName: string;
  imageCol: number;
  imageRow: number;
}

async function addChartToPdf(
  pdfDoc: jsPDF,
  chartInstance: dxChart,
  x: number,
  y: number,
  sourceW: number,
  sourceH: number,
): Promise<void> {
  const chartEl = chartInstance.element() as HTMLElement;
  chartInstance.option('export.enabled', false);

  const pageWidth  = pdfDoc.internal.pageSize.getWidth();
  const pageHeight = pdfDoc.internal.pageSize.getHeight();
  const maxW  = pageWidth - x * 2;
  const maxH  = pageHeight - y - 30;
  const ratio = Math.min(maxW / sourceW, maxH / sourceH);

  try {
    const dataUrl = await htmlToImage.toPng(chartEl, { cacheBust: true, backgroundColor: '#ffffff', skipFonts: true });
    pdfDoc.addImage(dataUrl, 'PNG', x, y, sourceW * ratio, sourceH * ratio);
  } finally {
    chartInstance.option('export.enabled', true);
  }
}

async function exportGridToPdf(
  pageSize: string,
  orientation: string,
  grid: dxDataGrid,
  chart: dxChart,
): Promise<void> {
  const pdfDoc = new jsPDF(orientation as 'p' | 'l', 'pt', pageSize.toLowerCase());
  const colW = 100;

  await exportDataGridToPdf({
    jsPDFDocument: pdfDoc,
    component: grid,
    topLeft: { x: 10, y: 15 },
    columnWidths: [colW, colW, colW, colW, colW],
  });

  const chartEl = chart.element() as HTMLElement;
  await addChartToPdf(pdfDoc, chart, 50, 300, chartEl.scrollWidth, chartEl.scrollHeight);
  pdfDoc.save('filePDF.pdf');
}

async function exportGridToExcel(
  fileName: string,
  imageCol: number,
  imageRow: number,
  grid: dxDataGrid,
  chart: dxChart,
): Promise<void> {
  const workbook  = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('DataGrid');

  const cellRange = await exportDataGridToExcel({ component: grid, worksheet, autoFilterEnabled: true });

  const chartEl = chart.element() as HTMLElement;
  chart.option('export.enabled', false);

  try {
    const dataUrl = await htmlToImage.toPng(chartEl, { cacheBust: true, backgroundColor: '#ffffff', skipFonts: true });
    chart.option('export.enabled', true);

    const imageId = workbook.addImage({ base64: dataUrl, extension: 'png' });
    worksheet.addImage(imageId, {
      tl:  { col: imageCol, row: (cellRange.to?.row ?? 0) + imageRow },
      ext: { width: 600, height: 400 },
    });
  } catch (e) {
    chart.option('export.enabled', true);
    throw e;
  }

  const buffer = await workbook.xlsx.writeBuffer();
  saveAs(new Blob([buffer], { type: 'application/octet-stream' }), `${fileName}.xlsx`);
}

@Component({
  selector: 'app-root',
  imports: [DxButtonModule, DxDataGridModule, DxChartModule, DxPopupModule, DxiPopupToolbarItemModule, DxFormModule],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  @ViewChild('grid')  gridComponent!:  DxDataGridComponent;
  @ViewChild('chart') chartComponent!: DxChartComponent;

  readonly employees        = employees;
  readonly chartDataSource  = chartDataSource;

  pdfVisible   = false;
  excelVisible = false;

  pdfFormData: PdfFormData     = { pageSize: 'A4', orientation: 'p' };
  excelFormData: ExcelFormData = { fileName: 'DataGrid', imageCol: 1, imageRow: 1 };

  readonly chartLabelFormat = { type: 'fixedPoint', precision: 0 };

  readonly pdfFormItems: dxFormSimpleItem[] = [
    {
      dataField: 'pageSize',
      label: { text: 'Page Format' },
      editorType: 'dxSelectBox',
      editorOptions: { items: ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'Letter', 'Legal'] },
    },
    {
      dataField: 'orientation',
      label: { text: 'Orientation' },
      editorType: 'dxSelectBox',
      editorOptions: {
        dataSource: [
          { text: 'Portrait',  value: 'p' },
          { text: 'Landscape', value: 'l' },
        ],
        displayExpr: 'text',
        valueExpr: 'value',
      },
    },
  ];

  readonly excelFormItems: (dxFormSimpleItem | dxFormGroupItem)[] = [
    {
      dataField: 'fileName',
      label: { text: 'File Name' },
      editorType: 'dxTextBox',
      editorOptions: { placeholder: 'Enter file name' },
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
          editorOptions: { min: 0, showSpinButtons: true },
        } as dxFormSimpleItem,
        {
          dataField: 'imageRow',
          label: { text: 'Row Offset' },
          editorType: 'dxNumberBox',
          editorOptions: { min: 0, showSpinButtons: true },
        } as dxFormSimpleItem,
      ],
    },
  ];

  showPdfPopup():   void { this.pdfVisible   = true; }
  showExcelPopup(): void { this.excelVisible = true; }

  readonly pdfExportButtonOptions    = { text: 'Export', type: 'default',  stylingMode: 'contained', onClick: () => this.exportToPdf() };
  readonly pdfCancelButtonOptions    = { text: 'Cancel', onClick: () => { this.pdfVisible = false; } };
  readonly excelExportButtonOptions  = { text: 'Export', type: 'success',  stylingMode: 'contained', onClick: () => this.exportToExcel() };
  readonly excelCancelButtonOptions  = { text: 'Cancel', onClick: () => { this.excelVisible = false; } };

  async exportToPdf(): Promise<void> {
    this.pdfVisible = false;
    const grid  = this.gridComponent.instance;
    const chart = this.chartComponent.instance;
    await exportGridToPdf(this.pdfFormData.pageSize, this.pdfFormData.orientation, grid, chart);
  }

  async exportToExcel(): Promise<void> {
    this.excelVisible = false;
    const grid  = this.gridComponent.instance;
    const chart = this.chartComponent.instance;
    await exportGridToExcel(
      this.excelFormData.fileName || 'DataGrid',
      this.excelFormData.imageCol,
      this.excelFormData.imageRow,
      grid,
      chart,
    );
  }
}
