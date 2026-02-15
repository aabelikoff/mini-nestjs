export const extractParams = (Req, Res, type) => {
    switch (type) {
        case "body":
            return Req.body;
        case "query":
            return Req.query;
        case "param":
            return Req.params;
        case "header":
            return Req.headers;
        case "cookie":
            return Req.cookies;
        case "file":
            return Req.file;
        case "files":
            return Req.files;
        case "request":
            return Req;
        case "response":
            return Res;
        default:
            throw new Error(`Unknown param type: ${type}`);
    }
};
