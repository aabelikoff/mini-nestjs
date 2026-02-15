import { META } from '../metadata';
export var Scope;
(function (Scope) {
    Scope["SINGLETON"] = "SINGLETON";
    Scope["TRANSIENT"] = "TRANSIENT";
})(Scope || (Scope = {}));
export function Injectable(options = {}) {
    return (target) => {
        Reflect.defineMetadata(META.INJECTABLE, true, target);
        Reflect.defineMetadata(META.SCOPE, options.scope || Scope.SINGLETON, target);
    };
}
