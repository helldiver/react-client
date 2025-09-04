import axios from 'axios';
import clientConfig from '../config';

export function cmsApi() {
  return axios.create({
    baseURL: `${clientConfig.host}/api/`,
    timeout: 30000,
    withCredentials: true,
  });
}

export function nodeRedApi() {
  return axios.create({
    baseURL: `${clientConfig.nodeRedHost}/api/`,
    timeout: 30000,
  });
}

export function trimStr(s: string = '', defaultStr: string = '') {
  if (!s) {
    return defaultStr;
  }
  return s.trim();
}
