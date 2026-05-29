import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

const SWAGGER_PATH = 'api/docs';
const BEARER_SCHEME = 'JWT-auth';

/**
 * OpenAPI / Swagger setup for the ABAC API.
 * Protected routes use Bearer JWT — use Authorize in Swagger UI after login.
 */
export function setupSwagger(app: INestApplication): string {
  const config = new DocumentBuilder()
    .setTitle('ABAC API')
    .setDescription(
      [
        'Attribute-Based Access Control (ABAC) demonstration API.',
        '',
        '**Authentication:** `POST /auth/login` → copy `accessToken` → **Authorize** (Bearer).',
        '',
        '**Roles:**',
        '- `USER` — own profile only',
        '- `ADMIN` — users in same department',
        '- `SUPER_ADMIN` — full access + `/policies` management',
      ].join('\n'),
    )
    .setVersion('1.0')
    .addTag('auth', 'Register and login (public)')
    .addTag('users', 'User CRUD (JWT + ABAC policies)')
    .addTag('policies', 'Dynamic policy rules (SUPER_ADMIN)')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'JWT from POST /auth/login',
      },
      BEARER_SCHEME,
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup(SWAGGER_PATH, app, document, {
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

export { BEARER_SCHEME };
