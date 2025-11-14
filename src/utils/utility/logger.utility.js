import { logger, consoleTransport } from 'react-native-logs';

// Configure the logger
const config = {
  transport: consoleTransport,
  severity: 'debug', // minimum level to log
  transportOptions: {
    colors: {
      info: 'blueBright',
      warn: 'yellowBright',
      error: 'redBright',
      debug: 'whiteBright',
    },
    extensionColors: {
      default: 'magenta',
    },
  },
  async: true,
  printLevel: true,
  printDate: true,
};

// Create logger instance
const log = logger.createLogger(config);

class Logger {
  static debug(message, ...args) {
    log.debug(message, ...args);
  }

  static info(message, ...args) {
    log.info(message, ...args);
  }

  static warning(message, ...args) {
    log.warn(message, ...args);
  }

  static error(message, error = null) {
    if (error) {
      log.error(`${message} | Error: ${error.message || error}`, error.stack || '');
    } else {
      log.error(message);
    }
  }
}

export default Logger;
