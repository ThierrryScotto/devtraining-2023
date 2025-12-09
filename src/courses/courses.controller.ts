import { Controller, Get, Post, Param, Put, Body, HttpCode, Res, Delete, HttpStatus, ParseIntPipe, HttpException } from '@nestjs/common';
import { CoursesService } from './courses.service'

@Controller('courses')
export class CoursesController {
    constructor(private readonly courseService: CoursesService){}

    @Get()
    findAll(@Res() response) {
        const course = response.json(this.courseService.findAll())

    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        const course = this.courseService.findOne(id);
        
        if (!course) {
            throw new HttpException("Id not found", HttpStatus.NOT_FOUND);
        }

        return course
    }

    @Post('')
    create(@Body() body) {
        return `Course name = ${body.name}`
    }

    @Put(':id')
    edit(@Param('id') id: ParseIntPipe, @Body() body) {
        console.log(body)
        return `${id} updated`
    }

    @HttpCode(HttpStatus.NO_CONTENT)
    @Delete(':id')
    remove(@Param('id') id: ParseIntPipe){
        return "deleted"
    }
}
