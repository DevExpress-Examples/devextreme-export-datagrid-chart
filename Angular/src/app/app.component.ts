import { Component, ChangeDetectionStrategy, ViewChild } from '@angular/core';
import { DxButtonModule } from 'devextreme-angular/ui/button';
import { DxDataGridModule, DxDataGridComponent } from 'devextreme-angular/ui/data-grid';
import { DxChartModule, DxChartComponent } from 'devextreme-angular/ui/chart';
import { DxPopupModule } from 'devextreme-angular/ui/popup';
import { DxiPopupToolbarItemModule } from 'devextreme-angular/ui/popup/nested';
import { DxFormModule, DxiFormItemModule } from 'devextreme-angular/ui/form';
import {
  employees,
  chartDataSource,
  CHART_LABEL_FORMAT,
  PDF_PAGE_SIZE_LABEL,
  PDF_PAGE_SIZE_EDITOR_OPTIONS,
  PDF_ORIENTATION_LABEL,
  PDF_ORIENTATION_EDITOR_OPTIONS,
  EXCEL_FILE_NAME_LABEL,
  EXCEL_FILE_NAME_EDITOR_OPTIONS,
  EXCEL_IMAGE_COL_LABEL,
  EXCEL_IMAGE_COL_EDITOR_OPTIONS,
  EXCEL_IMAGE_ROW_LABEL,
  EXCEL_IMAGE_ROW_EDITOR_OPTIONS,
} from './data';
import { exportGridToPdf, exportGridToExcel } from './grid-export';


interface PdfFormData {
  pageSize: string;
  orientation: string;
}

interface ExcelFormData {
  fileName: string;
  imageCol: number;
  imageRow: number;
}

@Component({
  selector: 'app-root',
  imports: [DxButtonModule, DxDataGridModule, DxChartModule, DxPopupModule, DxiPopupToolbarItemModule, DxFormModule, DxiFormItemModule],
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

  readonly chartLabelFormat = CHART_LABEL_FORMAT;
  readonly pdfPageSizeLabel = PDF_PAGE_SIZE_LABEL;
  readonly pdfPageSizeEditorOptions = PDF_PAGE_SIZE_EDITOR_OPTIONS;
  readonly pdfOrientationLabel = PDF_ORIENTATION_LABEL;
  readonly pdfOrientationEditorOptions = PDF_ORIENTATION_EDITOR_OPTIONS;
  readonly excelFileNameLabel = EXCEL_FILE_NAME_LABEL;
  readonly excelFileNameEditorOptions = EXCEL_FILE_NAME_EDITOR_OPTIONS;
  readonly excelImageColLabel = EXCEL_IMAGE_COL_LABEL;
  readonly excelImageColEditorOptions = EXCEL_IMAGE_COL_EDITOR_OPTIONS;
  readonly excelImageRowLabel = EXCEL_IMAGE_ROW_LABEL;
  readonly excelImageRowEditorOptions = EXCEL_IMAGE_ROW_EDITOR_OPTIONS;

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
