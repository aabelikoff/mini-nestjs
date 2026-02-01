import { META } from "./metadata";
import { get } from "./utils";
import { Scope } from "./decorators";

export class Container {
  private singletonCache = new Map<any, any>();
  private resolutionStack = new Set<any>();

  private registered = new Set<any>();

  register(Token: new (...args: any[]) => any): void {
    this.registered.add(Token);
  }

  resolve<T>(Token: new (...args: any[]) => T): T {
    if (!this.registered.has(Token)) {
      throw new Error(`Token ${Token.name} is not registered`);
    }

    const isInjectable = get(META.INJECTABLE, Token);
    const isController = get(META.CONTROLLER, Token);

    if (!isInjectable && !isController) {
      throw new Error(
        `Class ${Token.name} is neither Injectable nor Controller`,
      );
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
      const paramTypes: any[] =
        get("design:paramtypes", Token) ?? [];

      const deps = paramTypes.map((Dep) => {
        if (Dep === Token) {
          throw new Error(
            `Circular dependency detected: ${Token.name}`,
          );
        }
        return this.resolve(Dep);
      });

      const instance = new Token(...deps);

      if (scope === Scope.SINGLETON) {
        this.singletonCache.set(Token, instance);
      }

      return instance;
    } finally {
      this.resolutionStack.delete(Token);
    }
  }

  clear(): void {
    this.singletonCache.clear();
    this.resolutionStack.clear();
    this.registered.clear();
  }
}

export const container = new Container();
