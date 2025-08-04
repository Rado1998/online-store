import { Controller, Get, UseGuards } from '@nestjs/common';
import { ProductsService } from './products.service';
import { AuthGuard } from 'src/guards/auth.guard';
import { AuthUser } from 'src/decorators/auth-user.decorator';

@UseGuards(AuthGuard)
@Controller('products')
export class ProductsController {
  constructor(private productsService: ProductsService) {}

  @Get()
  findAll(@AuthUser() user: any) {
    console.log('controller user', user);
    return this.productsService.findAll();
  }
}
