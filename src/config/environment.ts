import 'dotenv/config';

export const environment = {
  baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',

  username: process.env.TEST_USERNAME || 'standard_user',

  password: process.env.TEST_PASSWORD || 'secret_sauce',
};