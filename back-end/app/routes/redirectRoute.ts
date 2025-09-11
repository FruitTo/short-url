import { Express } from "express";
import redirectControll from "../controllers/redirectControll";
export function redirectRoute(app:Express){
    app.get("/:id",redirectControll);
}