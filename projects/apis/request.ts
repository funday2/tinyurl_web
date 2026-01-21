import axios from "axios";
import {getTsSign} from "./sign";

export const g_signin_href = "/#/signin/"

const g_hver = "falcon-ver"
const g_hdev = "falcon-dev"
const g_htoken = "falcon-token"
const g_hssid = "falcon-ssid"
const g_huid = "falcon-uid"
const g_hts = 'falcon-ts'
const g_hsign = 'falcon-sign'
const g_hlanguage = 'falcon-language'

export const OK_RES  = "0"
export const BAD_REQUEST  = "501"
export const UNAUTHORIZED  = "502"
export const FORBIDDEN  = "503"
export const NO_PERMISSION  = "504"
export const QUOTA_LIMIT_EXHAUSTED  = "505"
export const INTERNAL_SERVER_ERROR  = "506"
export const INVALID_REQUEST_TYPE  = "507"
export const SYSTEM_ERROR  = "508"
export const EXIST_ERROR  = "509"
export const INVALID_PARAMETER  = "510"
export const NOT_FOUND  = "511"
export const ACCESS_TOO_OFTEN  = "512"
export const CLIENT_TIME_INVALID  = "513"
export const INVALID_EMAIL_FORMAT  = "514"
export const INVALID_PHONE_FORMAT  = "515"
export const ACCOUNT_NAME_TOO_LONG  = "516"
export const ACCOUNT_NAME_INVALID_SYMBOL  = "517"
export const ACCOUNT_NOT_FOUND  = "518"
export const ACCOUNT_HAD_DISABLE  = "519"
export const INCORRET_PASSWORD  = "520"
export const INCORRET_ACCOUNT_OR_PASSWORD  = "521"
export const INCORRET_PASSWORD_LAST_COUNT  = "522"
export const AUTH_MAX_LOGIN_RETRY  = "523"
export const AUTH_MAX_LOGIN_RETRY_COUNTDOWN  = "524"
export const NO_EMAIL  = "525"
export const NO_PASSWORD  = "526"
export const NO_EMAIL_OR_PHONE  = "527"
export const ACCOUNT_HAD_EXISTED  = "528"
export const ACCOUNT_EMAIL_EXISTED  = "529"
export const EMAIL_HAD_EXISTED  = "530"
export const EMAIL_ALREADY_BIND  = "531"
export const PHONE_ALREADY_BIND  = "532"
export const PHONE_HAD_EXISTED  = "533"
export const VERIFY_CODE_ERROR  = "534"
export const SMS_VERIFY_CODE_ERROR  = "535"
export const EMAIL_VERIFY_CODE_ERROR  = "536"
export const GAKEY_EXPIRED  = "537"
export const INCORRET_GACODE  = "538"
export const GAKEY_HAD_EXISTED  = "539"
// axios.defaults.baseURL = process.env.NEXT_PUBLIC_API_HOST;
// axios.defaults.headers.common["Authorization"] = AUTH_TOKEN;

axios.defaults.headers["Content-Type"] = "application/json";
axios.defaults.headers[g_hver] = "1.0.0.1";
axios.defaults.headers[g_hdev] = "web";
axios.defaults.headers[g_hlanguage] = "zh-cn"


axios.interceptors.request.use(function (config) {
  const zkToken = localStorage.getItem(g_htoken);
  const zkSsid = localStorage.getItem(g_hssid);
  const zkUid = localStorage.getItem(g_huid);
  if (zkToken) {
    const ts = new Date().getTime().toString()
    config.headers[g_htoken] = zkToken
    config.headers[g_hssid] = zkSsid
    config.headers[g_huid] = zkUid
    config.headers[g_hts] = ts
    config.headers[g_hsign] = getTsSign(zkToken, ts)
  }
  return Promise.resolve(config);
}, function (error) {
  return Promise.reject(error);
});

