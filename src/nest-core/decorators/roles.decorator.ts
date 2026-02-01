import { META } from "../metadata";
import { get, set } from "../utils";

export function Roles(...roles: string[]): ClassDecorator & MethodDecorator {
  return (target: any, key?: string | symbol) => {
    const where = key ? target[key] : target;
    set(META.ROLES, roles, where);
  };
}
