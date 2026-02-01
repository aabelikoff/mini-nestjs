import express from "express";
import { META, ControllerMetadata, ModuleMetadata, RouteDef, Type } from "../metadata";
import { get } from "../utils";
import { container } from "../container";
import { asyncHandler } from "./async.handler";
import { HandlerMiddleware } from "./handler.middleware";
import { errorMiddleware } from "./error.middleware";

export function Factory(modules: any[]) {
  const app = express();
  app.use(express.json());

  const router = express.Router();

  const globalPipes: any[] = [];
  const globalGuards: any[] = [];
  const globalInterceptors: any[] = [];
  const globalFilters: any[] = [];

  function registerModule(mod: any) {
    const meta: ModuleMetadata | undefined = get(META.MODULE, mod);
    if (!meta) return;

    for (const Prov of meta.providers ?? []) {
      container.register(Prov);
    }

    for (const Ctl of meta.controllers ?? []) {
      container.register(Ctl);
    }

    for (const Ctl of meta.controllers ?? []) {
      const ctrlMeta = (get(META.CONTROLLER, Ctl) as ControllerMetadata) ?? { prefix: "" };
      const prefix = ctrlMeta.prefix ?? "";

      const routes: RouteDef[] = get(META.ROUTES, Ctl) ?? [];

      for (const P of meta.providers ?? []) {
        console.log("Provider injectable?", P.name, get(META.INJECTABLE, P));
      }

      const instance = container.resolve(Ctl);

      for (const r of routes) {
        const handlerName = r.handlerName;
        const handlerFn = (instance as any)[handlerName] as Function;

        const fullPath = (prefix + r.path).replace(/\/+/g, "/");

        (router as any)[r.method](
          fullPath,
          asyncHandler(
            HandlerMiddleware(
              instance,
              handlerName,
              handlerFn,
              globalPipes,
              globalGuards,
              globalInterceptors,
              globalFilters
            ),
          ),
        );
      }
    }
  }

  const listen = (port: number, cb?: () => void) => {
    for (const m of modules) registerModule(m);

    app.use(router);

    app.use(errorMiddleware);

    app.listen(port, cb);
  };

  return {
    listen,
    useGlobalFilters: (...filters: any[]) => globalFilters.push(...filters),
    useGlobalPipes: (...pipes: any[]) => globalPipes.push(...pipes),
    useGlobalGuards: (...guards: any[]) => globalGuards.push(...guards),
    useGlobalInterceptors: (...inteceptors: any[]) => globalInterceptors.push(...inteceptors),
    get: container.resolve.bind(container),
  };
}
