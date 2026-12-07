<div id="top"></div>
<p align="center">
<img src=https://img.shields.io/github/stars/sweatpotato13/nestjs-boilerplate?style=for-the-badge&logo=appveyor&color=blue />
<img src=https://img.shields.io/github/forks/sweatpotato13/nestjs-boilerplate?style=for-the-badge&logo=appveyor&color=blue />
<img src=https://img.shields.io/github/issues/sweatpotato13/nestjs-boilerplate?style=for-the-badge&logo=appveyor&color=informational />
<img src=https://img.shields.io/github/issues-pr/sweatpotato13/nestjs-boilerplate?style=for-the-badge&logo=appveyor&color=informational />
</p>
<br />
<!-- PROJECT LOGO -->
<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo_text.svg" width="320" alt="Nest Logo" /></a>
</p>

<br />
<div align="center">
  <a href="https://github.com/sweatpotato13/nestjs-boilerplate">
    <!-- <img src="images/logo.png" alt="Logo" width="80" height="80"> -->
  </a>

<h3 align="center">Nestjs-boilerplate</h3>

  <p align="center">
    boilerplate for nestjs framework
    <br />
    <a href="https://github.com/sweatpotato13/nestjs-boilerplate"><strong>Explore the docs »</strong></a>
    <br />
    <br />
    <a href="https://github.com/sweatpotato13/nestjs-boilerplate">View Demo</a>
    ·
    <a href="https://github.com/sweatpotato13/nestjs-boilerplate/issues">Report Bug</a>
    ·
    <a href="https://github.com/sweatpotato13/nestjs-boilerplate/issues">Request Feature</a>
  </p>
</div>

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

### Built With

