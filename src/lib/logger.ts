import pino from 'pino';

const isDev = process.env.NODE_ENV !== 'production';

export const logger = pino({
    level: process.env.LOG_LEVEL || (isDev ? 'debug' : 'info'),
    ...(isDev
        ? {
              transport: {
                  target: 'pino-pretty',
                  options: {
                      colorize: true,
                      ignore: 'pid,hostname',
                      translateTime: 'SYS:standard',
                  },
              },
          }
        : {}),
    base: {
        env: process.env.NODE_ENV,
    },
    formatters: {
        level: (label) => {
            return { level: label.toUpperCase() };
        },
    },
    timestamp: pino.stdTimeFunctions.isoTime,
});

// Create child loggers for different modules
export const createLogger = (module: string) => {
    return logger.child({ module });
};

// Convenience methods for common log patterns
export const logRequest = (
    method: string,
    path: string,
    duration: number,
    status: number,
) => {
    logger.info({
        type: 'request',
        method,
        path,
        duration: `${duration}ms`,
        status,
    });
};

export const logError = (error: Error, context?: Record<string, unknown>) => {
    logger.error({
        type: 'error',
        error: {
            name: error.name,
            message: error.message,
            stack: error.stack,
        },
        ...context,
    });
};
