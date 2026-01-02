import { FetchHttpRequest } from './core/FetchHttpRequest.js';
import { AuthService } from './services/AuthService.js';
import { ListsService } from './services/ListsService.js';
import { MembersService } from './services/MembersService.js';
import { ObjectsService } from './services/ObjectsService.js';
import { PropertiesService } from './services/PropertiesService.js';
import { SearchService } from './services/SearchService.js';
import { SpacesService } from './services/SpacesService.js';
import { TagsService } from './services/TagsService.js';
import { TemplatesService } from './services/TemplatesService.js';
import { TypesService } from './services/TypesService.js';
export class AnytypeClient {
  constructor(config, HttpRequest = FetchHttpRequest) {
    this.request = new HttpRequest({
      BASE: config?.BASE ?? 'http://127.0.0.1:31009',
      VERSION: config?.VERSION ?? '2025-11-08',
      WITH_CREDENTIALS: config?.WITH_CREDENTIALS ?? false,
      CREDENTIALS: config?.CREDENTIALS ?? 'include',
      TOKEN: config?.TOKEN,
      USERNAME: config?.USERNAME,
      PASSWORD: config?.PASSWORD,
      HEADERS: config?.HEADERS,
      ENCODE_PATH: config?.ENCODE_PATH
    });
    this.auth = new AuthService(this.request);
    this.lists = new ListsService(this.request);
    this.members = new MembersService(this.request);
    this.objects = new ObjectsService(this.request);
    this.properties = new PropertiesService(this.request);
    this.search = new SearchService(this.request);
    this.spaces = new SpacesService(this.request);
    this.tags = new TagsService(this.request);
    this.templates = new TemplatesService(this.request);
    this.types = new TypesService(this.request);
  }
}
