<script setup lang="ts">
import { ref, reactive } from 'vue';
import 'devextreme/dist/css/dx.material.blue.light.compact.css';
import DxDataGrid, { DxColumn } from 'devextreme-vue/data-grid';
import DxChart, {
  DxCommonSeriesSettings,
  DxSeries,
  DxTitle,
  DxLegend,
  DxExport as DxChartExport,
  DxLabel,
} from 'devextreme-vue/chart';
import DxButton from 'devextreme-vue/button';
import DxPopup, { DxToolbarItem } from 'devextreme-vue/popup';
import DxForm, { DxItem, DxGroupItem } from 'devextreme-vue/form';
import { exportDataGrid as exportDataGridToPdf } from 'devextreme/pdf_exporter';
import { exportDataGrid as exportDataGridToExcel } from 'devextreme/excel_exporter';
import { jsPDF } from 'jspdf';
import * as ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';
import * as htmlToImage from 'html-to-image';
import type dxChart from 'devextreme/viz/chart';
import type dxDataGrid from 'devextreme/ui/data_grid';
import { employees, chartDataSource } from '../data';

interface PdfFormData {
  pageSize: string;
  orientation: string;
}

interface ExcelFormData {
  fileName: string;
  imageCol: number;
  imageRow: number;
}

const gridRef = ref<InstanceType<typeof DxDataGrid>>();
const chartRef = ref<InstanceType<typeof DxChart>>();
const pdfVisible = ref(false);
const excelVisible = ref(false);
const pdfFormData = reactive<PdfFormData>({ pageSize: 'A4', orientation: 'p' });
const excelFormData = reactive<ExcelFormData>({ fileName: 'DataGrid', imageCol: 1, imageRow: 1 });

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

async function handleExportPdf(): Promise<void> {
  const grid = gridRef.value!.instance as unknown as dxDataGrid;
  const chart = chartRef.value!.instance as unknown as dxChart;
  pdfVisible.value = false;
  await exportGridToPdf(pdfFormData.pageSize, pdfFormData.orientation, grid, chart);
}

async function handleExportExcel(): Promise<void> {
  const grid = gridRef.value!.instance as unknown as dxDataGrid;
  const chart = chartRef.value!.instance as unknown as dxChart;
  excelVisible.value = false;
  await exportGridToExcel(excelFormData.fileName || 'DataGrid', excelFormData.imageCol, excelFormData.imageRow, grid, chart);
}

function onChartPointClick(e: { target: { select: () => void } }): void {
  e.target.select();
}

const pdfExportOptions = {
  text: 'Export',
  type: 'default',
  stylingMode: 'contained',
  onClick: handleExportPdf,
};

const pdfCancelOptions = {
  text: 'Cancel',
  onClick: () => { pdfVisible.value = false; },
};

const excelExportOptions = {
  text: 'Export',
  type: 'success',
  stylingMode: 'contained',
  onClick: handleExportExcel,
};

const excelCancelOptions = {
  text: 'Cancel',
  onClick: () => { excelVisible.value = false; },
};
</script>

<template>
  <div>
    <div class="buttons-container">
      <DxButton
        text="Export to PDF"
        icon="exportpdf"
        type="default"
        styling-mode="contained"
        @click="pdfVisible = true"
      />
      <DxButton
        text="Export to Excel"
        icon="xlsxfile"
        type="success"
        styling-mode="contained"
        @click="excelVisible = true"
      />
    </div>

    <DxPopup
      title="Export to PDF"
      :visible="pdfVisible"
      @hiding="pdfVisible = false"
      :width="380"
      height="auto"
      :show-close-button="true"
    >
      <DxToolbarItem
        widget="dxButton"
        toolbar="bottom"
        location="after"
        :options="pdfExportOptions"
      />
      <DxToolbarItem
        widget="dxButton"
        toolbar="bottom"
        location="after"
        :options="pdfCancelOptions"
      />
      <DxForm
        :form-data="pdfFormData"
        label-location="top"
        :col-count="1"
      >
        <DxItem
          data-field="pageSize"
          :label="PDF_PAGE_SIZE_LABEL"
          editor-type="dxSelectBox"
          :editor-options="PDF_PAGE_SIZE_EDITOR_OPTIONS"
        />
        <DxItem
          data-field="orientation"
          :label="PDF_ORIENTATION_LABEL"
          editor-type="dxSelectBox"
          :editor-options="PDF_ORIENTATION_EDITOR_OPTIONS"
        />
      </DxForm>
    </DxPopup>

    <DxPopup
      title="Export to Excel"
      :visible="excelVisible"
      @hiding="excelVisible = false"
      :width="380"
      height="auto"
      :show-close-button="true"
    >
      <DxToolbarItem
        widget="dxButton"
        toolbar="bottom"
        location="after"
        :options="excelExportOptions"
      />
      <DxToolbarItem
        widget="dxButton"
        toolbar="bottom"
        location="after"
        :options="excelCancelOptions"
      />
      <DxForm
        :form-data="excelFormData"
        label-location="top"
        :col-count="1"
      >
        <DxItem
          data-field="fileName"
          :label="EXCEL_FILE_NAME_LABEL"
          editor-type="dxTextBox"
          :editor-options="EXCEL_FILE_NAME_EDITOR_OPTIONS"
        />
        <DxGroupItem
          caption="Chart Image Offset from DataGrid (cells)"
          :col-count="2"
        >
          <DxItem
            data-field="imageCol"
            :label="EXCEL_IMAGE_COL_LABEL"
            editor-type="dxNumberBox"
            :editor-options="EXCEL_IMAGE_COL_EDITOR_OPTIONS"
          />
          <DxItem
            data-field="imageRow"
            :label="EXCEL_IMAGE_ROW_LABEL"
            editor-type="dxNumberBox"
            :editor-options="EXCEL_IMAGE_ROW_EDITOR_OPTIONS"
          />
        </DxGroupItem>
      </DxForm>
    </DxPopup>

    <DxDataGrid
      ref="gridRef"
      :data-source="employees"
      :show-borders="true"
      key-expr="ID"
      class="data-grid"
    >
      <DxColumn data-field="FirstName"/>
      <DxColumn data-field="LastName"/>
      <DxColumn data-field="City"/>
      <DxColumn data-field="State"/>
      <DxColumn
        data-field="Position"
        :width="130"
      />
    </DxDataGrid>

    <DxChart
      ref="chartRef"
      :data-source="chartDataSource"
      class="chart"
      @point-click="onChartPointClick"
    >
      <DxCommonSeriesSettings
        argument-field="state"
        type="bar"
        hover-mode="allArgumentPoints"
        selection-mode="allArgumentPoints"
      >
        <DxLabel
          :visible="true"
          :format="CHART_LABEL_FORMAT"
        />
      </DxCommonSeriesSettings>
      <DxSeries
        value-field="year2004"
        name="2004"
      />
      <DxSeries
        value-field="year2001"
        name="2001"
      />
      <DxSeries
        value-field="year1998"
        name="1998"
      />
      <DxTitle text="Gross State Product within the Great Lakes Region"/>
      <DxLegend
        vertical-alignment="top"
        horizontal-alignment="right"
      />
      <DxChartExport :enabled="true"/>
    </DxChart>
  </div>
</template>
