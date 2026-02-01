import { META, ArgumentMetadata, Type } from "../metadata";
import { get, set, isClass, ExecutionContext } from "../utils";
import { container } from "../container";
import { ForbiddenException } from "../platform-express/http.exception";

export interface CanActivate {
  canActivate(ctx: ExecutionContext): boolean | Promise<boolean>;
}

export type GuardRef = Type<CanActivate> | CanActivate;

export function UseGuards(...guards: GuardRef[]): ClassDecorator & MethodDecorator {
  return (target: any, key?: string | symbol) => {
    const where = key ? target[key] : target;
    const prev: GuardRef[] = get(META.GUARDS, where) ?? [];
    set(META.GUARDS, [...prev, ...guards], where);
  };
}

function getGuards(handler: Function, controller: Function, globalGuards: GuardRef[] = []) {
  const classCuards: CanActivate[] = get(META.GUARDS, controller) ?? [];
  const methodGuards: CanActivate[] = get(META.GUARDS, handler) ?? [];
  return [...globalGuards, ...classCuards, ...methodGuards];
}

export async function runGuards(
  controllerCls: Function,
  handler: Function,
  ctx: ExecutionContext,
  globalGuards: GuardRef[] = [],
): Promise<void> {
  const guards = getGuards(handler, controllerCls, globalGuards);

  for (const g of guards) {
    const inst: CanActivate = isClass(g) ? container.resolve(g as any) : (g as any);

    const can = await inst.canActivate(ctx);

    if (can !== true) {
      throw new ForbiddenException();
    }
  }
}
