import {
    Body,
    Controller,
    Delete,
    Get,
    HttpCode,
    HttpStatus,
    Inject,
    Param,
    Put,
    Query,
    UseGuards
} from "@nestjs/common";
import {
    ApiBearerAuth,
    ApiCreatedResponse,
    ApiOkResponse,
    ApiTags
} from "@nestjs/swagger";
import { GetUserId } from "@src/common/decorator/get-user-id.decorator";
import { AuthGuard } from "@src/common/guard/auth.guard";
import { BaseResponseDto } from "@src/shared/dtos";

import { GetUserResponseDto, ProfileBodyDto } from "../domain/dtos";
import { UserService } from "./user.service";

@ApiTags("user")
@ApiBearerAuth()
@Controller("users")
@UseGuards(AuthGuard)
export class UserController {
    constructor(@Inject("UserService") private readonly service: UserService) {}

    /**
     * Get user by email.
     * @param email - The email of the user.
     * @throws {400} The email is missing or no user has it.
     * @throws {401} The bearer access token is missing or invalid.
     */
    @Get()
    @HttpCode(HttpStatus.OK)
    async getUserByEmail(
        @Query("email") email: string,
        @GetUserId() userId: string
    ): Promise<GetUserResponseDto> {
        const result = await this.service.getUserByEmail(email, userId);
        return result;
    }

    /**
     * Get user by ID.
     * @param id - The ID of the user.
     * @throws {400} No user has this ID.
     * @throws {401} The bearer access token is missing or invalid.
     */
    @Get(":id")
    @HttpCode(HttpStatus.OK)
    async getUserById(
        @Param("id") id: string,
        @GetUserId() userId: string
    ): Promise<GetUserResponseDto> {
        const result = await this.service.getUserById(id, userId);
        return result;
    }

    /**
     * Update user profile.
     * @param id - The ID of the user; must be the authenticated user.
     * @throws {400} The ID is not the authenticated user, or the user does not exist.
     * @throws {401} The bearer access token is missing or invalid.
     */
    @ApiCreatedResponse({ type: BaseResponseDto })
    @Put(":id")
    @HttpCode(HttpStatus.CREATED)
    async updateUserProfile(
        @Param("id") id: string,
        @GetUserId() userId: string,
        @Body() profile: ProfileBodyDto
    ): Promise<BaseResponseDto<undefined>> {
        const result = await this.service.updateUserProfile(
            id,
            userId,
            profile
        );
        return result;
    }

    /**
     * Delete user.
     * @param id - The ID of the user to delete; must be the authenticated user.
     * @throws {400} The ID is not the authenticated user, or the user does not exist.
     * @throws {401} The bearer access token is missing or invalid.
     */
    @ApiOkResponse({ type: BaseResponseDto })
    @Delete(":id")
    @HttpCode(HttpStatus.OK)
    async deleteUser(
        @Param("id") id: string,
        @GetUserId() userId: string
    ): Promise<BaseResponseDto<undefined>> {
        const result = await this.service.deleteUser(id, userId);
        return result;
    }
}
