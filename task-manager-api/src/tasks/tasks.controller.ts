import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TasksService } from './tasks.service';

type AuthedRequest = { user: { userId: string; email: string; role: string } };

@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TasksController {
  constructor(private readonly tasks: TasksService) {}

  @Post()
  create(@Req() req: AuthedRequest, @Body() dto: CreateTaskDto) {
   
    return this.tasks.create(req.user.userId, dto);
  }

 
  @Get('all')
  @UseGuards(RolesGuard)
  @Roles('staff')
  findAll() {
    return this.tasks.findAll();
  }

  @Get('mine')
  findMine(@Req() req: AuthedRequest) {
    return this.tasks.findForUser(req.user.userId);
  }

  @Get(':id')
  findOne(@Req() req: AuthedRequest, @Param('id') id: string) {
    return this.tasks.findOneForUser(id, req.user.userId);
  }

  @Patch(':id')
  update(@Req() req: AuthedRequest, @Param('id') id: string, @Body() dto: UpdateTaskDto) {
    return this.tasks.updateForUser(id, req.user.userId, dto);
  }

  @Delete(':id')
  remove(@Req() req: AuthedRequest, @Param('id') id: string) {
    return this.tasks.removeForUser(id, req.user.userId);
  }
}
