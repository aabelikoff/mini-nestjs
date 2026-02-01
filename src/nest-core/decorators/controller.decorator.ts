import { set, has } from "../utils";
import { META, ControllerMetadata } from "../metadata";

export function Controller(prefix = "") {
  return function (target: any) {
    set(META.CONTROLLER, { prefix }, target);
  };
}

export const isController = (target: any) => {
  return has(META.CONTROLLER, target);
};
