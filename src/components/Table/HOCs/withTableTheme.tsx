import React from 'react';
import { MuiThemeProvider, createMuiTheme } from '@material-ui/core/styles';

import { default as MUIDataTable, MUIDataTableProps } from 'mui-datatables';

export interface IMUIDataTableThemeProps extends MUIDataTableProps {
  customThemeOverride?: {
    [key: string]: any;
  };
}

export const withTableTheme = (WrappedComponent: React.ComponentType<MUIDataTableProps>): React.FC<IMUIDataTableThemeProps> => {
  return ({ options, customThemeOverride = {}, ...props }) => {
    Object.assign(options, LOCALIZE_OPTIONS);
    return (
      <MuiThemeProvider
        theme={outerTheme => ({
          ...outerTheme,
          palette: MuiDataTablePalette.palette,
          overrides: { ...MuiDataTableOverrides, ...customThemeOverride },
        })}>
        <WrappedComponent options={options} {...props} />
      </MuiThemeProvider>
    );
  };
};

export const MUIDataTableWithTheme = withTableTheme(MUIDataTable);

const MuiDataTablePalette = createMuiTheme({
  palette: {
    type: 'dark',
    background: {
      default: '#353535',
    },
    primary: {
      main: '#53B49D',
    },
    secondary: {
      main: '#d63232',
    },
  },
});

const MuiDataTableOverrides = {
  MUIDataTableHeadCell: {
    data: {
      fontSize: '1rem',
    },
    fixedHeader: {
      fontSize: '1.2rem',
    },
  },
  MUIDataTableToolbar: {
    root: {
      padding: '16px 24px 0 24px',
    },
    actions: {
      flex: '1 1 auto',
      textAlign: 'right',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'flex-end',
    },
    left: {
      flex: '0 1 auto',
    },
  },
  MUIDataTableFilter: {
    reset: {
      fontSize: '1rem',
    },
    resetLink: {
      fontSize: '1rem',
      color: 'red',
    },
  },
  MUIDataTableViewCol: {
    title: {
      fontSize: '1rem',
    },
  },
  MUIDataTable: {
    responsiveScroll: {
      minHeight: 'calc(100vh - 290px)',
      maxHeight: 'calc(100vh - 290px)',
    },
    paper: {
      minHeight: 'calc(100vh - 160px)',
    },
  },
  MUIDataTableBody: {
    emptyTitle: {
      fontSize: '1rem',
      textAlign: 'center',
    },
  },
  MUIDataTableBodyCell: {
    root: {
      color: '#fff',
      fontWeight: 400,
      maxWidth: '270px',
      minWidth: '100px',
      padding: '20px 16px 20px 20px',
      fontSize: '1rem',
    },
  },
  MUIDataTableSelectCell: {
    root: {
      display: 'none',
    },
  },
};

const LOCALIZE_OPTIONS = {
  textLabels: {
    body: {
      noMatch: '請查詢資料',
      toolTip: '',
    },
    toolbar: {
      search: '搜尋',
      downloadCsv: '下載本表',
      print: '列印',
      viewColumns: '顯示欄位',
      filterTable: '篩選器',
    },
    viewColumns: {
      title: '顯示欄位',
      titleAria: '顯示/隱藏 欄位',
    },
    filter: {
      title: '篩選器',
      all: '全選',
      reset: '重置',
    },
    pagination: {
      next: '下一頁',
      previous: '前一頁',
      rowsPerPage: '單頁行數:',
      displayRows: '的',
    },
    selectedRows: {
      text: '已選擇(列)',
      delete: '刪除',
      deleteAria: '刪除已選擇(列)',
    },
  },
};
