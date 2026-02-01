import { HttpMethod, RouteDef, META } from "../metadata";
import { set, get } from "../utils";

function addRoute(target: any, route: RouteDef) {
  const routes: RouteDef[] = get(META.ROUTES, target.constructor) ?? [];
  routes.push(route);
  set(META.ROUTES, routes, target.constructor);
}

export function createMethodDecorator(method: HttpMethod) {
  return (path = ""): MethodDecorator => {
    return (target: any, propertyKey: string | symbol) => {
      addRoute(target, {
        method,
        path,
        handlerName: propertyKey as string,
      });
    };
  };
}

export const Get = createMethodDecorator("get");
export const Post = createMethodDecorator("post");
export const Put = createMethodDecorator("put");
export const Patch = createMethodDecorator("patch");
export const Delete = createMethodDecorator("delete");
