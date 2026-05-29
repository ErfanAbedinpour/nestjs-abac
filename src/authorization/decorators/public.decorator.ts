import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';

/** Skips JwtAuthGuard and PoliciesGuard when set. */
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
