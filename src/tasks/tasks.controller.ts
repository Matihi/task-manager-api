import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';

import { TasksService } from './tasks.service.js';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';

// import { JwtAuthGuard } from '../common/guards/jwt-auth.guard.js';
// import { RolesGuard } from '../common/guards/roles.guard.js';
// import { Roles } from '../common/decorators/roles.decorator.js';

interface AuthenticatedRequest extends Request {
  user: {
    userId: number;
    email: string;
    role: 'user' | 'staff';
  };
}

@Controller('tasks')
// @UseGuards(JwtAuthGuard, RolesGuard)
export class TasksController {
  constructor(
    private readonly tasksService: TasksService,
  ) {}

  // POST /tasks
  @Post()
  create(
    @Body() createTaskDto: CreateTaskDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.tasksService.create(
      createTaskDto,
      req.user.userId,
    );
  }

  // GET /tasks/mine
  @Get('mine')
  findMyTasks(
    @Req() req: AuthenticatedRequest,
  ) {
    return this.tasksService.findAllForUser(
      req.user.userId,
    );
  }

  // GET /tasks/all - staff only
  @Get('all')
  // @Roles('staff')
  findAll() {
    return this.tasksService.findAll();
  }

  // GET /tasks/:id
  @Get(':id')
  findOne(
    @Param('id') id: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.tasksService.findOne(
      id,
      req.user.userId,
    );
  }

  // PATCH /tasks/:id
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateTaskDto: UpdateTaskDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.tasksService.update(
      id,
      req.user.userId,
      updateTaskDto,
    );
  }

  // DELETE /tasks/:id
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(
    @Param('id') id: string,
    @Req() req: AuthenticatedRequest,
  ): void {
    this.tasksService.remove(
      id,
      req.user.userId,
    );
  }
}
