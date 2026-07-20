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
  DxLabel,
} from 'devextreme-vue/chart';
import DxButton from 'devextreme-vue/button';
import DxPopup, { DxToolbarItem } from 'devextreme-vue/popup';
import DxForm from 'devextreme-vue/form';
import {
  employees,
  chartDataSource,
  CHART_LABEL_FORMAT,
  PDF_FORM_ITEMS,
  EXCEL_FORM_ITEMS,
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
        :items="PDF_FORM_ITEMS"
      />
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
        :items="EXCEL_FORM_ITEMS"
      />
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
      @point-click="handleChartPointClick"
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
