import { META } from '../metadata';

export enum Scope {
  SINGLETON = 'SINGLETON',
  TRANSIENT = 'TRANSIENT',
}

export interface InjectableOptions {
  scope?: Scope;
}

export function Injectable(options: InjectableOptions = {}): ClassDecorator {
  return (target) => {
    Reflect.defineMetadata(META.INJECTABLE, true, target);
    Reflect.defineMetadata(META.SCOPE, options.scope || Scope.SINGLETON, target);
  };
}
