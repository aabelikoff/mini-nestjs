import { PipeRef } from "./decorators";
import { ExecutionContext } from "./utils";

export interface Type<T = any> extends Function {
  new (...args: any[]): T;
}

export const META = {
  INJECTABLE: Symbol("injectable"),
  SCOPE: Symbol("scope"),
  INJECT_TOKENS: Symbol("inject_tokens"),
  CONTROLLER: Symbol("controller"),
  ROUTES: Symbol("routes"),
  MIDDLEWARE: Symbol("middleware"),
  GUARDS: Symbol("guards"),
  INTERCEPTORS: Symbol("interceptors"),
  PIPES: Symbol("pipes"),
  EXCEPTION_FILTERS: Symbol("exception_filters"),
  PARAMS: Symbol("params"),
  MODULE: Symbol("module"),
  ROLES: Symbol("roles"),
  FILTERS: Symbol("filters"),
  DESIGN_PARAMTYPES: "design:paramtypes",
} as const;

export type HttpMethod = "get" | "post" | "put" | "patch" | "delete";

export type RouteDef = {
  method: HttpMethod;
  path: string;
  handlerName: string;
  middlewares?: any[];
  guards?: any[];
  interceptors?: any[];
  pipes?: PipeRef[];
};

export type ParamType =
  | "body"
  | "query"
  | "param"
  | "header"
  | "cookie"
  | "file"
  | "files"
  | "request"
  | "response";

export interface ArgumentMetadata {
  readonly index: number; // позиція аргументу у методі
  readonly type: ParamType; // де “живе” значення
  readonly metatype?: Type; // його TS-тип (якщо є)
  readonly data?: string; // @Body('userId') → 'userId'
  readonly name?: string; // ім'я функції-методу, якщо декоратор використовується на методі
  readonly pipes?: PipeRef[];
}

export interface ControllerMetadata {
  prefix: string;
}

export interface ModuleMetadata {
  controllers?: any[];
  providers?: any[];
  imports?: any[];
  exports?: any[];
}
