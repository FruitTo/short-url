import { Request, Response } from "express";
export default function urlControll(req:Request, res:Response): void{
    try{
        res.status(200).send("OK");
    }catch (error){
        console.log(error)
    }

}