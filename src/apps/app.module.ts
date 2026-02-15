import { Module } from "../nest-core/decorators";

import { BooksModule } from "./books/books.module";

@Module({
  imports: [BooksModule]
})
export class AppModule {}
