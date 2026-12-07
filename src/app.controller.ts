import { Controller, Get, HttpCode, HttpStatus } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { HealthCheckResponseDto } from "@src/shared/dtos";

@ApiTags("app")
@Controller()
export class AppController {
    constructor() {}

    /**
     * Health check endpoint.
     */
    @Get()
    @HttpCode(HttpStatus.OK)
    healthCheck(): HealthCheckResponseDto {
        return HealthCheckResponseDto.of({ status: "ok" });
    }
}
