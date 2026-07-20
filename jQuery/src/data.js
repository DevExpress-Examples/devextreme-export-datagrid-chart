var employees = [{
  "ID": 1,
  "FirstName": "John",
  "LastName": "Heart",
  "Position": "CEO",
  "State": "California",
  "City": "Los Angeles"
}, {
  "ID": 2,
  "FirstName": "Olivia",
  "LastName": "Peyton",
  "Position": "Sales Assistant",
  "State": "California",
  "City": "Los Angeles"
}, {
  "ID": 3,
  "FirstName": "Robert",
  "LastName": "Reagan",
  "Position": "CMO",
  "State": "Arkansas",
  "City": "Bentonville"
}, {
  "ID": 4,
  "FirstName": "Greta",
  "LastName": "Sims",
  "Position": "HR Manager",
  "State": "Georgia",
  "City": "Atlanta"
}, {
  "ID": 5,
  "FirstName": "Brett",
  "LastName": "Wade",
  "Position": "IT Manager",
  "State": "Idaho",
  "City": "Boise"
}, {
  "ID": 6,
  "FirstName": "Sandra",
  "LastName": "Johnson",
  "Position": "Controller",
  "State": "Utah",
  "City": "Beaver"
}, {
  "ID": 7,
  "FirstName": "Kevin",
  "LastName": "Carter",
  "Position": "Shipping Manager",
  "State": "California",
  "City": "San Diego"
}, {
  "ID": 8,
  "FirstName": "Cynthia",
  "LastName": "Stanwick",
  "Position": "HR Assistant",
  "State": "Arkansas",
  "City": "Little Rock"
}, {
  "ID": 9,
  "FirstName": "Kent",
  "LastName": "Samuelson",
  "Position": "Ombudsman",
  "State": "Missouri",
  "City": "St. Louis"
}, {
  "ID": 10,
  "FirstName": "Taylor",
  "LastName": "Riley",
  "Position": "Network Admin",
  "State": "California",
  "City": "San Jose"
}];

var dataSource = [{
  state: "Illinois",
  year1998: 423.721,
  year2001: 476.851,
  year2004: 528.904
}, {
  state: "Indiana",
  year1998: 178.719,
  year2001: 195.769,
  year2004: 227.271
}, {
  state: "Michigan",
  year1998: 308.845,
  year2001: 335.793,
  year2004: 372.576
}, {
  state: "Ohio",
  year1998: 348.555,
  year2001: 374.771,
  year2004: 418.258
}, {
  state: "Wisconsin",
  year1998: 160.274,
  year2001: 182.373,
  year2004: 211.727
}];

var PDF_PAGE_SIZE_LABEL = { text: 'Page Format' };
var PDF_PAGE_SIZE_EDITOR_OPTIONS = { items: ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'Letter', 'Legal'] };
var PDF_ORIENTATION_LABEL = { text: 'Orientation' };
var PDF_ORIENTATION_EDITOR_OPTIONS = {
  dataSource: [
    { text: 'Portrait', value: 'p' },
    { text: 'Landscape', value: 'l' }
  ],
  displayExpr: 'text',
  valueExpr: 'value'
};
var EXCEL_FILE_NAME_LABEL = { text: 'File Name' };
var EXCEL_FILE_NAME_EDITOR_OPTIONS = { placeholder: 'Enter file name' };
var EXCEL_IMAGE_COL_LABEL = { text: 'Column Offset' };
var EXCEL_IMAGE_COL_EDITOR_OPTIONS = { min: 0, showSpinButtons: true };
var EXCEL_IMAGE_ROW_LABEL = { text: 'Row Offset' };
var EXCEL_IMAGE_ROW_EDITOR_OPTIONS = { min: 0, showSpinButtons: true };
var CHART_LABEL_FORMAT = { type: 'fixedPoint', precision: 0 };

var pdfFormData = { pageSize: 'A4', orientation: 'p' };
var excelFormData = { fileName: 'DataGrid', imageCol: 1, imageRow: 1 };

var PDF_FORM_ITEMS = [
  {
    dataField: 'pageSize',
    label: PDF_PAGE_SIZE_LABEL,
    editorType: 'dxSelectBox',
    editorOptions: PDF_PAGE_SIZE_EDITOR_OPTIONS
  },
  {
    dataField: 'orientation',
    label: PDF_ORIENTATION_LABEL,
    editorType: 'dxSelectBox',
    editorOptions: PDF_ORIENTATION_EDITOR_OPTIONS
  }
];

var EXCEL_FORM_ITEMS = [
  {
    dataField: 'fileName',
    label: EXCEL_FILE_NAME_LABEL,
    editorType: 'dxTextBox',
    editorOptions: EXCEL_FILE_NAME_EDITOR_OPTIONS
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
        editorOptions: EXCEL_IMAGE_COL_EDITOR_OPTIONS
      },
      {
        dataField: 'imageRow',
        label: EXCEL_IMAGE_ROW_LABEL,
        editorType: 'dxNumberBox',
        editorOptions: EXCEL_IMAGE_ROW_EDITOR_OPTIONS
      }
    ]
  }
];
