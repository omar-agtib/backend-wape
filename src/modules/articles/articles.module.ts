import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectArticle } from 'src/entities/project-article.entity';
import { ArticlesService } from './articles.service';

@Module({
  imports: [TypeOrmModule.forFeature([ProjectArticle])],
  providers: [ArticlesService],
  exports: [ArticlesService],
})
export class ArticlesModule {}
