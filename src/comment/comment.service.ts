import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Comment, Prisma } from '@prisma/client';

@Injectable()
export class CommentService {
  constructor(private prisma: PrismaService) {}

  async createComment(data: Prisma.CommentCreateInput): Promise<Comment> {
    return this.prisma.comment.create({ data });
  }

  async getComments(): Promise<Comment[]> {
    return this.prisma.comment.findMany({ include: { author: true, post: true } });
  }

  async getCommentById(id: number): Promise<Comment | null> {
    return this.prisma.comment.findUnique({
      where: { id },
      include: { author: true, post: true },
    });
  }

  async updateComment(id: number, data: Prisma.CommentUpdateInput): Promise<Comment> {
    return this.prisma.comment.update({
      where: { id },
      data,
    });
  }

  async deleteComment(id: number): Promise<Comment> {
    return this.prisma.comment.delete({ where: { id } });
  }
}
