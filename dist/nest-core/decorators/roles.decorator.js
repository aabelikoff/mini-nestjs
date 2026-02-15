import { META } from "../metadata";
import { set } from "../utils";
export function Roles(...roles) {
    return (target, key) => {
        const where = key ? target[key] : target;
        set(META.ROLES, roles, where);
    };
}
