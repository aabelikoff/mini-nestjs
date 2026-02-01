import { META, Type } from "../metadata";
import { get, set, isClass, ExecutionContext } from "../utils";
import { container } from "../container";

export interface Interceptor {
  intercept(ctx: ExecutionContext, next: () => Promise<any>): any | Promise<any>;
}

export type InterceptorRef = Type<Interceptor> | Interceptor;

export function UseInterceptors(...interceptors: InterceptorRef[]): ClassDecorator & MethodDecorator {
  return (target: any, key?: string | symbol) => {
    const where = key ? target[key] : target;
    const prev: InterceptorRef[] = get(META.INTERCEPTORS, where) ?? [];
    set(META.INTERCEPTORS, [...prev, ...interceptors], where);
  };
}

function getInterceptors(
  handler: Function,
  controller: Function,
  globalInterceptors: InterceptorRef[] = [],
) {
  const classInts: InterceptorRef[] = get(META.INTERCEPTORS, controller) ?? [];
  const methodInts: InterceptorRef[] = get(META.INTERCEPTORS, handler) ?? [];
  return [...globalInterceptors, ...classInts, ...methodInts];
}

export async function runInterceptors(
  controllerCls: Function,
  handler: Function,
  ctx: ExecutionContext,
  next: () => Promise<any>,
  globalInterceptors: InterceptorRef[] = [],
): Promise<any> {
  const ints = getInterceptors(handler, controllerCls, globalInterceptors);

  const instances: Interceptor[] = ints.map((i) =>
    isClass(i) ? (container.resolve(i as any) as any) : (i as any),
  );

  const dispatch = async (idx: number): Promise<any> => {
    if (idx >= instances.length) return next();
    const current = instances[idx];
    return Promise.resolve(current.intercept(ctx, () => dispatch(idx + 1)));
  };

  return dispatch(0);
}
