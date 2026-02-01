import { Injectable, Interceptor } from "../../../nest-core/decorators";
import { ExecutionContext } from "../../../nest-core/platform-express/execution-context";

@Injectable()
export class TimingInterceptor implements Interceptor {
  async intercept(ctx: ExecutionContext, next: () => Promise<any>) {
    const res = ctx.switchToHttp().getResponse();
    const start = Date.now();
    try {
      return await next();
    } finally {
      res.setHeader("x-response-time", `${Date.now() - start}ms`);
    }
  }
}
