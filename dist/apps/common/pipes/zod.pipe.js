import { BadRequestException } from "../../../nest-core/platform-express/http.exception";
export class ZodValidationPipe {
    schema;
    constructor(schema) {
        this.schema = schema;
    }
    transform(value, meta) {
        const result = this.schema.safeParse(value);
        if (!result.success) {
            throw new BadRequestException(result.error.issues.map((i) => i.message).join(", "));
        }
        return result.data;
    }
}
