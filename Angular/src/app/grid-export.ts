import { exportDataGrid as exportDataGridToPdf } from 'devextreme/pdf_exporter';
import { exportDataGrid as exportDataGridToExcel } from 'devextreme/excel_exporter';
import { jsPDF } from 'jspdf';
import * as ExcelJS from 'devextreme-exceljs-fork';
import { saveAs } from 'file-saver';
import * as htmlToImage from 'html-to-image';
import type dxChart from 'devextreme/viz/chart';
import type dxDataGrid from 'devextreme/ui/data_grid';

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

  const pageWidth = pdfDoc.internal.pageSize.getWidth();
  const pageHeight = pdfDoc.internal.pageSize.getHeight();
  const maxW = pageWidth - x * 2;
  const maxH = pageHeight - y - 30;
  const ratio = Math.min(maxW / sourceW, maxH / sourceH);

  try {
    const dataUrl = await htmlToImage.toPng(chartEl, {
      cacheBust: true,
      backgroundColor: '#ffffff',
      skipFonts: true,
    });
    pdfDoc.addImage(dataUrl, 'PNG', x, y, sourceW * ratio, sourceH * ratio);
  } finally {
    chartInstance.option('export.enabled', true);
  }
}

export async function exportGridToPdf(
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
    columnWidths: [colW, colW, colW, colW],
  });

  const chartEl = chart.element() as HTMLElement;
  await addChartToPdf(pdfDoc, chart, 50, 300, chartEl.scrollWidth, chartEl.scrollHeight);
  pdfDoc.save('filePDF.pdf');
}

export async function exportGridToExcel(
  fileName: string,
  imageCol: number,
  imageRow: number,
  grid: dxDataGrid,
  chart: dxChart,
): Promise<void> {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('DataGrid');

  const cellRange = await exportDataGridToExcel({
    component: grid,
    worksheet,
    autoFilterEnabled: true,
  });

  const chartEl = chart.element() as HTMLElement;
  chart.option('export.enabled', false);

  try {
    const dataUrl = await htmlToImage.toPng(chartEl, {
      cacheBust: true,
      backgroundColor: '#ffffff',
      skipFonts: true,
    });

    chart.option('export.enabled', true);

    const imageId = workbook.addImage({ base64: dataUrl, extension: 'png' });
    worksheet.addImage(imageId, {
      tl: { col: imageCol, row: (cellRange.to?.row ?? 0) + imageRow },
      ext: { width: 600, height: 400 },
    });
  } catch (e) {
    chart.option('export.enabled', true);
    throw e;
  }

  const buffer = await workbook.xlsx.writeBuffer();
  saveAs(new Blob([buffer], { type: 'application/octet-stream' }), `${fileName}.xlsx`);
}