import { ApiSchema } from "@nestjs/swagger";

@ApiSchema({
    description:
        "Liveness of the API process. It does not check the database or other services."
})
export class HealthCheckResponseDto {
    /**
     * `ok` while the server can handle requests.
     * @example "ok"
     */
    readonly status!: "ok";

    /**
     * Creates an instance of HealthCheckResponseDto.
     * @param params - The partial parameters to initialize the object.
     * @returns A new instance of HealthCheckResponseDto.
     */
    public static of(
        params: Partial<HealthCheckResponseDto>
    ): HealthCheckResponseDto {
        const dto = new HealthCheckResponseDto();
        Object.assign(dto, params);
        return dto;
    }
}
