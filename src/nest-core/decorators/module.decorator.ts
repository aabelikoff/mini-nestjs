import { set } from "../utils";
import { META, ModuleMetadata } from "../metadata";



export function Module(metadata: ModuleMetadata): ClassDecorator {
  return function (target: any) {
    set(META.MODULE, metadata, target);
  };
}
