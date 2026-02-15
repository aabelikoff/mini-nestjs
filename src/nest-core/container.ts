import { META, Type } from "./metadata";
import { get } from "./utils";
import { Scope } from "./decorators";


export type Token<T=any> = Type<T> | string | symbol;
export class Container {
  private singletonCache = new Map<any, any>();
  private resolutionStack = new Set<any>();

  // private registered = new Set<any>();
  private registered = new Map<Token, any>();
  

  // register(Token: new (...args: any[]) => any): void {
  //   this.registered.add(Token);
  // }

  register(Token: Type<any>): void {
    this.registered.set(Token, Token);
  }

  // new - for value/symbol/string tokens if needed in the future
  registerValue<T>(token: string | symbol, value: T): void{
    this.registered.set(token, value);
  }


  // resolve<T>(Token: new (...args: any[]) => T): T {
  //   if (!this.registered.has(Token)) {
  //     throw new Error(`Token ${Token.name} is not registered`);
  //   }

  //   const isInjectable = get(META.INJECTABLE, Token);
  //   const isController = get(META.CONTROLLER, Token);

  //   if (!isInjectable && !isController) {
  //     throw new Error(
  //       `Class ${Token.name} is neither Injectable nor Controller`,
  //     );
  //   }

  //   const scope = get(META.SCOPE, Token) || Scope.SINGLETON;

  //   if (scope === Scope.SINGLETON && this.singletonCache.has(Token)) {
  //     return this.singletonCache.get(Token);
  //   }

  //   if (this.resolutionStack.has(Token)) {
  //     throw new Error(`Circular dependency detected: ${Token.name}`);
  //   }

  //   this.resolutionStack.add(Token);

  //   try {
  //     const paramTypes: any[] = get("design:paramtypes", Token) ?? [];
  //     const injectTokens: Record<number, any> = get(META.INJECT_TOKENS, Token) ?? {};

  //     const deps = paramTypes.map((Dep, index) => {
  //       const depToken = injectTokens[index] ?? Dep;

  //       if (!depToken) {
  //         throw new Error(`Unknown dependency at index ${index} for ${Token.name}`);
  //       }

  //       if (depToken === Token) {
  //         throw new Error(
  //           `Circular dependency detected: ${Token.name}`,
  //         );
  //       }

  //       return this.resolve(depToken);
  //     });

  //     const instance = new Token(...deps);

  //     if (scope === Scope.SINGLETON) {
  //       this.singletonCache.set(Token, instance);
  //     }

  //     return instance;
  //   } finally {
  //     this.resolutionStack.delete(Token);
  //   }
  // }

  resolve<T>(token: Token<T>): T {
    if (!this.registered.has(token)) {
      throw new Error(`Token ${String((token as any)?.name ?? token)} is not registered`);
    }

    // 1) value provider
    const record = this.registered.get(token);
    if (typeof record !== "function") {
      return record as T;
    }

    // 2) class provider
    const TokenCls = record as Type<T>;

    const isInjectable = get(META.INJECTABLE, TokenCls);
    const isController = get(META.CONTROLLER, TokenCls);
    if (!isInjectable && !isController) {
      throw new Error(`Class ${TokenCls.name} is neither Injectable nor Controller`);
    }

    const scope = get(META.SCOPE, TokenCls) || Scope.SINGLETON;

    if (scope === Scope.SINGLETON && this.singletonCache.has(TokenCls)) {
      return this.singletonCache.get(TokenCls);
    }

    if (this.resolutionStack.has(TokenCls)) {
      throw new Error(`Circular dependency detected: ${TokenCls.name}`);
    }

    this.resolutionStack.add(TokenCls);

    try {
      const paramTypes: any[] = get("design:paramtypes", TokenCls) ?? [];
      const injectTokens: Record<number, Token> = get(META.INJECT_TOKENS, TokenCls) ?? {};

      const deps = paramTypes.map((Dep, index) => {
        const depToken = (injectTokens[index] ?? Dep) as Token;
        if (depToken == null) {
          throw new Error(`Unknown dependency at index ${index} for ${TokenCls.name}`);
        }
        return this.resolve(depToken);
      });

      const instance = new TokenCls(...deps);

      if (scope === Scope.SINGLETON) {
        this.singletonCache.set(TokenCls, instance);
      }

      return instance;
    } finally {
      this.resolutionStack.delete(TokenCls);
    }
  }

  clear(): void {
    this.singletonCache.clear();
    this.resolutionStack.clear();
    this.registered.clear();
  }
}

export const container = new Container();
