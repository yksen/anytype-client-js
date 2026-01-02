import { BaseHttpRequest } from './BaseHttpRequest.js';
import { request as __request } from './request.js';
export class FetchHttpRequest extends BaseHttpRequest {
  constructor(config) {
    super(config);
  }
  request(options) {
    return __request(this.config, options);
  }
}
