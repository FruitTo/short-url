import shortUrlControll from "../controllers/shortUrlControll"
import { Express } from "express";
export default function shortUrlRoute(app:Express): void{
    app.post("/short-url",shortUrlControll);
}