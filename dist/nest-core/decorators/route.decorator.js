import { META } from "../metadata";
import { set, get } from "../utils";
function addRoute(target, route) {
    const routes = get(META.ROUTES, target.constructor) ?? [];
    routes.push(route);
    set(META.ROUTES, routes, target.constructor);
}
export function createMethodDecorator(method) {
    return (path = "") => {
        return (target, propertyKey) => {
            addRoute(target, {
                method,
                path,
                handlerName: propertyKey,
            });
        };
    };
}
export const Get = createMethodDecorator("get");
export const Post = createMethodDecorator("post");
export const Put = createMethodDecorator("put");
export const Patch = createMethodDecorator("patch");
export const Delete = createMethodDecorator("delete");
