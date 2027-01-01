import type { NextFunction, Request, RequestHandler, Response } from "express";


export default function asynchandler(fn: RequestHandler){
    return(req: Request, res:Response, next: NextFunction) => Promise.resolve(fn(req, res, next)).catch(next)
}