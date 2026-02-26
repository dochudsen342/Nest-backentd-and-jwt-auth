import { Body, Controller, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { CreatePostDto } from "./dto/create-post.dto";
import { PostsService } from "./posts.service";
import { FileInterceptor } from "@nestjs/platform-express";

@Controller('posts')
export class PostsController {

    constructor(private postService: PostsService) { }

    @Post()
    @UseInterceptors(FileInterceptor("file", {
        dest: './uploads'
    }))
    createPost(@Body() dto: CreatePostDto,
        @UploadedFile() file) {
        if (!file) {
            throw new Error('No file') //заменить логигу
        }

        console.log('file:', file)
        return {
            message: 'File Upload successfull'
        }
    }

}
