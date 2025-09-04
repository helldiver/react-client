export const MENU = [
  {
    text: '用電查詢',
    target: '',
    icon: 'multiline_chart',
    submenu: [
      {
        text: '系統總表',
        target: '/reports/main-meter',
        submenu: [],
      },
      {
        text: '空間用電查詢',
        target: '/reports/space',
        submenu: [],
      },
      {
        text: '系統用電查詢',
        target: '/reports/meter',
        submenu: [],
      },
      {
        text: '電錶維護查修',
        target: '/reports/maintenance-meter',
        submenu: [],
      },
    ],
  },

  // {
  //   text: '裝置',
  //   target: '',
  //   icon: 'nature',
  //   submenu: [
  //     {
  //       text: '裝置列表',
  //       target: '/admin/device',
  //       submenu: [],
  //     },
  //     {
  //       text: '裝置資訊',
  //       target: '/admin/deviceInfo',
  //       submenu: [],
  //     },
  //   ],
  // },
  // {
  //   text: '標籤',
  //   target: '',
  //   icon: 'label',
  //   submenu: [
  //     {
  //       text: '空間列表',
  //       target: '/admin/space',
  //       submenu: [],
  //     },
  //     {
  //       text: '空間資訊',
  //       target: '/admin/labelInfo',
  //       submenu: [],
  //     },
  //   ],
  // },

  {
    text: '關於系統',
    target: '/page/about',
    icon: 'info',
  },
  {
    text: '登出系統',
    target: '/logout',
    icon: 'exit_to_app',
  },
];
