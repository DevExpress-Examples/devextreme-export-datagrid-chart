<script setup lang="ts">
import { ref } from 'vue';
import 'devextreme/dist/css/dx.material.blue.light.compact.css';
import DxDataGrid, { DxColumn } from 'devextreme-vue/data-grid';
import DxChart, {
  DxCommonSeriesSettings,
  DxSeries,
  DxTitle,
  DxLegend,
  DxExport as DxChartExport,
  DxLabel as DxChartLabel,
  DxFormat,
} from 'devextreme-vue/chart';
import DxButton from 'devextreme-vue/button';
import DxPopup, { DxToolbarItem } from 'devextreme-vue/popup';
import DxForm, { DxSimpleItem, DxGroupItem, DxLabel as DxFormLabel } from 'devextreme-vue/form';
import {
  stateProducts,
} from '../data';
import { useGridExport } from '../composables/useGridExport';

const gridRef = ref<InstanceType<typeof DxDataGrid>>();
const chartRef = ref<InstanceType<typeof DxChart>>();
const {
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
} = useGridExport({ gridRef, chartRef });
</script>

<template>
  <div>
    <div class="buttons-container">
      <DxButton
        text="Export to PDF"
        icon="exportpdf"
        type="default"
        styling-mode="contained"
        @click="showPdfPopup"
      />
      <DxButton
        text="Export to Excel"
        icon="xlsxfile"
        type="success"
        styling-mode="contained"
        @click="showExcelPopup"
      />
    </div>

    <DxPopup
      title="Export to PDF"
      :visible="pdfVisible"
      @hiding="hidePdfPopup"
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
        <DxSimpleItem
          data-field="pageSize"
          editor-type="dxSelectBox"
          :editor-options="{ items: ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'Letter', 'Legal'] }"
        >
          <DxFormLabel text="Page Format"/>
        </DxSimpleItem>
        <DxSimpleItem
          data-field="orientation"
          editor-type="dxSelectBox"
          :editor-options="{
            dataSource: [
              { text: 'Portrait', value: 'p' },
              { text: 'Landscape', value: 'l' }
            ],
            displayExpr: 'text',
            valueExpr: 'value'
          }"
        >
          <DxFormLabel text="Orientation"/>
        </DxSimpleItem>
      </DxForm>
    </DxPopup>

    <DxPopup
      title="Export to Excel"
      :visible="excelVisible"
      @hiding="hideExcelPopup"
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
        <DxSimpleItem
          data-field="fileName"
          editor-type="dxTextBox"
          :editor-options="{ placeholder: 'Enter file name' }"
        >
          <DxFormLabel text="File Name"/>
        </DxSimpleItem>
        <DxGroupItem
          caption="Chart Image Offset from DataGrid (cells)"
          :col-count="2"
        >
          <DxSimpleItem
            data-field="imageCol"
            editor-type="dxNumberBox"
            :editor-options="{ min: 0, showSpinButtons: true }"
          >
            <DxFormLabel text="Column Offset"/>
          </DxSimpleItem>
          <DxSimpleItem
            data-field="imageRow"
            editor-type="dxNumberBox"
            :editor-options="{ min: 0, showSpinButtons: true }"
          >
            <DxFormLabel text="Row Offset"/>
          </DxSimpleItem>
        </DxGroupItem>
      </DxForm>
    </DxPopup>

    <DxDataGrid
      ref="gridRef"
      :data-source="stateProducts"
      :show-borders="true"
      key-expr="state"
      class="data-grid"
    >
      <DxColumn
        data-field="state"
        caption="State"
      />
      <DxColumn
        data-field="year2004"
        caption="2004"
      />
      <DxColumn
        data-field="year2001"
        caption="2001"
      />
      <DxColumn
        data-field="year1998"
        caption="1998"
      />
    </DxDataGrid>

    <DxChart
      ref="chartRef"
      :data-source="stateProducts"
      class="chart"
      @point-click="handleChartPointClick"
    >
      <DxCommonSeriesSettings
        argument-field="state"
        type="bar"
        hover-mode="allArgumentPoints"
        selection-mode="allArgumentPoints"
      >
        <DxChartLabel :visible="true">
          <DxFormat
            type="fixedPoint"
            :precision="0"
          />
        </DxChartLabel>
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
