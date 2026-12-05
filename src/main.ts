/* eslint-disable @typescript-eslint/no-unused-expressions */
import { config } from "@config";
import { HttpStatus, ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import { NestExpressApplication } from "@nestjs/platform-express";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { apiReference } from "@scalar/nestjs-api-reference";
import { json } from "body-parser";
import rTracer from "cls-rtracer";
import { randomBytes } from "crypto";
import { NextFunction, Request, Response } from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import morgan from "morgan";

import { AppModule } from "./app.module";
import { BadRequestExceptionFilter } from "./common/filters/bad-request-exception.filter";
import { HttpExceptionFilter } from "./common/filters/http-exception.filter";
import { TimeoutInterceptor } from "./common/interceptors/timeout.interceptor";
import { createCorsOptions } from "./config/cors";
import { KafkaConfigService } from "./config/modules/kafka/kafka.config.service";
import { errorStream, logger } from "./config/modules/winston";

// Pinned so a Scalar release cannot change the docs page unannounced
const SCALAR_CDN =
    "https://cdn.jsdelivr.net/npm/@scalar/api-reference@1.87.0/dist/browser/standalone.js";

async function bootstrap() {
    try {
        const app = await NestFactory.create<NestExpressApplication>(
            AppModule,
            {}
        );
        app.useGlobalPipes(new ValidationPipe());
        app.useGlobalFilters(new BadRequestExceptionFilter());
        app.useGlobalInterceptors(new TimeoutInterceptor());
        app.useGlobalFilters(new HttpExceptionFilter());
        app.use(helmet());

        app.use(rTracer.expressMiddleware());

        app.use(json({ limit: "50mb" }));

        const configService = app.get(ConfigService);
        const kafkaConfig = configService.get("kafka");

        // connect kafka only when kafkaConfig is set
        if (
            kafkaConfig?.brokerEndpoint &&
            kafkaConfig?.clientId &&
            kafkaConfig?.groupId
        ) {
            app.connectMicroservice(
                new KafkaConfigService(kafkaConfig).createClientOptions()
            );
            await app.startAllMicroservices();
            logger.info(
                `🚀  Kafka connected at ${kafkaConfig.brokerEndpoint}`,
                { context: "BootStrap" }
            );
        }

        // API docs: OpenAPI JSON at /api-doc-json, Scalar at /api-doc
        if (config.apiDocsEnabled) {
            const document = SwaggerModule.createDocument(
                app,
                new DocumentBuilder()
                    .setTitle(config.appTitle)
                    .setDescription(config.appDescription)
                    .addBearerAuth()
                    .build()
            );
            SwaggerModule.setup("api-doc", app, document, {
                ui: false,
                raw: ["json"]
            });
            app.use(
                "/api-doc",
                (_req: Request, res: Response, next: NextFunction) => {
                    res.locals.cspNonce = randomBytes(16).toString("base64");
                    next();
                },
                // Overrides the global CSP only here so Scalar's nonced scripts can run
                helmet.contentSecurityPolicy({
                    directives: {
                        scriptSrc: [
                            "'self'",
                            (_req, res) =>
                                `'nonce-${(res as Response).locals.cspNonce}'`
                        ]
                    }
                }),
                (req: Request, res: Response) =>
                    apiReference({
                        url: "/api-doc-json",
                        cdn: SCALAR_CDN,
                        nonce: res.locals.cspNonce,
                        pageTitle: config.appTitle
                    })(req, res)
            );
        }

        app.enableCors(createCorsOptions(config.corsOrigins));

        // rateLimit
        app.use(
            rateLimit({
                windowMs: 1000 * 60 * 60, // an hour
                max: config.rateLimitMax, // limit each IP to 100 requests per windowMs
                message:
                    "⚠️  Too many request created from this IP, please try again after an hour"
            })
        );

        app.use(
            morgan("tiny", {
                skip(req, res) {
                    return res.statusCode < 400;
                },
                stream: errorStream
            })
        );

        app.use("*splat", (req, res, next) => {
            const queryIndex = req.originalUrl.indexOf("?");
            const queryLength =
                queryIndex === -1 ? 0 : req.originalUrl.length - queryIndex - 1;
            if (queryLength > 2000) {
                res.status(HttpStatus.URI_TOO_LONG).json({
                    statusCode: HttpStatus.URI_TOO_LONG,
                    message: "Query too large"
                });
                return;
            }
            next();
        });

        await app.listen(config.port, () => {
            !config.isProduction
                ? logger.info(
                      `🚀  Server ready at http://${config.host}:${config.port}`,
                      { context: "BootStrap" }
                  )
                : logger.info(
                      `🚀  Server is listening on port ${config.port}`,
                      { context: "BootStrap" }
                  );

            !config.isProduction &&
                logger.info(
                    `🚀  Subscriptions ready at ws://${config.host}:${config.port}`,
                    { context: "BootStrap" }
                );
        });
    } catch (error: any) {
        logger.error(`❌  Error starting server, ${error.message}`, {
            context: "BootStrap"
        });
        process.exit(1);
    }
}

void bootstrap();
