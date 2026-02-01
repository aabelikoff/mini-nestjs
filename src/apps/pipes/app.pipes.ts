import { Injectable } from "../../nest-core/decorators";
import { PipeTransform } from "../../nest-core/decorators";
import { BadRequestException } from "../../nest-core/platform-express/http.exception";

@Injectable()
export class GlobalPipe implements PipeTransform {
  transform(v: any) {
    return `${v}|G`;
  }
}

@Injectable()
export class ControllerPipe implements PipeTransform {
  transform(v: any) {
    return `${v}|C`;
  }
}

@Injectable()
export class MethodPipe implements PipeTransform {
  transform(v: any) {
    return `${v}|M`;
  }
}

@Injectable()
export class ParamPipe implements PipeTransform {
  transform(v: any) {
    return `${v}|P`;
  }
}
