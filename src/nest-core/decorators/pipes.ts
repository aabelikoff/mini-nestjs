import { META, ArgumentMetadata, Type } from "../metadata";
import { get, set, isClass } from "../utils";
import { container } from "../container";

export interface PipeTransform<T = any, R = any> {
  transform(value: T, metadata: ArgumentMetadata): R | Promise<R>;
}

export type PipeRef = Type<PipeTransform> | PipeTransform;

export function UsePipes(...pipes: PipeRef[]): ClassDecorator & MethodDecorator {
  return (target: any, key?: string | symbol) => {
    const where = key ? target[key] : target;
    const prev: PipeRef[] = get(META.PIPES, where) ?? [];
    set(META.PIPES, [...prev, ...pipes], where);
  };
}

function getPipes(handler: Function, controller: Function, globalPipes: PipeRef[] = [], meta: ArgumentMetadata) {
  const classPipes: PipeRef[] = get(META.PIPES, controller) ?? [];
  const methodPipes: PipeRef[] = get(META.PIPES, handler) ?? [];
  const paramPipes: PipeRef[] = (meta as any).pipes ?? [];
  return [...globalPipes, ...classPipes, ...methodPipes, ...paramPipes];
}

export async function runPipes(
  controllerCls: Function,
  handler: Function,
  value: any,
  meta: ArgumentMetadata,
  globalPipes: PipeRef[] = []
) {
  const pipes = getPipes(handler, controllerCls, globalPipes, meta);

  let v = value;
  for (const p of pipes) {
    const inst: PipeTransform = isClass(p) ? container.resolve(p as any) : (p as any);
    v = await inst.transform(v, meta);
  }
  return v;
}
