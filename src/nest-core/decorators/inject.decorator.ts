import { META } from "../metadata";
import { get, set } from "../utils";

type InjectToken = any;

export function Inject(token?: InjectToken): ParameterDecorator {
  return (target: object, _propertyKey: string | symbol | undefined, parameterIndex: number) => {
    const existing: Record<number, InjectToken> = get(META.INJECT_TOKENS, target) ?? {};
    const nextToken = token ?? get(META.DESIGN_PARAMTYPES, target)?.[parameterIndex];

    if (nextToken == null) {
      const clsName = (target as any)?.name ?? "UnknownClass";
      throw new Error(
        `@Inject(): cannot infer token for ${clsName} constructor param #${parameterIndex}`,
      );
    }

    existing[parameterIndex] = nextToken;
    set(META.INJECT_TOKENS, existing, target);
  };
}
