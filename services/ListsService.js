export class ListsService {
  constructor(httpRequest) {
    this.httpRequest = httpRequest;
  }
  addListObjects(spaceId, listId, requestBody, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'POST',
      url: '/v1/spaces/{space_id}/lists/{list_id}/objects',
      path: {
        'space_id': spaceId,
        'list_id': listId
      },
      headers: {
        'Anytype-Version': anytypeVersion
      },
      body: requestBody,
      mediaType: 'application/json',
      errors: {
        400: `Bad request`,
        401: `Unauthorized`,
        404: `Not found`,
        429: `Rate limit exceeded`,
        500: `Internal server error`
      }
    });
  }
  removeListObject(spaceId, listId, objectId, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'DELETE',
      url: '/v1/spaces/{space_id}/lists/{list_id}/objects/{object_id}',
      path: {
        'space_id': spaceId,
        'list_id': listId,
        'object_id': objectId
      },
      headers: {
        'Anytype-Version': anytypeVersion
      },
      errors: {
        400: `Bad request`,
        401: `Unauthorized`,
        404: `Not found`,
        429: `Rate limit exceeded`,
        500: `Internal server error`
      }
    });
  }
  getListViews(spaceId, listId, anytypeVersion = '2025-11-08', offset, limit) {
    return this.httpRequest.request({
      method: 'GET',
      url: '/v1/spaces/{space_id}/lists/{list_id}/views',
      path: {
        'space_id': spaceId,
        'list_id': listId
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
        404: `Not found`,
        500: `Internal server error`
      }
    });
  }
  getListObjects(spaceId, listId, viewId, anytypeVersion = '2025-11-08', offset, limit) {
    return this.httpRequest.request({
      method: 'GET',
      url: '/v1/spaces/{space_id}/lists/{list_id}/views/{view_id}/objects',
      path: {
        'space_id': spaceId,
        'list_id': listId,
        'view_id': viewId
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
        404: `Not found`,
        500: `Internal server error`
      }
    });
  }
}