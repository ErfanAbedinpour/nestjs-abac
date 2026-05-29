"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BEARER_SCHEME = void 0;
exports.setupSwagger = setupSwagger;
const swagger_1 = require("@nestjs/swagger");
const SWAGGER_PATH = 'api/docs';
const BEARER_SCHEME = 'JWT-auth';
exports.BEARER_SCHEME = BEARER_SCHEME;
function setupSwagger(app) {
    const config = new swagger_1.DocumentBuilder()
        .setTitle('ABAC API')
        .setDescription([
        'Attribute-Based Access Control (ABAC) demonstration API.',
        '',
        '**Authentication:** `POST /auth/login` → copy `accessToken` → **Authorize** (Bearer).',
        '',
        '**Roles:**',
        '- `USER` — own profile only',
        '- `ADMIN` — users in same department',
        '- `SUPER_ADMIN` — full access + `/policies` management',
    ].join('\n'))
        .setVersion('1.0')
        .addTag('auth', 'Register and login (public)')
        .addTag('users', 'User CRUD (JWT + ABAC policies)')
        .addTag('policies', 'Dynamic policy rules (SUPER_ADMIN)')
        .addBearerAuth({
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'JWT from POST /auth/login',
    }, BEARER_SCHEME)
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup(SWAGGER_PATH, app, document, {
        customSiteTitle: 'ABAC API Docs',
        swaggerOptions: {
            persistAuthorization: true,
            docExpansion: 'list',
            filter: true,
            showRequestDuration: true,
        },
    });
    return SWAGGER_PATH;
}
//# sourceMappingURL=swagger.config.js.map