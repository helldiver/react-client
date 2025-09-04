import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { withTheme } from '@material-ui/core/styles';
import { CSVLink } from 'react-csv';
import { fmtLocalDate } from '../../../utils/date';

import { withTableTheme, IMUIDataTableThemeProps } from './withTableTheme';
import { SelectField } from '../../../ui/SelectField';
import { Typography } from '../../../ui/Typography';
import { Grid } from '../../../ui/layout/Grid';
import { Chip } from '../../../ui/Chip';
import { PopoverButton } from '../../../ui/Button';
import { Icon } from '../../../ui/Icons';
import { CircularProgress } from '../../../ui/Progress';

import { default as datatables, MUIDataTableColumn, MUIDataTableOptions } from 'mui-datatables';

type toolbarOption = 'time' | 'filter' | 'csv';

type footerOptions = 'sum' | 'sumOnDownload';

export interface ICustomTabelOptions extends MUIDataTableOptions {
  toolbarOptions?: Array<toolbarOption>;
  footerOptions?: footerOptions[];
  query?: any;
  extraData?: any;
  customFilterColumns?: IOptions[];
  customSumableColumns?: ISumColumnInfo[];
  csvReport?: {
    [key: string]: any;
  }[];
  rowsExpanded?: number[];
  expandableRowsOnClick?: boolean;
  customCsvFetchMethod?: (from: number, to: number) => any;
}

interface IOptions {
  value: string;
  text: string;
  options: string[];
}

interface ISumColumnInfo {
  key: string;
  text: string;
}

interface ITableCell {
  [key: string]: string | number;
}

export const withCustomToolbar = (WrappedComponent: React.ComponentType<IMUIDataTableThemeProps>): React.FC<IMUIDataTableThemeProps> => {
  return ({ data, options: customOptions, ...props }) => {
    const {
      toolbarOptions = [],
      query,
      csvReport = [],
      customFilterColumns = [],
      customCsvFetchMethod,
      ...options
    } = customOptions as ICustomTabelOptions;
    // build filter
    const [filterState, setFilter] = useState<{ [key: string]: any }>({});

    const handleChange = (k: string) => (v: any) => {
      if (filterState[k] === v) return;
      setFilter({ ...filterState, [k]: v });
    };

    const filterOptionsSet = customFilterColumns.map(column => {
      const keyGroup = column.options.length === 0 ? [...new Set(data.map((space: ITableCell) => space[column.value]))] : column.options;
      return [
        {
          value: 'all',
          text: '全選',
        },
        ...keyGroup.map(key => ({
          value: key,
          text: key,
        })),
      ];
    });

    const filterColumn = customFilterColumns.map((column, idx) => ({ ...column, options: filterOptionsSet[idx] }));
    const filteredData = data.filter((space: ITableCell) => {
      const arr = Object.keys(filterState).map(key =>
        filterState[key] === '' || filterState[key] === 'all' ? true : space[key] === filterState[key],
      );

      return !arr.includes(false);
    });

    // render filter on toolbar
    const renderFilter = (column: any) => (
      <Grid key={column.text} item>
        <SelectField
          options={column.options}
          label={column.text}
          onChange={handleChange(column.value)}
          value={filterState[column.value] || ''}
        />
      </Grid>
    );

    const TimeBar = () => (
      <Typography variant="subtitle1">
        查詢時間:&nbsp;{fmtLocalDate('YYYY/MM/DD HH:mm', query.from)}&nbsp;至&nbsp;{fmtLocalDate('YYYY/MM/DD HH:mm', query.to)}
      </Typography>
    );

    const CsvDownload = () => {
      const csvComponent = useRef<any>();
      const [csvData, setCsvData] = useState([]);
      const [btnIsActive, toggleBtnActive] = useState(true);
      const handleCsvBtnClick = () => {
        let csvProcessedData = [];

        if (customCsvFetchMethod) {
          (async function() {
            toggleBtnActive(false);
            csvProcessedData = await customCsvFetchMethod(query.from.getTime(), query.to.getTime());
            setCsvData(csvProcessedData);
          })();
        }
      };

      useEffect(() => {
        if (!!csvData.length && csvComponent.current) {
          csvComponent.current.link.click();
          toggleBtnActive(true);
        }
      }, [csvData]);

      return (
        <>
          <PopoverButton label="下載報表" onClick={handleCsvBtnClick} disabled={!btnIsActive}>
            <StyledIcon color={btnIsActive ? 'action' : 'disabled'}>insert_drive_file</StyledIcon>
            {!btnIsActive && <CircularProgress size={40} color="secondary" style={{ position: 'absolute' }} />}
          </PopoverButton>
          <CSVLink
            ref={csvComponent}
            data={csvData}
            filename={fmtLocalDate('MM月DD日HH時', query.from) + '-' + fmtLocalDate('MM月DD日HH時', query.to) + '報表.csv'}
            style={{ display: 'none' }}
          />
        </>
      );
    };

    const CustomToolbar = () => {
      return (
        <>
          {toolbarOptions.includes('time') && query && (
            <TimeBarGrid container item xs justify="flex-end">
              <TimeBar />
            </TimeBarGrid>
          )}
          {toolbarOptions.includes('filter') && !!customFilterColumns.length && (
            <FilterWrapperGrid item container xs spacing={2} justify="flex-start">
              {!!customFilterColumns.length && filterColumn.map(renderFilter)}
            </FilterWrapperGrid>
          )}
          {toolbarOptions.includes('csv') && !!data.length && <CsvDownload />}
        </>
      );
    };
    Object.assign(options, {
      customToolbar: () => <CustomToolbar />,
    });
    return <WrappedComponent data={filteredData} options={options} {...props} />;
  };
};

