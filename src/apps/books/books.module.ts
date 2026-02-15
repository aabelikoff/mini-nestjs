import { Module } from "../../nest-core/decorators";

import { BooksService } from "./books.service";
import { BooksController } from "./books.controller";
import { CreateBookPipe } from "../pipes/create-book.pipe";
import { TitlePipe } from "../pipes/title.pipe";
import { ApiKeyGuard } from "../guards/api.key.guard";
import { RolesGuard } from "../guards/roles.guard";
import { Reflector } from "../../nest-core/providers/reflector";
import { TimingInterceptor, WrapResponseInterceptor } from "../common/interceptors";
import { GlobalExceptionFilter } from "../filters/global-exception.filter";

@Module({
  controllers: [BooksController],
  providers: [
    {provide: 'API_KEY', useValue: 'secret123'},
    BooksService,
    CreateBookPipe,
    TitlePipe,
    ApiKeyGuard,
    RolesGuard,
    Reflector,
    WrapResponseInterceptor,
    TimingInterceptor,
    GlobalExceptionFilter,
  ],
})
export class BooksModule {}
