import { META } from "../metadata";
import { get, set, isClass } from "../utils";
import { container } from "../container";
import { ForbiddenException } from "../platform-express/http.exception";
export function UseGuards(...guards) {
    return (target, key) => {
        const where = key ? target[key] : target;
        const prev = get(META.GUARDS, where) ?? [];
        set(META.GUARDS, [...prev, ...guards], where);
    };
}
function getGuards(handler, controller, globalGuards = []) {
    const classCuards = get(META.GUARDS, controller) ?? [];
    const methodGuards = get(META.GUARDS, handler) ?? [];
    return [...globalGuards, ...classCuards, ...methodGuards];
}
export async function runGuards(controllerCls, handler, ctx, globalGuards = []) {
    const guards = getGuards(handler, controllerCls, globalGuards);
    for (const g of guards) {
        const inst = isClass(g) ? container.resolve(g) : g;
        const can = await inst.canActivate(ctx);
        if (can !== true) {
            throw new ForbiddenException();
        }
    }
}
