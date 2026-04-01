import { ExceptionFilter, Catch, ArgumentsHost, HttpException, Logger } from '@nestjs/common';
import { Request, Response } from 'express';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse();

    const errorResponse: any = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
    };

    if (typeof exceptionResponse === 'object') {
      const { message } = exceptionResponse as any;
      errorResponse.message = message || exception.message;
    } else {
      errorResponse.message = exceptionResponse;
    }

    this.logger.error(`HTTP Exception: ${status} - ${errorResponse.message} - ${request.url}`);

    response.status(status).json(errorResponse);
  }
}
