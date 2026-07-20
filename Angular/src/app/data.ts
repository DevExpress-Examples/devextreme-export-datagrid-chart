import type { dxFormGroupItem, dxFormSimpleItem } from 'devextreme/ui/form';

export interface Employee {
  ID: number;
  FirstName: string;
  LastName: string;
  Position: string;
  State: string;
  City: string;
}

export interface StateData {
  state: string;
  year1998: number;
  year2001: number;
  year2004: number;
}

export const employees: Employee[] = [
  { ID: 1,  FirstName: 'John',    LastName: 'Heart',     Position: 'CEO',              State: 'California', City: 'Los Angeles' },
  { ID: 2,  FirstName: 'Olivia',  LastName: 'Peyton',    Position: 'Sales Assistant',  State: 'California', City: 'Los Angeles' },
  { ID: 3,  FirstName: 'Robert',  LastName: 'Reagan',    Position: 'CMO',              State: 'Arkansas',   City: 'Bentonville' },
  { ID: 4,  FirstName: 'Greta',   LastName: 'Sims',      Position: 'HR Manager',       State: 'Georgia',    City: 'Atlanta' },
  { ID: 5,  FirstName: 'Brett',   LastName: 'Wade',      Position: 'IT Manager',       State: 'Idaho',      City: 'Boise' },
  { ID: 6,  FirstName: 'Sandra',  LastName: 'Johnson',   Position: 'Controller',       State: 'Utah',       City: 'Beaver' },
  { ID: 7,  FirstName: 'Kevin',   LastName: 'Carter',    Position: 'Shipping Manager', State: 'California', City: 'San Diego' },
  { ID: 8,  FirstName: 'Cynthia', LastName: 'Stanwick',  Position: 'HR Assistant',     State: 'Arkansas',   City: 'Little Rock' },
  { ID: 9,  FirstName: 'Kent',    LastName: 'Samuelson', Position: 'Ombudsman',        State: 'Missouri',   City: 'St. Louis' },
  { ID: 10, FirstName: 'Taylor',  LastName: 'Riley',     Position: 'Network Admin',    State: 'California', City: 'San Jose' },
];

export const chartDataSource: StateData[] = [
  { state: 'Illinois',  year1998: 423.721, year2001: 476.851, year2004: 528.904 },
  { state: 'Indiana',   year1998: 178.719, year2001: 195.769, year2004: 227.271 },
  { state: 'Michigan',  year1998: 308.845, year2001: 335.793, year2004: 372.576 },
  { state: 'Ohio',      year1998: 348.555, year2001: 374.771, year2004: 418.258 },
  { state: 'Wisconsin', year1998: 160.274, year2001: 182.373, year2004: 211.727 },
];

export const PDF_PAGE_SIZE_LABEL = { text: 'Page Format' };
export const PDF_PAGE_SIZE_EDITOR_OPTIONS = { items: ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'Letter', 'Legal'] };
export const PDF_ORIENTATION_LABEL = { text: 'Orientation' };
export const PDF_ORIENTATION_EDITOR_OPTIONS = {
  dataSource: [
    { text: 'Portrait', value: 'p' },
    { text: 'Landscape', value: 'l' },
  ],
  displayExpr: 'text',
  valueExpr: 'value',
};
export const EXCEL_FILE_NAME_LABEL = { text: 'File Name' };
export const EXCEL_FILE_NAME_EDITOR_OPTIONS = { placeholder: 'Enter file name' };
export const EXCEL_IMAGE_COL_LABEL = { text: 'Column Offset' };
export const EXCEL_IMAGE_COL_EDITOR_OPTIONS = { min: 0, showSpinButtons: true };
export const EXCEL_IMAGE_ROW_LABEL = { text: 'Row Offset' };
export const EXCEL_IMAGE_ROW_EDITOR_OPTIONS = { min: 0, showSpinButtons: true };
export const CHART_LABEL_FORMAT = { type: 'fixedPoint', precision: 0 };

export const PDF_FORM_ITEMS: dxFormSimpleItem[] = [
  {
    dataField: 'pageSize',
    label: PDF_PAGE_SIZE_LABEL,
    editorType: 'dxSelectBox',
    editorOptions: PDF_PAGE_SIZE_EDITOR_OPTIONS,
  },
  {
    dataField: 'orientation',
    label: PDF_ORIENTATION_LABEL,
    editorType: 'dxSelectBox',
    editorOptions: PDF_ORIENTATION_EDITOR_OPTIONS,
  },
];

export const EXCEL_FORM_ITEMS: (dxFormSimpleItem | dxFormGroupItem)[] = [
  {
    dataField: 'fileName',
    label: EXCEL_FILE_NAME_LABEL,
    editorType: 'dxTextBox',
    editorOptions: EXCEL_FILE_NAME_EDITOR_OPTIONS,
  },
  {
    itemType: 'group',
    caption: 'Chart Image Offset from DataGrid (cells)',
    colCount: 2,
    items: [
      {
        dataField: 'imageCol',
        label: EXCEL_IMAGE_COL_LABEL,
        editorType: 'dxNumberBox',
        editorOptions: EXCEL_IMAGE_COL_EDITOR_OPTIONS,
      } as dxFormSimpleItem,
      {
        dataField: 'imageRow',
        label: EXCEL_IMAGE_ROW_LABEL,
        editorType: 'dxNumberBox',
        editorOptions: EXCEL_IMAGE_ROW_EDITOR_OPTIONS,
      } as dxFormSimpleItem,
    ],
  },
];
