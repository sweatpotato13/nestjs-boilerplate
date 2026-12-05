import { ApiSchema } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

@ApiSchema({
    description:
        "Profile fields to update. Only the authenticated user's own profile can be changed."
})
export class ProfileBodyDto {
    /**
     * Display name of the user. Must be a non-empty string; it replaces the current name as sent.
     * @example "Alice"
     */
    @IsString({ message: "name must be a string" })
    @IsNotEmpty()
    readonly name!: string;

    /**
     * Creates an instance of ProfileBodyDto.
     * @param params - The partial parameters to initialize the object.
     * @returns A new instance of ProfileBodyDto.
     */
    public static of(params: Partial<ProfileBodyDto>): ProfileBodyDto {
        const dto = new ProfileBodyDto();
        Object.assign(dto, params);
        return dto;
    }
}
