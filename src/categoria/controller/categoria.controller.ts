import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put } from "@nestjs/common";
import { CategoriaService } from "../service/categoria.service";
import { Categoria } from "../entities/categoria.entity";

@Controller('categoria')
export class CategoriaController {

    constructor(private readonly categoriaService: CategoriaService){}

    @Get() // localhost:4000/categoria
    findAll(): Promise<Categoria[]>{
        return this.categoriaService.findAll();
    }

    @Get('/:id') // localhost:4000/categoria/1
    findOne(@Param("id") id: number): Promise<Categoria> {
        return this.categoriaService.findOne(id);
    }

    @Get('/nome/:nome') // localhost:4000/categoria/nome/medicamentos
    findByName(@Param("nome") nome: string): Promise<Categoria[]>{
        return this.categoriaService.findByName(nome);
    }

    @Post() // localhost:4000/categoria
    @HttpCode(HttpStatus.CREATED)
    create(@Body() categoria: Categoria): Promise<Categoria>{
        return this.categoriaService.create(categoria);
    }

    @Put('/atualizar')
    @HttpCode(HttpStatus.OK) // localhost:4000/categoria/atualizar
    update(@Param("id") id: number,@Body() categoria: Categoria): Promise<Categoria> {
    return this.categoriaService.update(id, categoria);
    }

    @Delete('/:id') // localhost:4000/categoria/1
    @HttpCode(HttpStatus.NO_CONTENT)
    delete(@Param("id") id: number): Promise<{ message: string }>{
        return this.categoriaService.delete(id);
    }
}