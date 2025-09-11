import { Request, Response } from "express";
import historyRepo from "../repository/historyRepo";

import shortUrlService from "../services/shortUrlService";
export default async function shortUrlControll(req:Request, res:Response): Promise<void>{
    try{
        const {fullURL} = req.body;
        const {id, shortURL, filePath, qrCodeUrl,  date} = await shortUrlService(fullURL);
        historyRepo(id, fullURL, shortURL, filePath, qrCodeUrl, date);
        res.status(201).json({ shortURL, qrCodeUrl });
    }catch (error){
        console.log(error)
    }
}