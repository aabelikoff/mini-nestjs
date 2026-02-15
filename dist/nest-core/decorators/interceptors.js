import { META } from "../metadata";
import { get, set, isClass } from "../utils";
import { container } from "../container";
export function UseInterceptors(...interceptors) {
    return (target, key) => {
        const where = key ? target[key] : target;
        const prev = get(META.INTERCEPTORS, where) ?? [];
        set(META.INTERCEPTORS, [...prev, ...interceptors], where);
    };
}
function getInterceptors(handler, controller, globalInterceptors = []) {
    const classInts = get(META.INTERCEPTORS, controller) ?? [];
    const methodInts = get(META.INTERCEPTORS, handler) ?? [];
    return [...globalInterceptors, ...classInts, ...methodInts];
}
export async function runInterceptors(controllerCls, handler, ctx, next, globalInterceptors = []) {
    const ints = getInterceptors(handler, controllerCls, globalInterceptors);
    const instances = ints.map((i) => isClass(i) ? container.resolve(i) : i);
    const dispatch = async (idx) => {
        if (idx >= instances.length)
            return next();
        const current = instances[idx];
        return Promise.resolve(current.intercept(ctx, () => dispatch(idx + 1)));
    };
    return dispatch(0);
}
