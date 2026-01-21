// import CryptoJS from 'crypto-js';
const CryptoJS = require('crypto-js')

export function getTsSign(zkToken:string, ts: string){

  const key = '947B0C6BF19A9455'
  const iv = ts

  const ciphertext = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(zkToken), CryptoJS.enc.Utf8.parse(key), {
    iv: CryptoJS.enc.Utf8.parse(iv),
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7
  })
  return ciphertext.ciphertext.toString()
}
