import { ApiSchema } from "@nestjs/swagger";
import { IsNotEmpty, IsObject, IsString } from "class-validator";

@ApiSchema({
    description:
        "Public fields of a user. Other profile data and roles are never exposed."
})
export class UserProfileDto {
    /**
     * Unique ID of the user (UUID).
     * @example "3f1c2a9e-8b7d-4c5e-9a61-2d4b8f0e7c13"
     */
    readonly id!: string;

    /**
     * Display name of the user.
     * @example "Alice"
     */
    readonly name!: string;

    /**
     * Email address the user signed in with.
     * @example "alice@example.com"
     */
    readonly email!: string;
}

@ApiSchema({
    description:
        "The authenticated user's own record. Any other user is reported as not found."
})
export class GetUserResponseDto {
    /**
     * Result of the operation; `OK` on success.
     * @example "OK"
     */
    @IsString({ message: "result must be a string" })
    readonly result!: string;

    /**
     * The requested user.
     */
    @IsObject({ message: "user must be an object" })
    @IsNotEmpty()
    readonly user!: UserProfileDto;

    /**
     * Creates an instance of GetUserResponseDto.
     * @param params - The partial parameters to initialize the DTO.
     * @returns A new instance of GetUserResponseDto.
     */
    public static of(params: {
        result?: string;
        user: GetUserResponseDto["user"];
    }): GetUserResponseDto {
        const dto = new GetUserResponseDto();
        const { id, name, email } = params.user;
        Object.assign(dto, {
            result: params.result ?? "OK",
            user: { id, name, email }
        });
        return dto;
    }
}
