import { Express } from "express";
import historyControll from "../controllers/historyControll";
export default function historyRoute(app:Express){
    app.get("/history",historyControll)
}