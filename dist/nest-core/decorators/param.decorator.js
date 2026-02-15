import { META } from "../metadata";
import { get, set } from "../utils";
export function isPipe(x) {
    return typeof x === 'function' || (typeof x === 'object' && typeof x.transform === 'function');
}
function createParamDecorator(type) {
    return (...args) => {
        return (target, propertyKey, paramIndex) => {
            const existingParams = get(META.PARAMS, target.constructor) ?? [];
            const ps = get(META.DESIGN_PARAMTYPES, target, propertyKey) ?? [];
            const metatype = ps[paramIndex];
            let data;
            let pipes = [];
            if (args.length > 0) {
                if (typeof args[0] === "string") {
                    data = args[0];
                    const rest = args.slice(1);
                    const invalid = rest.filter((x) => !isPipe(x));
                    if (invalid.length) {
                        throw new Error(`@${type}(): invalid pipe(s): ${invalid
                            .map((v) => String(v))
                            .join(", ")}`);
                    }
                    pipes = rest;
                }
                else {
                    const invalid = args.filter((x) => !isPipe(x));
                    if (invalid.length) {
                        throw new Error(`@${type}(): invalid pipe(s): ${invalid
                            .map((v) => String(v))
                            .join(", ")}`);
                    }
                    pipes = args;
                }
            }
            existingParams.push({
                index: paramIndex,
                metatype,
                type,
                data,
                name: propertyKey,
                pipes
            });
            set(META.PARAMS, existingParams, target.constructor);
        };
    };
}
export const Body = createParamDecorator("body");
export const Query = createParamDecorator("query");
export const Param = createParamDecorator("param");
export const Header = createParamDecorator("header");
export const Req = () => createParamDecorator("request")();
export const Res = () => createParamDecorator("response")();
