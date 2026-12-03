import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module.js';
import { UploadsModule } from './uploads/uploads.module.js';

@Module({
  imports: [UsersModule, UploadsModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
