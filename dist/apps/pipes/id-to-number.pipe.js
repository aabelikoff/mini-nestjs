var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from "../../nest-core/decorators";
import { BadRequestException } from "../../nest-core/platform-express/http.exception";
let IdToNumberPipe = class IdToNumberPipe {
    transform(value) {
        const n = Number(value);
        if (!Number.isFinite(n))
            throw new BadRequestException("id must be number");
        return n;
    }
};
IdToNumberPipe = __decorate([
    Injectable()
], IdToNumberPipe);
export { IdToNumberPipe };
