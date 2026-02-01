import { Injectable } from "../decorators";
import { get } from "../utils";

@Injectable()
export class Reflector {
  getAllAndOverride<T>(metaKey: any, targets: any[]): T | undefined {
    for (const t of targets) {
      const v = get(metaKey, t);
      if (v !== undefined) return v as T;
    }
    return undefined;
  }
}
