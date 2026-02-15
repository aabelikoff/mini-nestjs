import express from "express";
import { META, ControllerMetadata, ModuleMetadata, RouteDef } from "../metadata";
import { get } from "../utils";
import { container } from "../container";
import { asyncHandler } from "./async.handler";
import { HandlerMiddleware } from "./handler.middleware";
import { errorMiddleware } from "./error.middleware";

export function Factory(rootModule: any) {
  const app = express();
  app.use(express.json());

  const router = express.Router();

  const globalPipes: any[] = [];
  const globalGuards: any[] = [];
  const globalInterceptors: any[] = [];
  const globalFilters: any[] = [];
  const visitedModules = new Set<any>();
  const registeredControllers = new Set<any>();

  function registerModule(mod: any) {
    if (visitedModules.has(mod)) return;
    visitedModules.add(mod);

    const meta: ModuleMetadata | undefined = get(META.MODULE, mod);
    if (!meta) return;

    const ownProviderTokens = new Set<any>(
      (meta.providers ?? [])
        .map((p: any) => (typeof p === "function" ? p : p?.provide))
        .filter((t: any) => t != null),
    );

    for (const ImportedModule of meta.imports ?? []) {
      registerModule(ImportedModule);
    }

    // for (const Prov of meta.providers ?? []) {
    //   container.register(Prov);
    // }
    for (const p of meta.providers ?? []) {
      // class provider
      if (typeof p === "function") {
        container.register(p);
        continue;
      }

      // value provider
      if (p && "provide" in p && "useValue" in p) {
        container.registerValue(p.provide, p.useValue);
        continue;
      }

      // useClass provider (alias)
      if (p && "provide" in p && "useClass" in p) {
        container.register(p.useClass);
        container.registerValue(p.provide, p.useClass);
        continue;
      }

      throw new Error(`Unknown provider format in module ${mod.name}`);
    }

    for (const Ctl of meta.controllers ?? []) {
      container.register(Ctl);
    }

    const importedExports = new Set<any>();
    const visitedExports = new Set<any>();

    for (const ImportedModule of meta.imports ?? []) {
      const tokens = collectExportedTokens(ImportedModule, visitedExports);
      for (const t of tokens) importedExports.add(t);
    }

    for (const exportedItem of meta.exports ?? []) {
      // if (get(META.MODULE, exportedItem)) {
      //   continue;
      // }
      if (get(META.MODULE, exportedItem)) {
        const isImported = (meta.imports ?? []).includes(exportedItem);
        if (!isImported) {
          throw new Error(
            `Module ${mod.name} exports module ${exportedItem.name} but does not import it`,
          );
        }
        continue;
      }

      // const inOwnProviders = (meta.providers ?? []).includes(exportedItem);
      const inOwnProviders = ownProviderTokens.has(exportedItem);

      const fromImported = importedExports.has(exportedItem);

      if (!inOwnProviders && !fromImported) {
        throw new Error(
          `Module ${mod.name} exports unknown provider ${exportedItem?.name ?? String(exportedItem)}`,
        );
      }
    }

    for (const Ctl of meta.controllers ?? []) {
      if (registeredControllers.has(Ctl)) continue;
      registeredControllers.add(Ctl);

      const ctrlMeta = (get(META.CONTROLLER, Ctl) as ControllerMetadata) ?? { prefix: "" };
      const prefix = ctrlMeta.prefix ?? "";

      const routes: RouteDef[] = get(META.ROUTES, Ctl) ?? [];

      const instance = container.resolve(Ctl);

      for (const r of routes) {
        const handlerName = r.handlerName;
        const handlerFn = (instance as any)[handlerName];
        if (typeof handlerFn !== "function") {
          throw new Error(`Controller ${Ctl.name} has no method "${handlerName}"`);
        }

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
              globalFilters,
            ),
          ),
        );
      }
    }
  }
    
    const listen = (port: number) =>
    new Promise<void>((resolve, reject) => {
      try {
        registerModule(rootModule);
        app.use(router);
        app.use(errorMiddleware);
        app.listen(port, () => resolve());
      } catch (e) {
        reject(e);
      }
    });

  return {
    listen,
    useGlobalFilters: (...filters: any[]) => globalFilters.push(...filters),
    useGlobalPipes: (...pipes: any[]) => globalPipes.push(...pipes),
    useGlobalGuards: (...guards: any[]) => globalGuards.push(...guards),
    useGlobalInterceptors: (...ints: any[]) => globalInterceptors.push(...ints),
    get: container.resolve.bind(container),
  };

}

function collectExportedTokens(mod: any, visited = new Set<any>()): Set<any> {
  const out = new Set<any>();

  if (!mod || visited.has(mod)) return out;
  visited.add(mod);

  const meta: ModuleMetadata | undefined = get(META.MODULE, mod);
  if (!meta) return out;

  for (const exportedItem of meta.exports ?? []) {
    if (get(META.MODULE, exportedItem)) {
      const nested = collectExportedTokens(exportedItem, visited);
      for (const t of nested) out.add(t);
      continue;
    }

    out.add(exportedItem);
  }

  return out;
}
