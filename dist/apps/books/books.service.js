var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { NotFoundException } from "../../nest-core/platform-express/http.exception";
import { Injectable } from "../../nest-core/decorators";
import delay from "../utils/delay";
let BooksService = class BooksService {
    #data = [{ id: 1, title: "1984" }];
    async findAll() {
        return delay(this.#data, 1000);
    }
    async findOne(id) {
        const res = this.#data.find((b) => b.id === id);
        if (!res)
            throw new NotFoundException({ message: "Book not found", id });
        return delay(res, 800);
    }
    create(title) {
        const book = { id: Date.now(), title };
        this.#data.push(book);
        return delay(book, 1010);
    }
};
BooksService = __decorate([
    Injectable()
], BooksService);
export { BooksService };
