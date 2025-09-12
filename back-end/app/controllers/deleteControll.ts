import { Request, Response } from "express";
import deleteRepo from "../repository/deleteRepo";
import { unlink } from "fs/promises";

export default async function deleteControll(req: Request, res: Response) {
    try {
        deleteRepo(req.params.id as string);
        res.status(200).send("OK")
        const path = "./app/qrcode/" + req.params.id + ".png";
        await unlink(path);
    } catch (error) {
        console.log(error);
    }
}