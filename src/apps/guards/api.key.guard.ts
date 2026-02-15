import { Inject, Injectable } from "../../nest-core/decorators";
import { CanActivate } from "../../nest-core/decorators";
import { ExpressExecutionContext } from "../../nest-core/platform-express/execution-context";

@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(@Inject("API_KEY") private apiKey: string) {}
  canActivate(ctx: ExpressExecutionContext): boolean {
    const req = ctx.switchToHttp().getRequest();
    return req.headers["x-api-key"] === this.apiKey;
  }
}
