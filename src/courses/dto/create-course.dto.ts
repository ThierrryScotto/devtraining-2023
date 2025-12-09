import { IsString } from "class-validator"

export class CreateCourseDTO {
    @IsString()
    readonly name: string

    @IsString()
    readonly description: string

    // como ele é um array de string todos os elementos são validados
    @IsString({ each: true }) 
    readonly tags: string[]
}