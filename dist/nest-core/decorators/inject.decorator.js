import { META } from "../metadata";
import { get, set } from "../utils";
export function Inject(token) {
    return (target, _propertyKey, parameterIndex) => {
        const existing = get(META.INJECT_TOKENS, target) ?? {};
        const nextToken = token ?? get(META.DESIGN_PARAMTYPES, target)?.[parameterIndex];
        existing[parameterIndex] = nextToken;
        set(META.INJECT_TOKENS, existing, target);
    };
}
