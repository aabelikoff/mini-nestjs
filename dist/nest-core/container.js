import { META } from "./metadata";
import { get } from "./utils";
import { Scope } from "./decorators";
export class Container {
    singletonCache = new Map();
    resolutionStack = new Set();
    registered = new Set();
    register(Token) {
        this.registered.add(Token);
    }
    resolve(Token) {
        if (!this.registered.has(Token)) {
            throw new Error(`Token ${Token.name} is not registered`);
        }
        const isInjectable = get(META.INJECTABLE, Token);
        const isController = get(META.CONTROLLER, Token);
        if (!isInjectable && !isController) {
            throw new Error(`Class ${Token.name} is neither Injectable nor Controller`);
        }
        const scope = get(META.SCOPE, Token) || Scope.SINGLETON;
        if (scope === Scope.SINGLETON && this.singletonCache.has(Token)) {
            return this.singletonCache.get(Token);
        }
        if (this.resolutionStack.has(Token)) {
            throw new Error(`Circular dependency detected: ${Token.name}`);
        }
        this.resolutionStack.add(Token);
        try {
            const paramTypes = get("design:paramtypes", Token) ?? [];
            const injectTokens = get(META.INJECT_TOKENS, Token) ?? {};
            const deps = paramTypes.map((Dep, index) => {
                const depToken = injectTokens[index] ?? Dep;
                if (!depToken) {
                    throw new Error(`Unknown dependency at index ${index} for ${Token.name}`);
                }
                if (depToken === Token) {
                    throw new Error(`Circular dependency detected: ${Token.name}`);
                }
                return this.resolve(depToken);
            });
            const instance = new Token(...deps);
            if (scope === Scope.SINGLETON) {
                this.singletonCache.set(Token, instance);
            }
            return instance;
        }
        finally {
            this.resolutionStack.delete(Token);
        }
    }
    clear() {
        this.singletonCache.clear();
        this.resolutionStack.clear();
        this.registered.clear();
    }
}
export const container = new Container();
