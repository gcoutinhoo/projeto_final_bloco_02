import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { Produto } from "../entities/produto.entity";
import { ProdutoService } from "../service/produto.service";


@Controller('produto') 
export class ProdutoController {
    constructor(private readonly produtoService: ProdutoService) {}

    @Get() // localhost:4000/produto
    @HttpCode(HttpStatus.OK)
    findAll(): Promise<{ message: string; data: Produto[] }> {
        return this.produtoService.findAll();
    }

    @Get('nome/:nome')
    @HttpCode(HttpStatus.OK)
    findByNome(
        @Param("nome") nome: string ): Promise<{ message: string; data: Produto[] }> {
        return this.produtoService.findAllByTitulo(nome);
    }

    @Get('/:id')
    findById(
        @Param("id", ParseIntPipe) id: number ): Promise<{ message: string; data: Produto }> {
        return this.produtoService.findById(id);
    }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() produto: Produto): Promise<Produto> {
        return this.produtoService.create(produto);
    }

    @Put('/atualizar/:id')
    @HttpCode(HttpStatus.OK)
    update(
        @Param("id", ParseIntPipe) id: number,
        @Body() produto: Produto ): Promise<Produto> {
        produto.id = id;
        return this.produtoService.update(produto);
    }

    @Delete('/:id')
    @HttpCode(HttpStatus.OK)
    delete(
        @Param("id", ParseIntPipe) id: number): Promise<{ message: string }> {
        return this.produtoService.delete(id);
    }
}