import { Request, Response } from "express";
import historyRepo from "../repository/historyRepo";


export default async function historyControll(req: Request, res: Response) {
    try {
        const rows = await historyRepo();
        res.status(200).json(rows);
    } catch (error) {
        console.log(error);
    }
}