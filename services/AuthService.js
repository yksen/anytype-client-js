export class AuthService {
  constructor(httpRequest) {
    this.httpRequest = httpRequest;
  }
  createApiKey(requestBody, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'POST',
      url: '/v1/auth/api_keys',
      headers: {
        'Anytype-Version': anytypeVersion
      },
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad request`,
        500: `Internal server error`
      }
    });
  }
  createAuthChallenge(requestBody, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'POST',
      url: '/v1/auth/challenges',
      headers: {
        'Anytype-Version': anytypeVersion
      },
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad request`,
        500: `Internal server error`
      }
    });
  }
}