export type HttpExceptionPayload =
  | string
  | {
      message?: string;
      [key: string]: any;
    };

export class HttpException extends Error {
  public readonly status: number;
  public readonly response: HttpExceptionPayload;

  constructor(status: number, response: HttpExceptionPayload = "Error") {
    const msg =
      typeof response === "string"
        ? response
        : response?.message ?? "Error";

    super(msg);

    this.status = status;
    this.response = response;

    this.name = this.constructor.name;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class BadRequestException extends HttpException {
  constructor(response: HttpExceptionPayload = "Bad Request") {
    super(400, response);
  }
}

export class UnauthorizedException extends HttpException {
  constructor(response: HttpExceptionPayload = "Unauthorized") {
    super(401, response);
  }
}

export class ForbiddenException extends HttpException {
  constructor(response: HttpExceptionPayload = "Forbidden") {
    super(403, response);
  }
}

export class NotFoundException extends HttpException {
  constructor(response: HttpExceptionPayload = "Not Found") {
    super(404, response);
  }
}
