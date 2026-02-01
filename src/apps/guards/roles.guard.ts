import { Injectable } from "../../nest-core/decorators";
import { ForbiddenException } from "../../nest-core/platform-express/http.exception";
import { META } from "../../nest-core/metadata";
import { Reflector } from "../../nest-core/providers/reflector";
import type { CanActivate } from "../../nest-core/decorators/guards";
import type { ExecutionContext } from "../../nest-core/platform-express/execution-context";

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    const allowed = this.reflector.getAllAndOverride<string[]>(META.ROLES, [
      ctx.getHandler(),
      ctx.getClass(),
    ]);

    if (!allowed || allowed.length === 0) return true;

    const req = ctx.switchToHttp().getRequest();
    const role = (req.headers["x-role"] as string | undefined) ?? "";

    return !!role && allowed.includes(role);
  }
}
