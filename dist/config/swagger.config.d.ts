import { INestApplication } from '@nestjs/common';
declare const BEARER_SCHEME = "JWT-auth";
export declare function setupSwagger(app: INestApplication): string;
export { BEARER_SCHEME };
