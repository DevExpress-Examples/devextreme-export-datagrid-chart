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
  Label as ChartLabel,
  Format,
} from 'devextreme-react/chart';
import type { ChartRef } from 'devextreme-react/chart';
import Button from 'devextreme-react/button';
import Popup, { ToolbarItem } from 'devextreme-react/popup';
import Form, { Item, GroupItem, Label as FormLabel } from 'devextreme-react/form';
import {
  stateProducts,
} from './data';
import useGridExport from './hooks/useGridExport';

const pageSizeOptions = {
  items: ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'Letter', 'Legal'],
};

const orientationOptions = {
  dataSource: [
    { text: 'Portrait', value: 'p' },
    { text: 'Landscape', value: 'l' },
  ],
  displayExpr: 'text',
  valueExpr: 'value',
};

const fileNameOptions = {
  placeholder: 'Enter file name',
};

const offsetOptions = {
  min: 0,
  showSpinButtons: true,
};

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
            editorType="dxSelectBox"
            editorOptions={pageSizeOptions}
          >
            <FormLabel text="Page Format" />
          </Item>
          <Item
            dataField="orientation"
            editorType="dxSelectBox"
            editorOptions={orientationOptions}
          >
            <FormLabel text="Orientation" />
          </Item>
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
            editorType="dxTextBox"
            editorOptions={fileNameOptions}
          >
            <FormLabel text="File Name" />
          </Item>
          <GroupItem caption="Chart Image Offset from DataGrid (cells)" colCount={2}>
            <Item
              dataField="imageCol"
              editorType="dxNumberBox"
              editorOptions={offsetOptions}
            >
              <FormLabel text="Column Offset" />
            </Item>
            <Item
              dataField="imageRow"
              editorType="dxNumberBox"
              editorOptions={offsetOptions}
            >
              <FormLabel text="Row Offset" />
            </Item>
          </GroupItem>
        </Form>
      </Popup>

      <DataGrid
        ref={gridRef}
        dataSource={stateProducts}
        showBorders={true}
        keyExpr="state"
        className="data-grid"
      >
        <Column dataField="state" caption="State" />
        <Column dataField="year2004" caption="2004" />
        <Column dataField="year2001" caption="2001" />
        <Column dataField="year1998" caption="1998" />
      </DataGrid>

      <Chart
        ref={chartRef}
        dataSource={stateProducts}
        className="chart"
        onPointClick={handleChartPointClick}
      >
        <CommonSeriesSettings
          argumentField="state"
          type="bar"
          hoverMode="allArgumentPoints"
          selectionMode="allArgumentPoints"
        >
          <ChartLabel visible={true}>
            <Format type="fixedPoint" precision={0} />
          </ChartLabel>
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
