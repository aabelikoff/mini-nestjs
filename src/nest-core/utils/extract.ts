import { Request, Response } from "express";
import { ParamType } from "../metadata";

export const extractParams = (Req: Request, Res: Response, type: ParamType) => {
  switch (type) {
    case "body":
      return Req.body;
    case "query":
      return Req.query;
    case "param":
      return Req.params;
    case "header":
      return Req.headers;
    case "cookie":
      return Req.cookies;
    case "file":
      return (Req as any).file;
    case "files":
      return (Req as any).files;
    case "request":
      return Req as any;
    case "response":
      return Res as any;
    default:
      throw new Error(`Unknown param type: ${type}`);
  }
};
