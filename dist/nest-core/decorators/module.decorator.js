import { set } from "../utils";
import { META } from "../metadata";
export function Module(metadata) {
    return function (target) {
        set(META.MODULE, metadata, target);
    };
}
