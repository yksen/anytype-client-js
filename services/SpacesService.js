export class SpacesService {
  constructor(httpRequest) {
    this.httpRequest = httpRequest;
  }
  listSpaces(anytypeVersion = '2025-11-08', offset, limit = 100) {
    return this.httpRequest.request({
      method: 'GET',
      url: '/v1/spaces',
      headers: {
        'Anytype-Version': anytypeVersion
      },
      query: {
        'offset': offset,
        'limit': limit
      },
      errors: {
        401: `Unauthorized`,
        500: `Internal server error`
      }
    });
  }
  createSpace(requestBody, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'POST',
      url: '/v1/spaces',
      headers: {
        'Anytype-Version': anytypeVersion
      },
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad request`,
        401: `Unauthorized`,
        429: `Rate limit exceeded`,
        500: `Internal server error`
      }
    });
  }
  getSpace(spaceId, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'GET',
      url: '/v1/spaces/{space_id}',
      path: {
        'space_id': spaceId
      },
      headers: {
        'Anytype-Version': anytypeVersion
      },
      errors: {
        401: `Unauthorized`,
        404: `Space not found`,
        500: `Internal server error`
      }
    });
  }
  updateSpace(spaceId, requestBody, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'PATCH',
      url: '/v1/spaces/{space_id}',
      path: {
        'space_id': spaceId
      },
      headers: {
        'Anytype-Version': anytypeVersion
      },
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad request`,
        401: `Unauthorized`,
        403: `Forbidden`,
        404: `Space not found`,
        429: `Rate limit exceeded`,
        500: `Internal server error`
      }
    });
  }
}