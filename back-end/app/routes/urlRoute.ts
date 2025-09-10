import urlControll from "../controllers/urlControll"
import { Express } from "express";
export default function urlRoute(app:Express): void{
    app.get("/short-url",urlControll);
}