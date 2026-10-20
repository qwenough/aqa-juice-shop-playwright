import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import { login } from '../../src/api/auth.js';
import { USERS, AUTH_ERROR_MESSAGES, TEST_PASSWORDS } from '../../config/testData.js';
import { HTTP_STATUS } from '../../config/constants.js';
import { parseJwt } from '../../src/utils/jwt.js';
import { loginResponseSchema } from '../../src/schemas/auth.schema.js';

const ajv = new Ajv();
const validateLoginSchema = ajv.compile(loginResponseSchema);

test.describe('Authentication API', () => {
  test('TC-001: Login with valid credentials and receive token', async ({ baseURL }) => {
    const response = await login(baseURL, USERS.VALID.EMAIL, USERS.VALID.PASSWORD);

    expect(response.status).toBe(HTTP_STATUS.OK);

    expect(validateLoginSchema(response.body)).toBe(true);

    const tokenPayload = parseJwt(response.token);
    expect(tokenPayload.data.email).toBe(USERS.VALID.EMAIL);
    expect(tokenPayload.bid).toBe(response.body.authentication.bid);
  });

  const negativeLoginCases = [
    {
      title: 'TC-003: Login with incorrect password',
      email: USERS.VALID.EMAIL,
      password: TEST_PASSWORDS.WRONG,
    },
    {
      title: 'TC-004: Login with non-existent email',
      email: USERS.INVALID.EMAIL,
      password: TEST_PASSWORDS.SOME,
    },
    {
      title: 'TC-005: Login with empty credentials strings',
      email: '',
      password: '',
    },
    {
      title: 'TC-006: Login with missing password field',
      email: USERS.VALID.EMAIL,
      password: undefined,
    },
  ];

  negativeLoginCases.forEach((testCase) => {
    test(testCase.title, async ({ baseURL }) => {
      const response = await login(baseURL, testCase.email, testCase.password);

      expect(response.status).toBe(HTTP_STATUS.UNAUTHORIZED);
      expect(response.token).toBeUndefined();
      expect(response.body).toContain(AUTH_ERROR_MESSAGES.INVALID_CREDENTIALS);
    });
  });
});
