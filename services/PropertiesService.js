export class PropertiesService {
  constructor(httpRequest) {
    this.httpRequest = httpRequest;
  }
  listProperties(spaceId, anytypeVersion = '2025-11-08', offset, limit = 100) {
    return this.httpRequest.request({
      method: 'GET',
      url: '/v1/spaces/{space_id}/properties',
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
  createProperty(spaceId, requestBody, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'POST',
      url: '/v1/spaces/{space_id}/properties',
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
  deleteProperty(spaceId, propertyId, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'DELETE',
      url: '/v1/spaces/{space_id}/properties/{property_id}',
      path: {
        'space_id': spaceId,
        'property_id': propertyId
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
  getProperty(spaceId, propertyId, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'GET',
      url: '/v1/spaces/{space_id}/properties/{property_id}',
      path: {
        'space_id': spaceId,
        'property_id': propertyId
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
  updateProperty(spaceId, propertyId, requestBody, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'PATCH',
      url: '/v1/spaces/{space_id}/properties/{property_id}',
      path: {
        'space_id': spaceId,
        'property_id': propertyId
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
        404: `Resource not found`,
        410: `Resource deleted`,
        429: `Rate limit exceeded`,
        500: `Internal server error`
      }
    });
  }
}