- [docker](https://www.docker.com/)

<p align="right">(<a href="#top">back to top</a>)</p>

<!-- GETTING STARTED -->

## Getting Started

This is an example of how you may give instructions on setting up your project locally.
To get a local copy up and running follow these simple example steps.

### Prerequisites

Use Node.js 22.23.4+, 24.22.1+, or 26.12.1+ within the corresponding major version,
and the pnpm version pinned in `package.json`.
These minimum versions include the [October 2026 security fixes](https://nodejs.org/en/blog/vulnerability/october-2026-security-releases).
Run `nvm install && nvm use` to use Node.js 26.12.1 from `.nvmrc`.
On Node.js 26, install Corepack with `npm install -g corepack`, then run `corepack enable`.
Node.js 22 and 24 include Corepack. Run `corepack enable` on those versions.

CI builds, typechecks, and tests the latest patched release of each supported major version.
Lint runs once on Node.js 26.
CI runs for pull requests, pushes to `master`, and manual dispatches.
New commits cancel older runs for the same pull request or branch.
Docker defaults to Node.js 26.12.1. Use `docker build --build-arg NODE_VERSION=24.22.1 .`
to build with a supported Node.js 24 release.

### Installation

1. Clone the repo

    ```sh
    git clone https://github.com/sweatpotato13/nestjs-boilerplate.git
    ```

2. Install dependencies

    ```sh
    pnpm install
    ```

3. Migrate Prisma schema

    - If model changed, run `pnpm prisma:migrate` again

    ```sh
    pnpm prisma:migrate
    ```

4. Generate Prisma client
    ```sh
    pnpm prisma:generate
    ```

<p align="right">(<a href="#top">back to top</a>)</p>

## API documentation

Start the app and open `http://localhost:8000/api-doc` for the
[Scalar](https://scalar.com) API reference. The raw OpenAPI document is at
`/api-doc-json`; generate clients from it with any OpenAPI generator, such as
`openapi-generator` or `orval`. `API_DOCS_ENABLED=true` or `false`
turns both routes on or off; when it is unset or empty they are served unless
`NODE_ENV=production`. Any other value stops the app at startup.

The `@nestjs/swagger` CLI plugin reads JSDoc in controllers and `*.dto.ts` files
during `nest build`. At startup, the app generates the OpenAPI document from
the compiled metadata. Rebuild and restart the app to see JSDoc changes in the
reference.

```ts
@ApiTags("user")
@ApiBearerAuth()
@Controller("users")
export class UserController {
    /**
     * Get user by ID.
     * @remarks Longer description shown under the summary.
     * @param id - The ID of the user.
     * @throws {400} No user has this ID.
     * @throws {401} The bearer access token is missing or invalid.
     */
    @Get(":id")
    getUserById(@Param("id") id: string) {}
}
```

- The first paragraph is the summary and `@remarks` is the description.
- Use `@param` with the argument's variable name when `@Param()` or `@Query()`
  takes a string literal name, such as `@Param("id")` or `@Query("limit")`.
  Unnamed decorators produce no `@param` descriptions. Document the DTO
  properties or use `@ApiParam()` and `@ApiQuery()` explicitly. Document
  request bodies and responses in their `*.dto.ts` classes.

    ```ts
    @ApiSchema({ description: "Profile fields to update." })
    export class ProfileBodyDto {
        /**
         * Display name of the user. Must be a non-empty string.
         * @example "Alice"
         */
        @IsString()
        @IsNotEmpty()
        readonly name!: string;
    }
    ```

    - The property comment text is the field description; `@example` fills
      the request example. `@remarks` on properties and JSDoc on the class
      are not read, so use `@ApiSchema({ description })` for the class.
    - `@MinLength`, `@MaxLength`, `@Length`, `@Min`, `@Max`, `@IsIn`,
      `@Matches`, `@IsEmail`, `@IsUUID`, `@IsUrl` and similar validators
      are added to the schema as constraints.

- `@throws {status}` adds an error response; `@deprecated` marks the route.
- `@returns` is not read: the success response comes from the return type.
  For generic return types such as `BaseResponseDto<undefined>`, add
  `@ApiOkResponse({ type: BaseResponseDto })` (or `@ApiCreatedResponse`).
- Use `@ApiTags` and `@ApiBearerAuth` for grouping and auth, and
  `@ApiExcludeEndpoint` to hide a route.

<!-- CONTRIBUTING -->

## API authentication and compatibility

All `/users` routes require `Authorization: Bearer <accessToken>`.
Refresh tokens and headers containing only a raw token are rejected with 401.
User lookups by ID or email return only the authenticated user's own record;
another user's record is treated as not found. Responses contain only `id`,
`name`, and `email` inside `user`, alongside `result`.

`CORS_ORIGINS=*` allows any origin without credentials. For browser requests
that include cookies, set explicit comma-separated origins, for example
`CORS_ORIGINS=https://app.example.com,https://admin.example.com`.
Do not include `*` in that list: a wildcard disables credentials.

Clients using the previous public user lookups must now send a Bearer access
token and query their own user. Regenerate clients from `/api-doc-json`:
it documents HTTP Bearer authentication and the restricted user response.
The earlier Swagger refresh also corrected base responses from `result` to
`message`; clients generated from the old schema need to use `message` for
profile updates and deletions.

## Login uniqueness migration

User emails, role names, and user/role pairs must be unique. The migration
adds unique indexes and never deletes or merges existing records. Before
deploying to an existing database, check for duplicates:

```sql
SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;
SELECT name, COUNT(*) FROM roles GROUP BY name HAVING COUNT(*) > 1;
SELECT user_id, role_id, COUNT(*) FROM user_roles
GROUP BY user_id, role_id HAVING COUNT(*) > 1;
```

If any query returns rows, reconcile those records and their references before
running `pnpm exec prisma migrate deploy`. Apply migrations before starting the
updated application. Email matching remains case-sensitive, as before.

PostgreSQL regression tests run in CI. To run them locally, migrate a separate
test database with `POSTGRES_DATABASE_URL=<test-url> pnpm exec prisma migrate deploy`,
then run `TEST_DATABASE_URL=<test-url> pnpm test`. These tests create temporary
users and may create the default `user` role; do not point them at production.
Without `TEST_DATABASE_URL`, the database tests are skipped.

## Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

If you have a suggestion that would make this better, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".
Don't forget to give the project a star! Thanks again!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

<p align="right">(<a href="#top">back to top</a>)</p>

<!-- CONTACT -->

## Contact

Project Link: [https://github.com/sweatpotato13/nestjs-boilerplate](https://github.com/sweatpotato13/nestjs-boilerplate)

<p align="right">(<a href="#top">back to top</a>)</p>
