export class TemplatesService {
  constructor(httpRequest) {
    this.httpRequest = httpRequest;
  }
  listTemplates(spaceId, typeId, anytypeVersion = '2025-11-08', offset, limit = 100) {
    return this.httpRequest.request({
      method: 'GET',
      url: '/v1/spaces/{space_id}/types/{type_id}/templates',
      path: {
        'space_id': spaceId,
        'type_id': typeId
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
  getTemplate(spaceId, typeId, templateId, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'GET',
      url: '/v1/spaces/{space_id}/types/{type_id}/templates/{template_id}',
      path: {
        'space_id': spaceId,
        'type_id': typeId,
        'template_id': templateId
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
}