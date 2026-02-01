import type { Request, Response } from "express";
import { META, ArgumentMetadata, ParamType, Type } from "../metadata";
import { get } from "../utils";
import { runInterceptors, runPipes } from "../decorators";
import { runGuards } from "../decorators";
import { extractParams } from "../utils";
import { ExpressExecutionContext } from "./execution-context";
import { RunFilters } from "../decorators/filters";
import { HttpException } from "./http.exception";

class PipeError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PipeError";
  }
}

export const HandlerMiddleware =
  (
    instance: any,
    handlerName: string,
    handlerFn: Function,
    globalPipes: any[] = [],
    globalGuards: any[],
    globalInterceptors: any[],
    globalFilters: any[],
  ) =>
  async (req: Request, res: Response) => {
    const Ctl = instance.constructor as Type;

    const ctx = new ExpressExecutionContext(Ctl, handlerFn, req, res);
    try {
      await runGuards(Ctl, handlerFn, ctx, globalGuards);

      const result = await runInterceptors(
        Ctl,
        handlerFn,
        ctx,
        async () => {
          const allParams: ArgumentMetadata[] = get(META.PARAMS, Ctl) ?? [];
          const methodParams = allParams
            .filter((m) => m.name === handlerName)
            .sort((a, b) => a.index - b.index);

          const args: any[] = [];

          for (const meta of methodParams) {
            const source = extractParams(req, res, meta.type);
            const raw = meta.data ? source?.[meta.data] : source;

            try {
              const transformed = await runPipes(Ctl, handlerFn, raw, meta, globalPipes);
              args[meta.index] = transformed;
            } catch (err: any) {
              const originalMessage = err instanceof Error ? err.message : String(err);

              throw new HttpException(400, {
                message: `Pipe error for "${handlerName}" param#${meta.index}: ${originalMessage}`,
                handlerName,
                paramIndex: meta.index,
                argType: meta.type,
                cause: err instanceof Error ? { name: err.name, message: err.message } : err,
              });
            }
          }

          return handlerFn.apply(instance, args);
        },
        globalInterceptors,
      );

      if (!res.headersSent) {
        res.json(result);
      }
    } catch (err) {
      console.log("CATCH IN HANDLER", err);
      const handled = await RunFilters(Ctl, handlerFn, ctx, err, globalFilters);
      console.log(`Handeled: ${handled}`);
      if (handled) return;
      throw err;
    }
  };
