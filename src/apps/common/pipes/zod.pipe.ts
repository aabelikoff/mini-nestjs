import type { ZodSchema } from "zod";
import type { ArgumentMetadata } from "../../../nest-core/metadata";
import type { PipeTransform } from "../../../nest-core/decorators";
import { BadRequestException } from "../../../nest-core/platform-express/http.exception";

export class ZodValidationPipe implements PipeTransform<any, any> {
  constructor(private readonly schema: ZodSchema) {}

  transform(value: unknown, meta: ArgumentMetadata) {
    const result = this.schema.safeParse(value);
    if (!result.success) {
      throw new BadRequestException(result.error.issues.map((i) => i.message).join(", "));
    }
    return result.data;
  }
}
