import { Controller, Get, Post as HttpPost, Put, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { PostService } from './post.service';
import { Post, Prisma } from '@prisma/client';

@Controller('posts')
export class PostController {
  constructor(private readonly postService: PostService) {}

  @HttpPost()
  async createPost(@Body() data: Prisma.PostCreateInput): Promise<Post> {
    return this.postService.createPost(data);
  }

  @Get()
  async getPosts(): Promise<Post[]> {
    return this.postService.getPosts();
  }

  @Get(':id')
  async getPostById(@Param('id', ParseIntPipe) id: number): Promise<Post | null> {
    return this.postService.getPostById(id);
  }

  @Put(':id')
  async updatePost(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Prisma.PostUpdateInput,
  ): Promise<Post> {
    return this.postService.updatePost(id, data);
  }

  @Delete(':id')
  async deletePost(@Param('id', ParseIntPipe) id: number): Promise<Post> {
    return this.postService.deletePost(id);
  }
}
