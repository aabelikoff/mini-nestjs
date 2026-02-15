import { META } from "../metadata";
import { get, set, isClass } from "../utils";
import { container } from "../container";
export function UsePipes(...pipes) {
    return (target, key) => {
        const where = key ? target[key] : target;
        const prev = get(META.PIPES, where) ?? [];
        set(META.PIPES, [...prev, ...pipes], where);
    };
}
function getPipes(handler, controller, globalPipes = [], meta) {
    const classPipes = get(META.PIPES, controller) ?? [];
    const methodPipes = get(META.PIPES, handler) ?? [];
    const paramPipes = meta.pipes ?? [];
    return [...globalPipes, ...classPipes, ...methodPipes, ...paramPipes];
}
export async function runPipes(controllerCls, handler, value, meta, globalPipes = []) {
    const pipes = getPipes(handler, controllerCls, globalPipes, meta);
    let v = value;
    for (const p of pipes) {
        const inst = isClass(p) ? container.resolve(p) : p;
        v = await inst.transform(v, meta);
    }
    return v;
}
