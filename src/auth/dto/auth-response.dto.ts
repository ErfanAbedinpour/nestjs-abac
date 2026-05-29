import { ApiProperty } from '@nestjs/swagger';
import { UserResponseDto } from '../../user/dto/user-response.dto';

export class AuthResponseDto {
  @ApiProperty({ type: UserResponseDto })
  user: UserResponseDto;

  @ApiProperty({
    example:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjMsImVtYWlsIjoiYWxpY2VAZGVtby5jb20iLCJyb2xlIjoiVVNFUiIsImRlcGFydG1lbnQiOiJlbmdpbmVlcmluZyJ9.xxx',
    description: 'JWT access token — use as Bearer token for protected routes',
  })
  accessToken: string;
}
