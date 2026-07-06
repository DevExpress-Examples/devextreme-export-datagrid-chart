import {
  useRef,
  useState,
  useCallback,
  useMemo,
} from 'react';
import './App.css';
import 'devextreme/dist/css/dx.material.blue.light.compact.css';
import DataGrid, { Column } from 'devextreme-react/data-grid';
import type { DataGridRef } from 'devextreme-react/data-grid';
import Chart, {
  CommonSeriesSettings,
  Series,
  Title,
  Legend,
  Export as ChartExport,
  Label,
} from 'devextreme-react/chart';
import type { ChartRef } from 'devextreme-react/chart';
import Button from 'devextreme-react/button';
import Popup, { ToolbarItem } from 'devextreme-react/popup';
import Form, { Item, GroupItem } from 'devextreme-react/form';
import { exportDataGrid as exportDataGridToPdf } from 'devextreme/pdf_exporter';
import { exportDataGrid as exportDataGridToExcel } from 'devextreme/excel_exporter';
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

const PDF_PAGE_SIZE_LABEL = { text: 'Page Format' };
const PDF_PAGE_SIZE_EDITOR_OPTIONS = { items: ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'Letter', 'Legal'] };
const PDF_ORIENTATION_LABEL = { text: 'Orientation' };
const PDF_ORIENTATION_EDITOR_OPTIONS = {
  dataSource: [
    { text: 'Portrait', value: 'p' },
    { text: 'Landscape', value: 'l' },
  ],
  displayExpr: 'text',
  valueExpr: 'value',
};
const EXCEL_FILE_NAME_LABEL = { text: 'File Name' };
const EXCEL_FILE_NAME_EDITOR_OPTIONS = { placeholder: 'Enter file name' };
const EXCEL_IMAGE_COL_LABEL = { text: 'Column Offset' };
const EXCEL_IMAGE_COL_EDITOR_OPTIONS = { min: 0, showSpinButtons: true };
const EXCEL_IMAGE_ROW_LABEL = { text: 'Row Offset' };
const EXCEL_IMAGE_ROW_EDITOR_OPTIONS = { min: 0, showSpinButtons: true };
const CHART_LABEL_FORMAT = { type: 'fixedPoint', precision: 0 };

