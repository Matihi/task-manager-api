import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';

import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';

export interface Task {
  id: string;
  title: string;
  description?: string;
  ownerId: string | number;
  attachments: string[];
  createdAt: Date;
  updatedAt: Date;
}

@Injectable()
export class TasksService {
  private readonly tasks: Task[] = [];

  // Create a new task
  create(
    createTaskDto: CreateTaskDto,
    ownerId: string | number,
  ): Task {
    const now = new Date();

    const task: Task = {
      id: randomUUID(),
      title: createTaskDto.title,
      description: createTaskDto.description,
      ownerId,
      attachments: [],
      createdAt: now,
      updatedAt: now,
    };

    this.tasks.push(task);

    return { ...task, attachments: [...task.attachments] };
  }

  // Get tasks owned by the logged-in user
  findAllForUser(ownerId: string | number): Task[] {
    return this.tasks
      .filter((task) => task.ownerId === ownerId)
      .map((task) => ({
        ...task,
        attachments: [...task.attachments],
      }));
  }

  // Get every task - staff only
  findAll(): Task[] {
    return this.tasks.map((task) => ({
      ...task,
      attachments: [...task.attachments],
    }));
  }

  // Get one task only if it belongs to the user
  findOne(
    id: string,
    ownerId: string | number,
  ): Task {
    const task = this.tasks.find(
      (task) => task.id === id && task.ownerId === ownerId,
    );

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    return {
      ...task,
      attachments: [...task.attachments],
    };
  }

  // Attach uploaded file to a task owned by the user
  attachFile(
    id: string,
    ownerId: string | number,
    filename: string,
  ): Task {
    const task = this.tasks.find(
      (task) => task.id === id && task.ownerId === ownerId,
    );

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    task.attachments.push(filename);
    task.updatedAt = new Date();

    return {
      ...task,
      attachments: [...task.attachments],
    };
  }

  // Update a task only if it belongs to the user
  update(
    id: string,
    ownerId: string | number,
    updateTaskDto: UpdateTaskDto,
  ): Task {
    const task = this.tasks.find(
      (task) => task.id === id && task.ownerId === ownerId,
    );

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    if (updateTaskDto.title !== undefined) {
      task.title = updateTaskDto.title;
    }

    if (updateTaskDto.description !== undefined) {
      task.description = updateTaskDto.description;
    }

    task.updatedAt = new Date();

    return {
      ...task,
      attachments: [...task.attachments],
    };
  }

  // Delete a task only if it belongs to the user
  remove(
    id: string,
    ownerId: string | number,
  ): Task {
    const index = this.tasks.findIndex(
      (task) => task.id === id && task.ownerId === ownerId,
    );

    if (index === -1) {
      throw new NotFoundException('Task not found');
    }

    const deletedTask = this.tasks[index];

    if (!deletedTask) {
      throw new NotFoundException('Task not found');
    }

    this.tasks.splice(index, 1);

    return {
      ...deletedTask,
      attachments: [...deletedTask.attachments],
    };
  }
}
