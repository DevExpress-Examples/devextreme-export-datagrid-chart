import {
  useRef,
  useState,
  useCallback,
  useMemo,
} from 'react';
import type { MutableRefObject } from 'react';
import { exportDataGrid as exportDataGridToPdf } from 'devextreme/pdf_exporter';
import { exportDataGrid as exportDataGridToExcel } from 'devextreme/excel_exporter';
import { jsPDF } from 'jspdf';
import * as ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';
import * as htmlToImage from 'html-to-image';
import type dxChart from 'devextreme/viz/chart';
import type dxDataGrid from 'devextreme/ui/data_grid';
import type { DataGridRef } from 'devextreme-react/data-grid';
import type { ChartRef } from 'devextreme-react/chart';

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
  gridRef: MutableRefObject<DataGridRef | null>;
  chartRef: MutableRefObject<ChartRef | null>;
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

function useGridExport({ gridRef, chartRef }: UseGridExportOptions) {
  const [pdfVisible, setPdfVisible] = useState(false);
  const [excelVisible, setExcelVisible] = useState(false);
  const pdfFormData = useRef<PdfFormData>({ pageSize: 'A4', orientation: 'p' });
  const excelFormData = useRef<ExcelFormData>({ fileName: 'DataGrid', imageCol: 1, imageRow: 1 });

  const showPdfPopup = useCallback(() => {
    setPdfVisible(true);
  }, []);

  const hidePdfPopup = useCallback(() => {
    setPdfVisible(false);
  }, []);

  const showExcelPopup = useCallback(() => {
    setExcelVisible(true);
  }, []);

  const hideExcelPopup = useCallback(() => {
    setExcelVisible(false);
  }, []);

  const handleExportPdf = useCallback(async () => {
    const grid = gridRef.current?.instance();
    const chart = chartRef.current?.instance();

    if (!grid || !chart) {
      return;
    }

    const { pageSize, orientation } = pdfFormData.current;
    hidePdfPopup();
    await exportGridToPdf(pageSize, orientation, grid, chart);
  }, [chartRef, gridRef, hidePdfPopup]);

  const handleExportExcel = useCallback(async () => {
    const grid = gridRef.current?.instance();
    const chart = chartRef.current?.instance();

    if (!grid || !chart) {
      return;
    }

    const { fileName, imageCol, imageRow } = excelFormData.current;
    hideExcelPopup();
    await exportGridToExcel(fileName || 'DataGrid', imageCol, imageRow, grid, chart);
  }, [chartRef, gridRef, hideExcelPopup]);

  const pdfExportOptions = useMemo(() => ({
    text: 'Export',
    type: 'default',
    stylingMode: 'contained',
    onClick: handleExportPdf,
  }), [handleExportPdf]);

  const pdfCancelOptions = useMemo(() => ({
    text: 'Cancel',
    onClick: hidePdfPopup,
  }), [hidePdfPopup]);

  const excelExportOptions = useMemo(() => ({
    text: 'Export',
    type: 'success',
    stylingMode: 'contained',
    onClick: handleExportExcel,
  }), [handleExportExcel]);

  const excelCancelOptions = useMemo(() => ({
    text: 'Cancel',
    onClick: hideExcelPopup,
  }), [hideExcelPopup]);

  return {
    pdfVisible,
    excelVisible,
    pdfFormData,
    excelFormData,
    showPdfPopup,
    hidePdfPopup,
    showExcelPopup,
    hideExcelPopup,
    pdfExportOptions,
    pdfCancelOptions,
    excelExportOptions,
    excelCancelOptions,
  };
}

export default useGridExport;
