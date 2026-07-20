import { ref, reactive } from 'vue';
import { exportDataGrid as exportDataGridToPdf } from 'devextreme/pdf_exporter';
import { exportDataGrid as exportDataGridToExcel } from 'devextreme/excel_exporter';
import { jsPDF } from 'jspdf';
import * as ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';
import type { Ref } from 'vue';
import * as htmlToImage from 'html-to-image';
import type dxChart from 'devextreme/viz/chart';
import type dxDataGrid from 'devextreme/ui/data_grid';

interface PdfFormData {
  pageSize: string;
  orientation: string;
}

interface ExcelFormData {
  fileName: string;
  imageCol: number;
  imageRow: number;
}

interface UseGridExportOptions {
  gridRef: Ref<{ instance: unknown } | undefined>;
  chartRef: Ref<{ instance: unknown } | undefined>;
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

  const pageWidth = pdfDoc.internal.pageSize.getWidth();
  const pageHeight = pdfDoc.internal.pageSize.getHeight();
  const maxW = pageWidth - x * 2;
  const maxH = pageHeight - y - 30;
  const ratio = Math.min(maxW / sourceW, maxH / sourceH);
  const scaledW = sourceW * ratio;
  const scaledH = sourceH * ratio;

  try {
    const dataUrl = await htmlToImage.toPng(chartEl, {
      cacheBust: true,
      backgroundColor: '#ffffff',
      skipFonts: true,
    });
    pdfDoc.addImage(dataUrl, 'PNG', x, y, scaledW, scaledH);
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

export function useGridExport({ gridRef, chartRef }: UseGridExportOptions) {
  const pdfVisible = ref(false);
  const excelVisible = ref(false);
  const pdfFormData = reactive<PdfFormData>({ pageSize: 'A4', orientation: 'p' });
  const excelFormData = reactive<ExcelFormData>({ fileName: 'DataGrid', imageCol: 1, imageRow: 1 });

  const showPdfPopup = () => {
    pdfVisible.value = true;
  };

  const hidePdfPopup = () => {
    pdfVisible.value = false;
  };

  const showExcelPopup = () => {
    excelVisible.value = true;
  };

  const hideExcelPopup = () => {
    excelVisible.value = false;
  };

  const handleExportPdf = async () => {
    const grid = gridRef.value?.instance as unknown as dxDataGrid | undefined;
    const chart = chartRef.value?.instance as unknown as dxChart | undefined;

    if (!grid || !chart) {
      return;
    }

    hidePdfPopup();
    await exportGridToPdf(pdfFormData.pageSize, pdfFormData.orientation, grid, chart);
  };

  const handleExportExcel = async () => {
    const grid = gridRef.value?.instance as unknown as dxDataGrid | undefined;
    const chart = chartRef.value?.instance as unknown as dxChart | undefined;

    if (!grid || !chart) {
      return;
    }

    hideExcelPopup();
    await exportGridToExcel(
      excelFormData.fileName || 'DataGrid',
      excelFormData.imageCol,
      excelFormData.imageRow,
      grid,
      chart,
    );
  };

  const handleChartPointClick = (e: { target: { select: () => void } }) => {
    e.target.select();
  };

  const pdfExportOptions = {
    text: 'Export',
    type: 'default',
    stylingMode: 'contained',
    onClick: handleExportPdf,
  };

  const pdfCancelOptions = {
    text: 'Cancel',
    onClick: hidePdfPopup,
  };

  const excelExportOptions = {
    text: 'Export',
    type: 'success',
    stylingMode: 'contained',
    onClick: handleExportExcel,
  };

  const excelCancelOptions = {
    text: 'Cancel',
    onClick: hideExcelPopup,
  };

  return {
    pdfVisible,
    excelVisible,
    pdfFormData,
    excelFormData,
    showPdfPopup,
    hidePdfPopup,
    showExcelPopup,
    hideExcelPopup,
    handleChartPointClick,
    pdfExportOptions,
    pdfCancelOptions,
    excelExportOptions,
    excelCancelOptions,
  };
}