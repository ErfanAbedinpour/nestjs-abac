import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PolicyRule } from '../authorization/entities/policy-rule.entity';
import { UserModule } from '../user/user.module';
import { SeedService } from './seed.service';

@Module({
  imports: [TypeOrmModule.forFeature([PolicyRule]), UserModule],
  providers: [SeedService],
})
export class DatabaseModule {}
