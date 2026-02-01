import { ExceptionFilter } from "../../nest-core/decorators";
import { HttpException } from "../../nest-core/platform-express/http.exception";
import { ExecutionContext } from "../../nest-core/platform-express/execution-context";

function isPlainObject(v: any): v is Record<string, any> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: any, ctx: ExecutionContext): boolean {
    const res = ctx.switchToHttp().getResponse();
    const req = ctx.switchToHttp().getRequest();
    if (res.headersSent) return true;

    const isProd = process.env.NODE_ENV === "production";

    const isHttp =
      exception instanceof HttpException ||
      (exception && typeof exception.status === "number");

    const status = isHttp && typeof exception.status === "number" ? exception.status : 500;

    const rawPayload = isHttp
      ? (exception.response ?? exception.body ?? exception.payload ?? exception.message ?? exception)
      : exception;

    const message = isHttp
      ? (typeof rawPayload === "string"
          ? rawPayload
          : isPlainObject(rawPayload) && typeof rawPayload.message === "string"
            ? rawPayload.message
            : exception.message ?? "Http Error")
      : (isProd ? "Internal server error" : (exception?.message ?? "Internal server error"));

    const details =
      isPlainObject(rawPayload)
        ? rawPayload
        : (!isProd && isPlainObject(exception) ? exception : undefined);

    const path = (req as any).originalUrl ?? (req as any).url;

    res.status(status).json({
      statusCode: status,
      error: exception?.name ?? (isHttp ? "HttpException" : "Error"),
      message,
      details,
      path,
      timestamp: new Date().toISOString(),
    });

    return true;
  }
}
