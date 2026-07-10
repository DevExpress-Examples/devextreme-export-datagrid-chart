import {
  useRef,
  useCallback,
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
import {
  employees,
  chartDataSource,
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
  CHART_LABEL_FORMAT,
} from './data';
import useGridExport from './hooks/useGridExport';

function App(): JSX.Element {
  const gridRef = useRef<DataGridRef>(null);
  const chartRef = useRef<ChartRef>(null);
  const {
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
  } = useGridExport({ gridRef, chartRef });

  const handleChartPointClick = useCallback((e: { target: { select: () => void } }) => {
    e.target.select();
  }, []);

  return (
    <div className="main">
      <div className="buttons-container">
        <Button
          text="Export to PDF"
          icon="exportpdf"
          type="default"
          stylingMode="contained"
          onClick={showPdfPopup}
        />
        <Button
          text="Export to Excel"
          icon="xlsxfile"
          type="success"
          stylingMode="contained"
          onClick={showExcelPopup}
        />
      </div>

      <Popup
        title="Export to PDF"
        visible={pdfVisible}
        onHiding={hidePdfPopup}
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
        onHiding={hideExcelPopup}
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
        onPointClick={handleChartPointClick}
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
