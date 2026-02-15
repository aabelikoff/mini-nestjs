import { Factory } from "./factory";

export class NestFactory {
  static async create(rootModule: any) {
    return Factory(rootModule);
  }
}