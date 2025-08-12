import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { CommentService } from './comment.service';
import { Comment, Prisma } from '@prisma/client';

@Controller('comments')
export class CommentController {
  constructor(private readonly commentService: CommentService) {}

  @Post()
  async createComment(@Body() data: Prisma.CommentCreateInput): Promise<Comment> {
    return this.commentService.createComment(data);
  }

  @Get()
  async getComments(): Promise<Comment[]> {
    return this.commentService.getComments();
  }

  @Get(':id')
  async getCommentById(@Param('id', ParseIntPipe) id: number): Promise<Comment | null> {
    return this.commentService.getCommentById(id);
  }

  @Put(':id')
  async updateComment(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Prisma.CommentUpdateInput,
  ): Promise<Comment> {
    return this.commentService.updateComment(id, data);
  }

  @Delete(':id')
  async deleteComment(@Param('id', ParseIntPipe) id: number): Promise<Comment> {
    return this.commentService.deleteComment(id);
  }
}

