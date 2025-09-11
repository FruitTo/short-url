import { Express } from "express";
import redirectControll from "../controllers/redirectControll";
export default function redirectRoute(app:Express){
    app.get("/:id",redirectControll);
}