const FilterWrapperGrid = styled(Grid)`
  order: -2;
  flex-grow: 2;
  padding-right: 2rem;
  text-align: left;
`;

const TimeBarGrid = styled(Grid)`
  order: -1;
  padding-right: 2rem;
  text-align: left;
`;

const StyledChip = styled(Chip)`
  margin: auto 1rem;
  font-size: 1rem;
  & [class*='MuiChip-label'] {
    font-size: 1rem;
  }
`;

const StyledIcon = withTheme(styled(Icon)`
  &:hover {
    color: ${({ theme }) => theme.palette.primary.main};
  }
`);

//建立加總值在表單的footer
export const withSum = (WrappedComponent: React.ComponentType<IMUIDataTableThemeProps>): React.FC<IMUIDataTableThemeProps> => {
  return ({ data: rowsData, options: customOptions, columns, ...props }) => {
    const { footerOptions = [], customSumableColumns = [], extraData = [], ...options } = customOptions as ICustomTabelOptions;
    const sumVal = getSumVal();

    function getSumVal() {
      let state: ITableCell = {
        [(columns[0] as MUIDataTableColumn).name]: 'Total',
      };

      customSumableColumns.forEach(column => {
        Object.assign(state, { [column.key]: 0 });
      });

      rowsData.forEach((rowData: ITableCell) => {
        customSumableColumns.forEach(column => {
          const value = parseFloat(rowData[column.key] as string);
          (state[column.key] as number) += isNaN(value) ? 0 : value;
        });
      });

      Object.keys(state).forEach(key => {
        if (typeof state[key] === 'string') return;
        const val = state[key] === NaN ? '-' : (state[key] as number).toFixed(2);

        state = {
          ...state,
          [key]: val,
        };
      });
      return rowsData.length === 0 ? null : state;
    }

    const CustomFooter = () => {
      return (
        <>
          {footerOptions.includes('sum') && sumVal && (
            <thead>
              <FooterGrid container component="tr" justify="flex-end" alignItems="stretch">
                <Grid item component="th" md={4} xs={2}>
                  總計
                </Grid>
                <Grid item container component="th" justify="space-evenly" md={8} xs={10}>
                  {customSumableColumns.map(column => (
                    <FooterGridItem item key={column.key} md="auto" xs={4}>
                      {column.text}: {sumVal[column.key]}
                    </FooterGridItem>
                  ))}
                </Grid>
              </FooterGrid>
            </thead>
          )}
        </>
      );
    };

    // render toolbar
    Object.assign(options, {
      customFooter: () => <CustomFooter />,
    });

    // add to csv file
    if (footerOptions.includes('sumOnDownload')) {
      Object.assign(options, {
        onDownload: (buildHead: any, buildBody: any, columns: any, data: any) => {
          const displayKeys = columns
            .filter((column: MUIDataTableColumn) => (column.options && column.options.display !== 'false') || true)
            .map((filteredColumn: MUIDataTableColumn) => filteredColumn.name) as string[];

          const combinedData = [
            ...extraData.map((exData: any, idx: number) => ({
              index: data.length + idx,
              data: displayKeys.map(key => exData[key]),
            })),
            ...data,
          ];
          combinedData.forEach((data, idx) => {
            combinedData[idx].index = idx;
          });

          let footerArr = Array(data[0].data.length).fill('');
          customSumableColumns.forEach(column => {
            const targetIdx = columns.findIndex((el: any) => el.name === column.key);
            footerArr[targetIdx] = (sumVal && sumVal[column.key] && parseFloat(sumVal[column.key] as string)) || 0;
          });
          footerArr[0] = '總計';

          const csvData = [
            ...combinedData,
            {
              index: data.length,
              data: footerArr,
            },
          ];

          return (
            buildHead(
              columns.map((column: any) => ({
                name: column.label,
                download: column.download,
              })),
            ) + buildBody(csvData)
          );
        },
      });
    } else {
      Object.assign(options, {
        onDownload: (buildHead: any, buildBody: any, csvColumns: any, data: any) => {
          const displayKeys = columns
            .filter((column: MUIDataTableColumn) => (column.options && column.options.display !== 'false') || true)
            .map((filteredColumn: MUIDataTableColumn) => filteredColumn.name);

          const csvData = [
            ...extraData.map((exData: any, idx: number) => ({
              index: data.length + idx,
              data: displayKeys.map(key => exData[key]),
            })),
            ...data,
          ];
          csvData.forEach((data, idx) => {
            csvData[idx].index = idx;
          });

          return (
            buildHead(
              csvColumns.map((column: any) => ({
                name: column.label,
                download: column.download,
              })),
            ) + buildBody(csvData)
          );
        },
      });
    }
    return <WrappedComponent columns={columns} data={rowsData} options={options} {...props} />;
  };
};
export const MUIDataTableWithStyle = withTableTheme(datatables);
export const MUICustomDataTable = withCustomToolbar(withSum(MUIDataTableWithStyle));

const FooterGrid = styled(Grid)`
  padding: 0;
  font-size: 1.7rem;

  & > th:first-child {
    display: flex;
    justify-content: center;
    align-items: center;
  }
`;

const FooterGridItem = styled(Grid)`
  padding: 0.4rem;
`;
