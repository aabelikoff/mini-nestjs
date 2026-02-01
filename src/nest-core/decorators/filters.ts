import { META, ArgumentMetadata, Type } from "../metadata";
import { get, set, isClass, ExecutionContext } from "../utils";
import { container } from "../container";
import { ForbiddenException } from "../platform-express/http.exception";

export interface ExceptionFilter {
  catch(exception: any, ctx: ExecutionContext): boolean | Promise<boolean>;
}

export type FiltersRef = Type<ExceptionFilter> | ExceptionFilter;

export function UseFilters(...filters: FiltersRef[]): ClassDecorator & MethodDecorator {
  return (target: any, propertyKey?: string | symbol) => {
    const where = propertyKey ? target[propertyKey] : target;
    const prev: FiltersRef[] = get(META.FILTERS, where) ?? [];
    set(META.FILTERS, [...prev, ...filters], where);
  };
}

export function getFilters(
  handler: Function,
  controller: Function,
  globalFiters: FiltersRef[],
): FiltersRef[] {
  const methodFilters: FiltersRef[] = get(META.FILTERS, handler) ?? [];
  const classFilters: FiltersRef[] = get(META.FILTERS, controller) ?? [];
  return [...methodFilters, ...classFilters, ...globalFiters];
}

export async function RunFilters(
  controllerCls: Function,
  handler: Function,
  ctx: ExecutionContext,
  exception: any,
  globalFilters: FiltersRef[],
) {
  const filters = getFilters(handler, controllerCls, globalFilters);

  for (const f of filters) {
    const inst: ExceptionFilter = isClass(f) ? container.resolve(f as any) : (f as any);
    await inst.catch(exception, ctx);
    const res = ctx.switchToHttp().getResponse();
    if (res.headersSent) return true;
  }
  return false;
}
