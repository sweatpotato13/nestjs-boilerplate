import {
    Controller,
    Get,
    Inject,
    Optional,
    Req,
    UseGuards
} from "@nestjs/common";
import { ConfigType } from "@nestjs/config";
import { AuthGuard } from "@nestjs/passport";
import { ApiExcludeEndpoint, ApiTags } from "@nestjs/swagger";
import { GoogleOauthConfig } from "@src/config";
import { BaseResponseDto } from "@src/shared/dtos";
import { Request } from "express";

import { TokensResponseDto, UserDto } from "../domain/dtos";
import { AuthService } from "./auth.service";

@ApiTags("auth")
@Controller("auth")
export class AuthController {
    private googleAuthEnabled: boolean;

    constructor(
        @Inject("AuthService") private readonly service: AuthService,
        @Optional()
        @Inject(GoogleOauthConfig.KEY)
        config?: ConfigType<typeof GoogleOauthConfig>
    ) {
        this.googleAuthEnabled = !!(
            config?.clientId &&
            config?.clientSecret &&
            config?.redirect
        );
    }

    /**
     * Start Google login.
     * @remarks Redirects to Google; protected by the Google authentication guard.
     * @throws {500} Google authentication is not configured.
     */
    @Get("login/google")
    @UseGuards(AuthGuard("google"))
    handleLogin(): BaseResponseDto<undefined> {
        if (!this.googleAuthEnabled) {
            throw new Error("Google authentication is not configured");
        }
        return BaseResponseDto.of<undefined>({
            message: "Google Authentication"
        });
    }

    /**
     * Handles the Google callback after successful authentication.
     * This route is protected by the Google authentication guard.
     */
    @ApiExcludeEndpoint()
    @Get("login/google/callback")
    @UseGuards(AuthGuard("google"))
    handleRedirect(@Req() req: Request): Promise<TokensResponseDto> {
        const { user } = req;
        return this.service.googleLogin(UserDto.of(user as any));
    }
}
