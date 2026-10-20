export const USERS = {
  VALID: {
    EMAIL: 'admin@juice-sh.op',
    PASSWORD: 'admin123',
  },
  INVALID: {
    EMAIL: 'test@test.test',
    PASSWORD: 'testtest',
  },
  OTHER_USER: {
    EMAIL: 'test.test@test.test',
    PASSWORD: 'Test.test123',
  },
};

export const SEARCH_QUERIES = {
  APPLE_JUICE: 'Apple Juice',
  NON_EXISTENT: 'NonExistentProduct',
  EMPTY: '',
};

export const AUTH_ERROR_MESSAGES = {
  INVALID_CREDENTIALS: 'Invalid email or password',
};

export const TEST_PASSWORDS = {
  WRONG: 'wrongPassword123',
  SOME: 'somePassword123',
};

export const BASKET_TEST_DATA = {
  TEST_PRODUCT_ID: 1,
  NON_EXISTENT_PRODUCT_ID: 999999,
  NEGATIVE_QUANTITY: -1,
};
