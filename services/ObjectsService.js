export class ObjectsService {
  constructor(httpRequest) {
    this.httpRequest = httpRequest;
  }
  listObjects(spaceId, anytypeVersion = '2025-11-08', offset, limit = 100) {
    return this.httpRequest.request({
      method: 'GET',
      url: '/v1/spaces/{space_id}/objects',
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
  createObject(spaceId, requestBody, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'POST',
      url: '/v1/spaces/{space_id}/objects',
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
  deleteObject(spaceId, objectId, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'DELETE',
      url: '/v1/spaces/{space_id}/objects/{object_id}',
      path: {
        'space_id': spaceId,
        'object_id': objectId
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
  getObject(spaceId, objectId, anytypeVersion = '2025-11-08', format = '"md"') {
    return this.httpRequest.request({
      method: 'GET',
      url: '/v1/spaces/{space_id}/objects/{object_id}',
      path: {
        'space_id': spaceId,
        'object_id': objectId
      },
      headers: {
        'Anytype-Version': anytypeVersion
      },
      query: {
        'format': format
      },
      errors: {
        401: `Unauthorized`,
        404: `Resource not found`,
        410: `Resource deleted`,
        500: `Internal server error`
      }
    });
  }
  updateObject(spaceId, objectId, requestBody, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'PATCH',
      url: '/v1/spaces/{space_id}/objects/{object_id}',
      path: {
        'space_id': spaceId,
        'object_id': objectId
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