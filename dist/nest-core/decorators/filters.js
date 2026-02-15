import { META } from "../metadata";
import { get, set, isClass } from "../utils";
import { container } from "../container";
export function UseFilters(...filters) {
    return (target, propertyKey) => {
        const where = propertyKey ? target[propertyKey] : target;
        const prev = get(META.FILTERS, where) ?? [];
        set(META.FILTERS, [...prev, ...filters], where);
    };
}
export function getFilters(handler, controller, globalFiters) {
    const methodFilters = get(META.FILTERS, handler) ?? [];
    const classFilters = get(META.FILTERS, controller) ?? [];
    return [...methodFilters, ...classFilters, ...globalFiters];
}
export async function RunFilters(controllerCls, handler, ctx, exception, globalFilters) {
    const filters = getFilters(handler, controllerCls, globalFilters);
    for (const f of filters) {
        const inst = isClass(f) ? container.resolve(f) : f;
        await inst.catch(exception, ctx);
        const res = ctx.switchToHttp().getResponse();
        if (res.headersSent)
            return true;
    }
    return false;
}
