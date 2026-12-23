export class Logger {

  private static getTimestamp(): string {
    return new Date().toISOString();
  }

  static info(message: string): void {
    console.log(
      `[${this.getTimestamp()}] [INFO] ${message}`
    );
  }

  static warn(message: string): void {
    console.warn(
      `[${this.getTimestamp()}] [WARN] ${message}`
    );
  }

  static error(message: string): void {
    console.error(
      `[${this.getTimestamp()}] [ERROR] ${message}`
    );
  }

  static debug(message: string): void {
    if (process.env.DEBUG === 'true') {
      console.debug(
        `[${this.getTimestamp()}] [DEBUG] ${message}`
      );
    }
  }
}