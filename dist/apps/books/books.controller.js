var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Get, Param, Post, Req, UseInterceptors, } from "../../nest-core/decorators";
import { BooksService } from "./books.service.js";
import { RolesGuard } from "../guards/roles.guard";
import { TitlePipe } from "../pipes/title.pipe";
import { UseGuards } from "../../nest-core/decorators";
import { ApiKeyGuard } from "../guards/api.key.guard";
import { Roles } from "../../nest-core/decorators/roles.decorator";
import { WrapResponseInterceptor } from "../common/interceptors";
let BooksController = class BooksController {
    svc;
    constructor(svc) {
        this.svc = svc;
    }
    // @Roles('admin')
    list() {
        return this.svc.findAll();
    }
    one(id) {
        return this.svc.findOne(+id);
    }
    add(title, req) {
        return this.svc.create(title);
    }
};
__decorate([
    Get("/")
    // @Roles('admin')
    ,
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], BooksController.prototype, "list", null);
__decorate([
    UseInterceptors(WrapResponseInterceptor),
    Get("/:id"),
    __param(0, Param("id")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BooksController.prototype, "one", null);
__decorate([
    UseGuards(RolesGuard),
    Roles("admin"),
    Post("/")
    // @UsePipes(CreateBookPipe)
    ,
    UseGuards(ApiKeyGuard),
    __param(0, Body("title", TitlePipe)),
    __param(1, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], BooksController.prototype, "add", null);
BooksController = __decorate([
    UseGuards(RolesGuard),
    Roles("user", "admin"),
    Controller("/books"),
    __metadata("design:paramtypes", [BooksService])
], BooksController);
export { BooksController };
