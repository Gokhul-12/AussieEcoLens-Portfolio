export const cognitoConfig = {
  userPoolId: import.meta.env.VITE_COGNITO_USER_POOL_ID,
  userPoolClientId: import.meta.env.VITE_COGNITO_USER_POOL_CLIENT_ID,
  region: import.meta.env.VITE_AWS_REGION || 'us-east-1',
};

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
