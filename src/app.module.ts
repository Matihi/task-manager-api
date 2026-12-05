import { Module } from '@nestjs/common';

import { TasksModule } from './tasks/tasks.module.js';
import { UsersModule } from './users/users.module.js';
import { UploadsModule } from './uploads/uploads.module.js';

@Module({
  imports: [
    TasksModule,
    UsersModule,
    UploadsModule,
  ],
})
export class AppModule {}
