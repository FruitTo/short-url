import { Request, Response } from "express";
import deleteRepo from "../repository/delete";
export default function deleteControll(req: Request, res: Response) {
    try {
        deleteRepo(req.params.id as string);
        res.status(200).send("OK")
    } catch (error) {
        console.log(error);
    }
}