var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from "../../nest-core/decorators";
import { META } from "../../nest-core/metadata";
import { Reflector } from "../../nest-core/providers/reflector";
let RolesGuard = class RolesGuard {
    reflector;
    constructor(reflector) {
        this.reflector = reflector;
    }
    async canActivate(ctx) {
        const allowed = this.reflector.getAllAndOverride(META.ROLES, [
            ctx.getHandler(),
            ctx.getClass(),
        ]);
        if (!allowed || allowed.length === 0)
            return true;
        const req = ctx.switchToHttp().getRequest();
        const role = req.headers["x-role"] ?? "";
        return !!role && allowed.includes(role);
    }
};
RolesGuard = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [Reflector])
], RolesGuard);
export { RolesGuard };
