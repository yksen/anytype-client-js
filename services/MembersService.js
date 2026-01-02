export class MembersService {
  constructor(httpRequest) {
    this.httpRequest = httpRequest;
  }
  listMembers(spaceId, anytypeVersion = '2025-11-08', offset, limit = 100) {
    return this.httpRequest.request({
      method: 'GET',
      url: '/v1/spaces/{space_id}/members',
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
  getMember(spaceId, memberId, anytypeVersion = '2025-11-08') {
    return this.httpRequest.request({
      method: 'GET',
      url: '/v1/spaces/{space_id}/members/{member_id}',
      path: {
        'space_id': spaceId,
        'member_id': memberId
      },
      headers: {
        'Anytype-Version': anytypeVersion
      },
      errors: {
        401: `Unauthorized`,
        404: `Member not found`,
        500: `Internal server error`
      }
    });
  }
}