import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface StandardResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta: Record<string, unknown> | null;
}

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, StandardResponse<T>> {
  intercept(_context: ExecutionContext, next: CallHandler<T>): Observable<StandardResponse<T>> {
    return next.handle().pipe(
      map((payload: unknown) => {
        if (
          payload &&
          typeof payload === 'object' &&
          'data' in payload &&
          ('meta' in payload || 'message' in payload)
        ) {
          const typed = payload as {
            data: T;
            message?: string;
            meta?: Record<string, unknown> | null;
          };
          return {
            success: true,
            message: typed.message ?? 'Data berhasil diproses',
            data: typed.data,
            meta: typed.meta ?? null,
          };
        }
        return {
          success: true,
          message: 'Data berhasil diproses',
          data: payload as T,
          meta: null,
        };
      }),
    );
  }
}
