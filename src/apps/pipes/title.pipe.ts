import { ZodValidationPipe } from "../common/pipes/zod.pipe";
import { Injectable } from "../../nest-core/decorators";
import { booksSchema } from "../books/books.schema";
import { z } from "zod";

@Injectable()
export class TitlePipe extends ZodValidationPipe {
  constructor() {
    super(z.string().min(1));
  }
}
