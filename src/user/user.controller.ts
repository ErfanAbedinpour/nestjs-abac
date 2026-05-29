import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { Action } from '../common/enums/action.enum';
import { Subject } from '../common/enums/subject.enum';
import { AuthenticatedUser } from '../common/types/authenticated-user.type';
import { DeleteResponseDto } from '../common/dto/delete-response.dto';
import { BEARER_SCHEME } from '../config/swagger.config';
import { CheckPolicies } from '../authorization/decorators/check-policies.decorator';
import { CurrentUser } from '../authorization/decorators/current-user.decorator';
import { PolicyAction } from '../authorization/decorators/policy-action.decorator';
import { PolicyHandlers } from '../authorization/policies/policy-handlers.constants';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { UserService } from './user.service';

@ApiTags('users')
@ApiBearerAuth(BEARER_SCHEME)
@ApiUnauthorizedResponse({ description: 'Missing or invalid JWT' })
@ApiForbiddenResponse({ description: 'ABAC policy denied access' })
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @PolicyAction(Action.Read, Subject.User)
  @CheckPolicies(...PolicyHandlers.listUsers)
  @ApiOperation({
    summary: 'List users (attribute-scoped)',
    description:
      'SUPER_ADMIN: all users. ADMIN: same department. USER: own record only.',
  })
  @ApiOkResponse({ type: UserResponseDto, isArray: true })
  findAll(@CurrentUser() user: AuthenticatedUser): Promise<UserResponseDto[]> {
    return this.userService.findAll(user);
  }

  @Get(':id')
  @PolicyAction(Action.Read, Subject.User)
  @CheckPolicies(...PolicyHandlers.userResource)
  @ApiOperation({ summary: 'Get user by id (ABAC: ownership / department / super admin)' })
  @ApiParam({ name: 'id', type: Number, example: 3 })
  @ApiOkResponse({ type: UserResponseDto })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<UserResponseDto> {
    const user = await this.userService.findById(id);
    return UserResponseDto.fromEntity(user);
  }

  @Patch(':id')
  @PolicyAction(Action.Update, Subject.User)
  @CheckPolicies(...PolicyHandlers.userResource)
  @ApiOperation({ summary: 'Update user by id' })
  @ApiParam({ name: 'id', type: Number, example: 3 })
  @ApiOkResponse({ type: UserResponseDto })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateUserDto,
    @CurrentUser() actor: AuthenticatedUser,
  ) {
    return this.userService.update(id, dto, actor);
  }

  @Delete(':id')
  @PolicyAction(Action.Delete, Subject.User)
  @CheckPolicies(...PolicyHandlers.userResource)
  @ApiOperation({ summary: 'Delete user by id (ADMIN department / SUPER_ADMIN)' })
  @ApiParam({ name: 'id', type: Number, example: 4 })
  @ApiOkResponse({ type: DeleteResponseDto })
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.userService.remove(id);
    return { deleted: true, id };
  }
}
