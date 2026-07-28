import { Component, ChangeDetectionStrategy, ViewChild } from '@angular/core';
import { DxButtonModule } from 'devextreme-angular/ui/button';
import { DxDataGridModule, DxDataGridComponent } from 'devextreme-angular/ui/data-grid';
import { DxChartModule, DxChartComponent } from 'devextreme-angular/ui/chart';
import { DxPopupModule } from 'devextreme-angular/ui/popup';
import { DxFormModule } from 'devextreme-angular/ui/form';
import {
  stateProducts,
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
  imports: [DxButtonModule, DxDataGridModule, DxChartModule, DxPopupModule, DxFormModule],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  @ViewChild('grid')  gridComponent!:  DxDataGridComponent;
  @ViewChild('chart') chartComponent!: DxChartComponent;

  readonly stateProducts = stateProducts;

  pdfVisible   = false;
  excelVisible = false;

  pdfFormData: PdfFormData     = { pageSize: 'A4', orientation: 'p' };
  excelFormData: ExcelFormData = { fileName: 'DataGrid', imageCol: 1, imageRow: 1 };

  readonly pdfPageSizeEditorOptions = { items: ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'Letter', 'Legal'] };
  readonly pdfOrientationEditorOptions = {
    dataSource: [
      { text: 'Portrait', value: 'p' },
      { text: 'Landscape', value: 'l' },
    ],
    displayExpr: 'text',
    valueExpr: 'value',
  };
  readonly excelFileNameEditorOptions = { placeholder: 'Enter file name' };
  readonly excelImageColEditorOptions = { min: 0, showSpinButtons: true };
  readonly excelImageRowEditorOptions = { min: 0, showSpinButtons: true };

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
