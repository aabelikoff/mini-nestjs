import { set, has } from "../utils";
import { META } from "../metadata";
export function Controller(prefix = "") {
    return function (target) {
        set(META.CONTROLLER, { prefix }, target);
    };
}
export const isController = (target) => {
    return has(META.CONTROLLER, target);
};
