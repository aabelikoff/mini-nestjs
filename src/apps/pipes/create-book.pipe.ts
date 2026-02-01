import { ZodValidationPipe } from "../common/pipes/zod.pipe";
import { Injectable } from "../../nest-core/decorators";
import { booksSchema } from "../books/books.schema";

@Injectable()
export class CreateBookPipe extends ZodValidationPipe {
  constructor() {
    super(booksSchema);
  }
}
