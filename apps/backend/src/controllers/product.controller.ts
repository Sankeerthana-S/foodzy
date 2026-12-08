import { Controller, Get, Param, ParseIntPipe } from "@nestjs/common";
import { ProductService } from "../services/product.service";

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
}
