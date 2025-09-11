import { Request, Response } from "express";
import redirectRepo from "../repository/redirectRepo";
import updateClieckedRepo from "../repository/updateClickedRepo"

export default async function redirectControll(req: Request, res: Response) {
    try {
        const fullURL = await redirectRepo(req.params.id as string);
        await updateClieckedRepo(req.params.id as string);

        if (!fullURL) {
            res.status(404).send("URL not found");
        } else {
            res.redirect(fullURL);
        }
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal Server Error");
    }
}
