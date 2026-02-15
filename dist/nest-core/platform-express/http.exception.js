export class HttpException extends Error {
    status;
    response;
    constructor(status, response = "Error") {
        const msg = typeof response === "string"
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
    constructor(response = "Bad Request") {
        super(400, response);
    }
}
export class UnauthorizedException extends HttpException {
    constructor(response = "Unauthorized") {
        super(401, response);
    }
}
export class ForbiddenException extends HttpException {
    constructor(response = "Forbidden") {
        super(403, response);
    }
}
export class NotFoundException extends HttpException {
    constructor(response = "Not Found") {
        super(404, response);
    }
}
