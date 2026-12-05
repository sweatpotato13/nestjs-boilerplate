import { Controller, Get, HttpCode, HttpStatus } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";

@ApiTags("app")
@Controller()
export class AppController {
    constructor() {}

    /**
     * Health check endpoint.
     */
    @Get()
    @HttpCode(HttpStatus.OK)
    healthCheck(): string {
        return "ok";
    }
}
