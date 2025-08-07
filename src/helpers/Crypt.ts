import CryptoJS from 'crypto-js'

const secretKey = 'Anidra'

export function encrypt(text: string) {
  const encrypted = CryptoJS.AES.encrypt(text, secretKey).toString()
  return encrypted
}

export function decrypt(encryptedText: string) {
  const decrypted = CryptoJS.AES.decrypt(encryptedText, secretKey).toString(
    CryptoJS.enc.Utf8
  )
  return decrypted
}
