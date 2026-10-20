export const loginResponseSchema = {
  type: 'object',
  properties: {
    authentication: {
      type: 'object',
      properties: {
        token: { type: 'string' },
        bid: { type: 'number' },
        umail: { type: 'string' },
      },
      required: ['token', 'bid', 'umail'],
    },
  },
  required: ['authentication'],
};
