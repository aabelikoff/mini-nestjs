import { NotFoundException } from "../../nest-core/platform-express/http.exception";
import { Injectable } from "../../nest-core/decorators";
import delay from "../utils/delay";

export interface Book {
  id: number;
  title: string;
}

@Injectable()
export class BooksService {
  #data: Book[] = [{ id: 1, title: "1984" }];
  async findAll() {
    return delay(this.#data, 1000);
  }
  async findOne(id: number) {
    const res = this.#data.find((b) => b.id === id);
    if (!res) throw new NotFoundException({ message: "Book not found", id });
    return delay(res, 800);
  }
  create(title: string) {
    const book = { id: Date.now(), title };
    this.#data.push(book);
    return delay(book, 1010);
  }
}
