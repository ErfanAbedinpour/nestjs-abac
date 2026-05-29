import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsObject, IsOptional, IsString } from 'class-validator';
import { Action } from '../../common/enums/action.enum';
import { Subject } from '../../common/enums/subject.enum';

export class UpdatePolicyRuleDto {
  @ApiPropertyOptional({ example: 'Admin read same department' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ enum: Action })
  @IsOptional()
  @IsEnum(Action)
  action?: Action;

  @ApiPropertyOptional({ enum: Subject })
  @IsOptional()
  @IsEnum(Subject)
  subject?: Subject;

  @ApiPropertyOptional({ example: { role: 'ADMIN', sameDepartment: true } })
  @IsOptional()
  @IsObject()
  conditions?: Record<string, unknown>;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
