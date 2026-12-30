export type EnvironmentName = 'qa' | 'staging' | 'prod';

export type EnvironmentConfig = {
  name: EnvironmentName;
  baseURL: string;
  userEmail: string;
  userPassword: string;
  apiBaseURL: string;
};

const environments: Record<EnvironmentName, EnvironmentConfig> = {
  qa: {
    name: 'qa',
    baseURL: 'https://automationexercise.com',
    userEmail: 'demo.user.playwright@example.com',
    userPassword: 'Password123!',
    apiBaseURL: 'https://automationexercise.com/api'
  },
  staging: {
    name: 'staging',
    baseURL: 'https://automationexercise.com',
    userEmail: 'demo.user.playwright@example.com',
    userPassword: 'Password123!',
    apiBaseURL: 'https://automationexercise.com/api'
  },
  prod: {
    name: 'prod',
    baseURL: 'https://automationexercise.com',
    userEmail: 'demo.user.playwright@example.com',
    userPassword: 'Password123!',
    apiBaseURL: 'https://automationexercise.com/api'
  }
};

export const getEnvironmentConfig = (): EnvironmentConfig => {
  const envName = (process.env.TEST_ENV as EnvironmentName | undefined) ?? 'qa';
  return environments[envName] ?? environments.qa;
};
