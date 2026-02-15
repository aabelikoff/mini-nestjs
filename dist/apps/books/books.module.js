var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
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
let BooksModule = class BooksModule {
};
BooksModule = __decorate([
    Module({
        controllers: [BooksController],
        providers: [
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
], BooksModule);
export { BooksModule };
