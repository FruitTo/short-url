import { Express, Request, Response } from "express";
export default function root(app:Express): void{
    app.get("/", (req: Request, res: Response) => {res.status(200).send("OK")})
}