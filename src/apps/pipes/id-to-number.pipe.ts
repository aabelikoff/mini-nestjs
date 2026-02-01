import { Injectable } from "../../nest-core/decorators";
import { PipeTransform } from "../../nest-core/decorators";
import { BadRequestException } from "../../nest-core/platform-express/http.exception";

@Injectable()
export class IdToNumberPipe implements PipeTransform {
  transform(value: any) {
    const n = Number(value);
    if (!Number.isFinite(n)) throw new BadRequestException("id must be number");
    return n;
  }
}
