import { ArgumentMetadata, Injectable, PipeTransform } from "@nestjs/common";
import { plainToInstance } from "class-transformer";
import { validate, ValidationError } from "class-validator";
import { ValidationException } from "src/exeptions/validation.exeption";



@Injectable()

export class ValidationPipe implements PipeTransform {
    async transform(value: any, metadata: ArgumentMetadata): Promise<any> {
        //@ts-ignore
        const obj = plainToInstance(metadata.metatype, value)
        const errors: ValidationError[] = await validate(obj)

        if (errors.length) {

            let message = errors.map((err) => {
                return `${err.property} - ${Object.values(err.constraints ?? {}).join(', ')}`
            })
            throw new ValidationException(message)
        }
    }
}