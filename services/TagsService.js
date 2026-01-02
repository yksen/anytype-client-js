export class TagsService {
  constructor(httpRequest) {
    this.httpRequest = httpRequest;
  }
  listTags(spaceId, propertyId, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'GET',
      url: '/v1/spaces/{space_id}/properties/{property_id}/tags',
      path: {
        'space_id': spaceId,
        'property_id': propertyId
      },
      headers: {
        'Anytype-Version': anytypeVersion
      },
      errors: {
        401: `Unauthorized`,
        404: `Property not found`,
        500: `Internal server error`
      }
    });
  }
  createTag(spaceId, propertyId, requestBody, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'POST',
      url: '/v1/spaces/{space_id}/properties/{property_id}/tags',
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
        429: `Rate limit exceeded`,
        500: `Internal server error`
      }
    });
  }
  deleteTag(spaceId, propertyId, tagId, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'DELETE',
      url: '/v1/spaces/{space_id}/properties/{property_id}/tags/{tag_id}',
      path: {
        'space_id': spaceId,
        'property_id': propertyId,
        'tag_id': tagId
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
  getTag(spaceId, propertyId, tagId, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'GET',
      url: '/v1/spaces/{space_id}/properties/{property_id}/tags/{tag_id}',
      path: {
        'space_id': spaceId,
        'property_id': propertyId,
        'tag_id': tagId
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
  updateTag(spaceId, propertyId, tagId, requestBody, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'PATCH',
      url: '/v1/spaces/{space_id}/properties/{property_id}/tags/{tag_id}',
      path: {
        'space_id': spaceId,
        'property_id': propertyId,
        'tag_id': tagId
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