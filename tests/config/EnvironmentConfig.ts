import { EnvironmentConfig } from '../../tests/utils/TestData';

export class EnvironmentManager {
  private static currentEnvironment: string = 'stage';

  /**
   * Set the current environment
   */
  static setEnvironment(env: string): void {
    this.currentEnvironment = env;
    process.env.BASE_URL = this.getEnvironmentConfig(env).baseUrl;
  }

  /**
   * Get current environment
   */
  static getCurrentEnvironment(): string {
    return this.currentEnvironment;
  }

  /**
   * Get environment configuration
   */
  static getEnvironmentConfig(env: string): EnvironmentConfig {
    const environments: Record<string, EnvironmentConfig> = {
      dev: {
        baseUrl: 'https://piaqa.icbfs.cl',
        name: 'Development',
        timeout: 30000
      },
      qa: {
        baseUrl: 'https://piaqa.icbfs.cl',
        name: 'QA',
        timeout: 30000
      },
      stage: {
        baseUrl: 'https://pia-testing.icbfs.cl',
        name: 'Staging',
        timeout: 30000
      }
    };

    return environments[env] || environments.stage;
  }

  /**
   * Get base URL for current environment
   */
  static getBaseUrl(): string {
    return this.getEnvironmentConfig(this.currentEnvironment).baseUrl;
  }

  /**
   * Get timeout for current environment
   */
  static getTimeout(): number {
    return this.getEnvironmentConfig(this.currentEnvironment).timeout;
  }

  /**
   * Validate environment
   */
  static validateEnvironment(env: string): boolean {
    const validEnvironments = ['dev', 'qa', 'stage'];
    return validEnvironments.includes(env);
  }

  /**
   * Get environment from command line or environment variable
   */
  static getEnvironmentFromArgs(): string {
    // Check command line arguments
    const args = process.argv.slice(2);
    const envArg = args.find(arg => arg.startsWith('--env='));
    
    if (envArg) {
      return envArg.split('=')[1];
    }

    // Check environment variable
    if (process.env.ENVIRONMENT) {
      return process.env.ENVIRONMENT;
    }

    // Check base URL environment variable
    if (process.env.BASE_URL) {
      if (process.env.BASE_URL.includes('pia-testing')) {
        return 'stage';
      } else if (process.env.BASE_URL.includes('piaqa')) {
        return 'qa';
      }
    }

    return 'stage'; // default
  }
}
