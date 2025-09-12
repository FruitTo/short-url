import { nanoid } from "nanoid";
import createQrCode from "./createQRcode";
import timestamp from "time-stamp";
export default async function shortUrlService(): Promise<{ id: string; shortURL: string, qrCodeUrl:string, date:string }> {
    const id: string = nanoid(10);
    const shortURL = "http://34.134.164.246:3000/" + id;
    const qrCodeUrl = await createQrCode(shortURL, id);
    const date = timestamp();

    return {id, shortURL, qrCodeUrl, date}
}