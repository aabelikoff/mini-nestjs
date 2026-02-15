import express from "express";
import { META } from "../metadata";
import { get } from "../utils";
import { container } from "../container";
import { asyncHandler } from "./async.handler";
import { HandlerMiddleware } from "./handler.middleware";
import { errorMiddleware } from "./error.middleware";
export function Factory(modules) {
    const app = express();
    app.use(express.json());
    const router = express.Router();
    const globalPipes = [];
    const globalGuards = [];
    const globalInterceptors = [];
    const globalFilters = [];
    const visitedModules = new Set();
    const registeredControllers = new Set();
    function registerModule(mod) {
        if (visitedModules.has(mod))
            return;
        visitedModules.add(mod);
        const meta = get(META.MODULE, mod);
        if (!meta)
            return;
        for (const ImportedModule of meta.imports ?? []) {
            registerModule(ImportedModule);
        }
        for (const Prov of meta.providers ?? []) {
            container.register(Prov);
        }
        for (const Ctl of meta.controllers ?? []) {
            container.register(Ctl);
        }
        const importedExports = new Set();
        for (const ImportedModule of meta.imports ?? []) {
            const importedMeta = get(META.MODULE, ImportedModule);
            if (!importedMeta)
                continue;
            for (const exportedItem of importedMeta.exports ?? []) {
                if (get(META.MODULE, exportedItem)) {
                    const nestedMeta = get(META.MODULE, exportedItem);
                    for (const reExported of nestedMeta?.exports ?? []) {
                        importedExports.add(reExported);
                    }
                    continue;
                }
                importedExports.add(exportedItem);
            }
        }
        for (const exportedItem of meta.exports ?? []) {
            if (get(META.MODULE, exportedItem)) {
                continue;
            }
            const inOwnProviders = (meta.providers ?? []).includes(exportedItem);
            const fromImported = importedExports.has(exportedItem);
            if (!inOwnProviders && !fromImported) {
                throw new Error(`Module ${mod.name} exports unknown provider ${exportedItem?.name ?? String(exportedItem)}`);
            }
        }
        for (const Ctl of meta.controllers ?? []) {
            if (registeredControllers.has(Ctl))
                continue;
            registeredControllers.add(Ctl);
            const ctrlMeta = get(META.CONTROLLER, Ctl) ?? { prefix: "" };
            const prefix = ctrlMeta.prefix ?? "";
            const routes = get(META.ROUTES, Ctl) ?? [];
            const instance = container.resolve(Ctl);
            for (const r of routes) {
                const handlerName = r.handlerName;
                const handlerFn = instance[handlerName];
                const fullPath = (prefix + r.path).replace(/\/+/g, "/");
                router[r.method](fullPath, asyncHandler(HandlerMiddleware(instance, handlerName, handlerFn, globalPipes, globalGuards, globalInterceptors, globalFilters)));
            }
        }
    }
    const listen = (port, cb) => {
        for (const m of modules)
            registerModule(m);
        app.use(router);
        app.use(errorMiddleware);
        app.listen(port, cb);
    };
    return {
        listen,
        useGlobalFilters: (...filters) => globalFilters.push(...filters),
        useGlobalPipes: (...pipes) => globalPipes.push(...pipes),
        useGlobalGuards: (...guards) => globalGuards.push(...guards),
        useGlobalInterceptors: (...inteceptors) => globalInterceptors.push(...inteceptors),
        get: container.resolve.bind(container),
    };
}
