import { Body, Controller, Get, Param, ParseIntPipe, Post } from "@nestjs/common";
import { ProductService } from "../services/product.service";

type AddProductRequest = {
  name: string;
  mrp_price: number;
  sale_price: number;
  description: string;
};

@Controller('taxons')
export class TaxonsController {
  constructor(private readonly productService: ProductService) {}

  @Get('list')
  list() {
    return this.productService.list();
  }

  @Get('get/:id')
  get(@Param('id', ParseIntPipe) id: number) {
    return this.productService.get(id);
  }

  @Post('add')
  add(@Body() product: AddProductRequest) {
    return { message: "Create shell works", product };
  }
}
