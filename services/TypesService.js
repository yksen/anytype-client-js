export class TypesService {
  constructor(httpRequest) {
    this.httpRequest = httpRequest;
  }
  listTypes(spaceId, anytypeVersion = '2025-11-08', offset, limit = 100) {
    return this.httpRequest.request({
      method: 'GET',
      url: '/v1/spaces/{space_id}/types',
      path: {
        'space_id': spaceId
      },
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
  createType(spaceId, requestBody, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'POST',
      url: '/v1/spaces/{space_id}/types',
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
        429: `Rate limit exceeded`,
        500: `Internal server error`
      }
    });
  }
  deleteType(spaceId, typeId, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'DELETE',
      url: '/v1/spaces/{space_id}/types/{type_id}',
      path: {
        'space_id': spaceId,
        'type_id': typeId
      },
      headers: {
        'Anytype-Version': anytypeVersion
      },
      errors: {
        401: `Unauthorized`,
        403: `Forbidden`,
        404: `Resource not found`,
        410: `Resource deleted`,
        429: `Rate limit exceeded`,
        500: `Internal server error`
      }
    });
  }
  getType(spaceId, typeId, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'GET',
      url: '/v1/spaces/{space_id}/types/{type_id}',
      path: {
        'space_id': spaceId,
        'type_id': typeId
      },
      headers: {
        'Anytype-Version': anytypeVersion
      },
      errors: {
        401: `Unauthorized`,
        404: `Resource not found`,
        410: `Resource deleted`,
        500: `Internal server error`
      }
    });
  }
  updateType(spaceId, typeId, requestBody, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'PATCH',
      url: '/v1/spaces/{space_id}/types/{type_id}',
      path: {
        'space_id': spaceId,
        'type_id': typeId
      },
      headers: {
        'Anytype-Version': anytypeVersion
      },
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad request`,
        401: `Unauthorized`,
        404: `Resource not found`,
        410: `Resource deleted`,
        429: `Rate limit exceeded`,
        500: `Internal server error`
      }
    });
  }
}