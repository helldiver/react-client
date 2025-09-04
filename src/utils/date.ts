import { IReportQuery } from '../interface/Report';

export function fmtDate(template: string, date: Date) {
  var specs = 'YYYY:MM:DD:HH:mm:ss'.split(':');

  date = new Date(date || Date.now() - new Date().getTimezoneOffset() * 6e4);

  return date
    .toISOString()
    .split(/[-:.TZ]/)
    .reduce((template, item, i) => template.split(specs[i]).join(item), template);
}

export function fmtLocalDate(template: string, rawDate: Date | number | string) {
  var specs = 'YYYY:MM:DD:HH:mm:ss'.split(':');
  const convertedDate = rawDate instanceof Date ? rawDate : new Date(rawDate);
  const date = new Date(
    convertedDate.getTime() - new Date().getTimezoneOffset() * 6e4 || Date.now() - new Date().getTimezoneOffset() * 6e4,
  );
  return date
    .toISOString()
    .split(/[-:.TZ]/)
    .reduce((template, item, i) => template.split(specs[i]).join(item), template);
}

export function getIntervalByDay(from: string | Date, to: string | Date) {
  const beginTime = new Date(from);
  const endTime = new Date(to);
  const miliSecADay = 24 * 60 * 60 * 1000;
  return Math.ceil((endTime.getTime() - beginTime.getTime()) / miliSecADay);
}

export function isToday(timeStr: string | Date) {
  const time = new Date(timeStr);
  const today = new Date();
  return time.getDate() == today.getDate() && time.getMonth() == today.getMonth() && time.getFullYear() == today.getFullYear();
}

export function fmtToStartAndEndDay(q: IReportQuery): IReportQuery {
  const query: IReportQuery = {
    from: new Date(q.from.setHours(0, 0, 0, 0)),
    to: new Date(q.to.setHours(23, 59, 59, 59)),
  };
  return query;
}
