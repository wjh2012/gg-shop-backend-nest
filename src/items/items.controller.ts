import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { ItemsService } from './items.service';
import { CreateItemDto } from './dto/create-item.dto';
import { Item } from './item.entity';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

@ApiTags('items')
@Controller()
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @Get('items')
  @ApiOperation({ summary: 'Get all items' })
  @ApiResponse({ status: 200, description: 'Return all items.' })
  async getItems(): Promise<Item[]> {
    return this.itemsService.getAllItems();
  }

  @Get('items/:id')
  @ApiOperation({ summary: 'Get item by ID' })
  @ApiResponse({ status: 200, description: 'Return item.' })
  @ApiResponse({ status: 404, description: 'Item not found.' })
  async getItem(@Param('id', ParseIntPipe) id: number): Promise<Item> {
    return this.itemsService.getItem(id);
  }

  @Post('admin/items')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Create item (Admin)' })
  @ApiResponse({ status: 201, description: 'Item created.' })
  async createItem(@Body() createItemDto: CreateItemDto): Promise<number> {
    return this.itemsService.createItem(createItemDto);
  }

  @Put('admin/items/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Update item (Admin)' })
  @ApiResponse({ status: 200, description: 'Item updated.' })
  async updateItem(
    @Param('id', ParseIntPipe) id: number,
    @Body() createItemDto: CreateItemDto,
  ): Promise<void> {
    return this.itemsService.updateItem(id, createItemDto);
  }

  @Delete('admin/items/:id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Delete item (Admin)' })
  @ApiResponse({ status: 200, description: 'Item deleted.' })
  async deleteItem(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.itemsService.deleteItem(id);
  }
}
