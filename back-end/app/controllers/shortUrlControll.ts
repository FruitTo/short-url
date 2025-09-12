import { Request, Response } from "express";

import shortUrlService from "../services/shortUrlService";
import insertHistoryRepo from "../repository/insertHistoryRepo";
export default async function shortUrlControll(req:Request, res:Response): Promise<void>{
    try{
        const {fullURL} = req.body;
        const {id, shortURL, qrCodeUrl,  date} = await shortUrlService();
        insertHistoryRepo(id, fullURL, shortURL, qrCodeUrl, date);
        res.status(201).json({ shortURL, qrCodeUrl });
    }catch (error){
        console.log(error)
    }
}