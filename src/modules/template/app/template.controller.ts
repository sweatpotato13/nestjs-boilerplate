import { Controller, Get, HttpCode, HttpStatus, Inject } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { BaseResponseDto } from "@src/shared/dtos";

import { TemplateService } from "./template.service";

@ApiTags("template")
@Controller("template")
export class TemplateController {
    constructor(
        @Inject("TemplateService") private readonly service: TemplateService
    ) {}

    /**
     * Hello world example route.
     */
    @Get()
    @HttpCode(HttpStatus.OK)
    async healthCheck(): Promise<BaseResponseDto<undefined>> {
        const result = await this.service.healthCheck();
        return result;
    }
}
