import path from "path";
var QRCode = require('qrcode')

export default async function createQrCode(shortURL: string, id: string):Promise<{filePath:string , qrCodeUrl:string}> {
    const filePath = path.join(__dirname, "..", "qrcode", `${id}.png`);
    await QRCode.toFile(filePath, shortURL, { width:300 })
    const qrCodeUrl = "http://localhost:3000/qrcode/" + id + ".png" 

    return {filePath, qrCodeUrl};
}
