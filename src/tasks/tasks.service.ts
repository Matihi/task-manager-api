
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
  ownerId: number;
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
    ownerId: number,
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

    return this.cloneTask(task);
  }

  // Get all tasks belonging to a user
  findAllForUser(ownerId: number): Task[] {
    return this.tasks
      .filter((task) => task.ownerId === ownerId)
      .map((task) => this.cloneTask(task));
  }

  // Get all tasks - staff only
  findAll(): Task[] {
    return this.tasks.map((task) => this.cloneTask(task));
  }

  // Get one task belonging to a user
  findOne(id: string, ownerId: number): Task {
    const task = this.tasks.find(
      (task) =>
        task.id === id &&
        task.ownerId === ownerId,
    );

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    return this.cloneTask(task);
  }

  // Attach a file to a task
  attachFile(
    id: string,
    ownerId: number,
    filename: string,
  ): Task {
    const task = this.tasks.find(
      (task) =>
        task.id === id &&
        task.ownerId === ownerId,
    );

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    task.attachments.push(filename);
    task.updatedAt = new Date();

    return this.cloneTask(task);
  }

  // Update a task belonging to a user
  update(
    id: string,
    ownerId: number,
    updateTaskDto: UpdateTaskDto,
  ): Task {
    const taskIndex = this.tasks.findIndex(
      (task) =>
        task.id === id &&
        task.ownerId === ownerId,
    );

    if (taskIndex === -1) {
      throw new NotFoundException('Task not found');
    }

    const existingTask = this.tasks[taskIndex];

    if (!existingTask) {
      throw new NotFoundException('Task not found');
    }

    const updatedTask: Task = {
      ...existingTask,
      ...updateTaskDto,
      id: existingTask.id,
      ownerId: existingTask.ownerId,
      attachments: [...existingTask.attachments],
      createdAt: existingTask.createdAt,
      updatedAt: new Date(),
    };

    this.tasks[taskIndex] = updatedTask;

    return this.cloneTask(updatedTask);
  }

  // Delete a task belonging to a user
  remove(id: string, ownerId: number): void {
    const taskIndex = this.tasks.findIndex(
      (task) =>
        task.id === id &&
        task.ownerId === ownerId,
    );

    if (taskIndex === -1) {
      throw new NotFoundException('Task not found');
    }

    this.tasks.splice(taskIndex, 1);
  }

  // Create a safe copy of a task
  private cloneTask(task: Task): Task {
    return {
      ...task,
      attachments: [...task.attachments],
    };
  }
}
