import path from "path";
import * as fs from "fs";
var QRCode = require('qrcode')

export default async function createQrCode(shortURL: string, id: string):Promise<{filePath:string , qrCodeUrl:string}> {
    const dirPath = path.join(__dirname, "..", "qrcode");
    fs.mkdirSync(dirPath, { recursive: true });
    const filePath = path.join(__dirname, "..", "qrcode", `${id}.png`);
    await QRCode.toFile(filePath, shortURL, { width:300 })
    const qrCodeUrl = "http://34.134.164.246:3000/qrcode/" + id + ".png" 

    return {filePath, qrCodeUrl};
}
