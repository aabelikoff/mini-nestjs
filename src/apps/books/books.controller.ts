import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Req,
  UseInterceptors,
} from "../../nest-core/decorators";

import { BooksService } from "./books.service.js";
import { ZodValidationPipe } from "../common/pipes/zod.pipe";
import { booksSchema } from "./books.schema";
import { RolesGuard } from "../guards/roles.guard";
import { UsePipes } from "../../nest-core/decorators";
import { CreateBookPipe } from "../pipes/create-book.pipe";
import { TitlePipe } from "../pipes/title.pipe";
import { UseGuards } from "../../nest-core/decorators";
import { ApiKeyGuard } from "../guards/api.key.guard";
import { Roles } from "../../nest-core/decorators/roles.decorator";
import { WrapResponseInterceptor } from "../common/interceptors";

@UseGuards(RolesGuard)
@Roles("user", "admin")
@Controller("/books")
export class BooksController {
  constructor(private svc: BooksService) {}
  @Get("/")
  // @Roles('admin')
  list() {
    return this.svc.findAll();
  }

  @UseInterceptors(WrapResponseInterceptor)
  @Get("/:id")
  one(@Param("id") id: string) {
    return this.svc.findOne(+id);
  }

  @UseGuards(RolesGuard)
  @Roles("admin")
  @Post("/")
  // @UsePipes(CreateBookPipe)
  @UseGuards(ApiKeyGuard)
  add(@Body("title", TitlePipe) title: string, @Req() req: any) {
    return this.svc.create(title);
  }
}
