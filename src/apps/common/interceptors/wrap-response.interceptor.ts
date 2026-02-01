import { Injectable, Interceptor } from "../../../nest-core/decorators";
import { ExecutionContext } from "../../../nest-core/platform-express/execution-context";

@Injectable()
export class WrapResponseInterceptor implements Interceptor {
  async intercept(ctx: ExecutionContext, next: () => Promise<any>) {
    const data = await next();
    return { data };
  }
}