function App(): JSX.Element {
  const gridRef = useRef<DataGridRef>(null);
  const chartRef = useRef<ChartRef>(null);
  const [pdfVisible, setPdfVisible] = useState(false);
  const [excelVisible, setExcelVisible] = useState(false);
  const pdfFormData = useRef<PdfFormData>({ pageSize: 'A4', orientation: 'p' });
  const excelFormData = useRef<ExcelFormData>({ fileName: 'DataGrid', imageCol: 1, imageRow: 1 });

  const handleExportPdf = useCallback(async () => {
    const grid = gridRef.current!.instance();
    const chart = chartRef.current!.instance();
    const { pageSize, orientation } = pdfFormData.current;
    setPdfVisible(false);
    await exportGridToPdf(pageSize, orientation, grid, chart);
  }, []);

  const handleExportExcel = useCallback(async () => {
    const grid = gridRef.current!.instance();
    const chart = chartRef.current!.instance();
    const { fileName, imageCol, imageRow } = excelFormData.current;
    setExcelVisible(false);
    await exportGridToExcel(fileName || 'DataGrid', imageCol, imageRow, grid, chart);
  }, []);

  const pdfExportOptions = useMemo(() => ({
    text: 'Export',
    type: 'default',
    stylingMode: 'contained',
    onClick: handleExportPdf,
  }), [handleExportPdf]);

  const pdfCancelOptions = useMemo(() => ({
    text: 'Cancel',
    onClick: () => setPdfVisible(false),
  }), []);

  const excelExportOptions = useMemo(() => ({
    text: 'Export',
    type: 'success',
    stylingMode: 'contained',
    onClick: handleExportExcel,
  }), [handleExportExcel]);

  const excelCancelOptions = useMemo(() => ({
    text: 'Cancel',
    onClick: () => setExcelVisible(false),
  }), []);

  return (
    <div className="main">
      <div className="buttons-container">
        <Button
          text="Export to PDF"
          icon="exportpdf"
          type="default"
          stylingMode="contained"
          onClick={() => setPdfVisible(true)}
        />
        <Button
          text="Export to Excel"
          icon="xlsxfile"
          type="success"
          stylingMode="contained"
          onClick={() => setExcelVisible(true)}
        />
      </div>

      <Popup
        title="Export to PDF"
        visible={pdfVisible}
        onHiding={() => setPdfVisible(false)}
        width={380}
        height="auto"
        showCloseButton={true}
      >
        <ToolbarItem
          widget="dxButton"
          toolbar="bottom"
          location="after"
          options={pdfExportOptions}
        />
        <ToolbarItem
          widget="dxButton"
          toolbar="bottom"
          location="after"
          options={pdfCancelOptions}
        />
        <Form formData={pdfFormData.current} labelLocation="top" colCount={1}>
          <Item
            dataField="pageSize"
            label={PDF_PAGE_SIZE_LABEL}
            editorType="dxSelectBox"
            editorOptions={PDF_PAGE_SIZE_EDITOR_OPTIONS}
          />
          <Item
            dataField="orientation"
            label={PDF_ORIENTATION_LABEL}
            editorType="dxSelectBox"
            editorOptions={PDF_ORIENTATION_EDITOR_OPTIONS}
          />
        </Form>
      </Popup>

      <Popup
        title="Export to Excel"
        visible={excelVisible}
        onHiding={() => setExcelVisible(false)}
        width={380}
        height="auto"
        showCloseButton={true}
      >
        <ToolbarItem
          widget="dxButton"
          toolbar="bottom"
          location="after"
          options={excelExportOptions}
        />
        <ToolbarItem
          widget="dxButton"
          toolbar="bottom"
          location="after"
          options={excelCancelOptions}
        />
        <Form formData={excelFormData.current} labelLocation="top" colCount={1}>
          <Item
            dataField="fileName"
            label={EXCEL_FILE_NAME_LABEL}
            editorType="dxTextBox"
            editorOptions={EXCEL_FILE_NAME_EDITOR_OPTIONS}
          />
          <GroupItem caption="Chart Image Offset from DataGrid (cells)" colCount={2}>
            <Item
              dataField="imageCol"
              label={EXCEL_IMAGE_COL_LABEL}
              editorType="dxNumberBox"
              editorOptions={EXCEL_IMAGE_COL_EDITOR_OPTIONS}
            />
            <Item
              dataField="imageRow"
              label={EXCEL_IMAGE_ROW_LABEL}
              editorType="dxNumberBox"
              editorOptions={EXCEL_IMAGE_ROW_EDITOR_OPTIONS}
            />
          </GroupItem>
        </Form>
      </Popup>

      <DataGrid
        ref={gridRef}
        dataSource={employees}
        showBorders={true}
        keyExpr="ID"
        className="data-grid"
      >
        <Column dataField="FirstName" />
        <Column dataField="LastName" />
        <Column dataField="City" />
        <Column dataField="State" />
        <Column dataField="Position" width={130} />
      </DataGrid>

      <Chart
        ref={chartRef}
        dataSource={chartDataSource}
        className="chart"
        onPointClick={(e) => { e.target.select(); }}
      >
        <CommonSeriesSettings
          argumentField="state"
          type="bar"
          hoverMode="allArgumentPoints"
          selectionMode="allArgumentPoints"
        >
          <Label visible={true} format={CHART_LABEL_FORMAT} />
        </CommonSeriesSettings>
        <Series valueField="year2004" name="2004" />
        <Series valueField="year2001" name="2001" />
        <Series valueField="year1998" name="1998" />
        <Title text="Gross State Product within the Great Lakes Region" />
        <Legend verticalAlignment="top" horizontalAlignment="right" />
        <ChartExport enabled={true} />
      </Chart>
    </div>
  );
}

export default App;
