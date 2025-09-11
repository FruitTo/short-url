import { Request, Response } from "express";

import shortUrlService from "../services/shortUrlService";
import insertHistoryRepo from "../repository/insertHistory";
export default async function shortUrlControll(req:Request, res:Response): Promise<void>{
    try{
        const {fullURL} = req.body;
        const {id, shortURL, filePath, qrCodeUrl,  date} = await shortUrlService(fullURL);
        insertHistoryRepo(id, fullURL, shortURL, filePath, qrCodeUrl, date);
        res.status(201).json({ shortURL, qrCodeUrl });
    }catch (error){
        console.log(error)
    }
}