import { Body, Controller, Get, Param, ParseIntPipe, Post } from "@nestjs/common";
import { TaxonomyService } from "../services/taxonomy.service";

type AddTaxonomyRequest = {
  name: string;
};

@Controller('taxonomy')
export class TaxonomyController {
  constructor(private readonly taxonomyService: TaxonomyService) {}

  @Get('list')
  list() {
    return this.taxonomyService.list();
  }

  @Get('get/:id')
  get(@Param('id', ParseIntPipe) id: number) {
    return this.taxonomyService.get(id);
  }

  @Post('add')
  add(@Body() product: AddTaxonomyRequest) {
    return { message: "Create shell works", product };
  }
}
