import { Body, Controller, Get, Param, ParseIntPipe, Post } from "@nestjs/common";
import { ProductService } from "../services/product.service";
import type { Product } from "@foodzy-be-interfaces/product";

@Controller('products')
export class ProductController {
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
  add(@Body() product: Product.AddRequest) {
    return { message: "Create shell works", product };
  }
}