axios.interceptors.response.use(function (response) {
  const errno = response?.data?.errno
  // console.log("1======api==="+response.config.url+"==="+errno )
  if(errno === OK_RES){
    if (response.config.url && response.config.url.includes("logout")){
      localStorage.removeItem(g_htoken)
      localStorage.removeItem(g_hssid)
      localStorage.removeItem(g_huid)
    }else{
      const token = response.headers[g_htoken];
      if (token) {
        localStorage.setItem(g_htoken,token)
      }
      const ssid = response.headers[g_hssid];
      if (ssid) {
        localStorage.setItem(g_hssid,ssid)
      }
      const uid = response.headers[g_huid];
      if (uid) {
        localStorage.setItem(g_huid,uid)
      }
    }
    if (response.data.data !== null && response.data.data !== undefined){
      // console.log("1======api==="+response.config.url+"==="+response.data.data )
      return Promise.resolve(response.data.data)
    }else{
     // console.log("1======api==="+response.config.url+"==="+response.data )
      return Promise.resolve(response.data)
    }
  } else if (errno === FORBIDDEN) {
    // if (window.location.pathname !== '/signin'){
      window.location.href = g_signin_href
    // }
    return Promise.reject('登录状态已过期，请重新登录。')
  } else {
    return Promise.reject(response?.data?.message);
  }
}, function (error) {
  return Promise.reject(error);
});

/**
 * 封装请求方式
 */
const request =
{
    /**
     * @name: 封装axios get方法
     * @desc: 描述
     * @author: 
     * @email: 
     * @date: 2020-12-21 
     * @param url 请求连接
     * @param params 请求参数
     * @param callback 回调方法
     */
    get(url: string, params: any, callback: any) 
    {
        return new Promise((resolve, reject) => {
            axios
                .get(url, {
                    params: params
                })
                .then(res => {
                    callback ? resolve(callback(res)) : resolve(res);
                })
                .catch(err => {
                    reject(err);
                });
        });
    },
    /**
     * @name: 封装axios post方法
     * @desc: 描述
     * @author: 
     * @email: 
     * @date: 2020-12-21 
     * @param url 请求连接
     * @param params 请求参数
     * @param callback 回调方法
     */
    post(url: string, params: any, callback: any) 
    {
        return new Promise((resolve, reject) => {
            axios
                .post(url, (params))
                .then(res => {
                    callback ? resolve(callback(res)) : resolve(res);
                })
                .catch(err => {
                    reject(err);
                });
        });
    },
 
    /**
     * @name: put请求封装
     * @author: 
     * @email: 
     * @date: 2021-03-01 
     * @param url 请求连接
     * @param params 请求参数
     * @param callback 回调方法
     */
    put(url: string, params: any, callback: any) 
    {
        return new Promise((resolve, reject) => {
            axios
                .put(url, params)
                .then(res => {
                    callback ? resolve(callback(res)) : resolve(res);
                }, err => {
                    reject(err)
                })
        })
    },
    /**
     * @name: delete请求封装
     * @author: 
     * @email: 
     * @date: 2021-03-01 
     * @param url 请求连接
     * @param params 请求参数
     * @param callback 回调方法
     */
    delete(url: string, params: any, callback: any) 
    {
        return new Promise((resolve, reject) => {
            axios
                .delete(url, params)
                .then(res => {
                    callback ? resolve(callback(res)) : resolve(res);
                }, err => {
                    reject(err)
                })
        })
    },
    /**
     * @name: 请求失败后的错误统一处理
     * @author: 
     * @email: 
     * @date: 2021-03-08 
     * @param {Number} status 请求失败的状态码
     */
    errorHandle(status:any, other:any)
    {
        // 状态码判断
        switch (status) {
            // 401: 未登录状态，跳转登录页
            case 401:
                // toLogin();
                break;
            // 403 token过期
            // 清除token并跳转登录页
            case 403:
                // tip('登录过期，请重新登录');
                // localStorage.removeItem('token');
                // store.commit('loginSuccess', null);
                setTimeout(() => {
                    // toLogin();
                }, 1000);
                break;
            // 404请求不存在
            case 404:
                // tip('请求的资源不存在');
                break;
            default:
                console.log(other);
        }
    }
    
}
export default request;