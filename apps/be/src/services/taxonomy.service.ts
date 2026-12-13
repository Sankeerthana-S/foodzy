import { Injectable } from "@nestjs/common";

@Injectable()
export class TaxonomyService {
  list(): { message: string } {
    return { message: "List shell works" };
  }

  get(id: number): { message: string } {
    return { message: "Get shell works" };
  }
}
