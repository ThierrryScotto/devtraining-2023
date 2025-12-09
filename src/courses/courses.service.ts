import { Injectable } from '@nestjs/common';
import { Course } from './courses.entity'

@Injectable()
export class CoursesService {
    private courses: Course[] = [
        {
            id: 1,
            name: 'Nest.js',
            description: 'Curso sobre fundamentos do Framework Nest.JS',
            tags: ['node.js', 'nest.js', 'javascript, typescript']
        }
    ]

    findAll(){
        return this.courses
    }

    findOne(id: number){
        return this.courses.find(course => course.id == id)
    }
}
