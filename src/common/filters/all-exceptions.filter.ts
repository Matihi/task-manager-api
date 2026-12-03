import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

import { Request, Response } from 'express';

interface RequestWithId extends Request {
  requestId?: string;
}

@Catch()
export class AllExceptionsFilter
  implements ExceptionFilter
{
  catch(
    exception: unknown,
    host: ArgumentsHost,
  ): void {
    const ctx = host.switchToHttp();

    const request =
      ctx.getRequest<RequestWithId>();

    const response =
      ctx.getResponse<Response>();

    let statusCode =
      HttpStatus.INTERNAL_SERVER_ERROR;

    let message:
      | string
      | string[] = 'Internal server error';

    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();

      const exceptionResponse =
        exception.getResponse();

      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
      } else if (
        typeof exceptionResponse === 'object' &&
        exceptionResponse !== null &&
        'message' in exceptionResponse
      ) {
        const responseMessage = (
          exceptionResponse as {
            message: unknown;
          }
        ).message;

        if (typeof responseMessage === 'string') {
          message = responseMessage;
        } else if (
          Array.isArray(responseMessage) &&
          responseMessage.every(
            (item) => typeof item === 'string',
          )
        ) {
          message = responseMessage;
        }
      }
    }

    response.status(statusCode).json({
      statusCode,
      message,
      requestId: request.requestId ?? null,
      timestamp: new Date().toISOString(),
    });
  }
}