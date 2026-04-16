import { Module } from "@nestjs/common";
import { Produto } from "./entities/produto.entity";
import { CategoriaModule } from "../categoria/categoria.module";
import { ProdutoController } from "./controller/produto.controller";
import { ProdutoService } from "./service/produto.service";
import { TypeOrmModule } from "@nestjs/typeorm";

@Module({
    imports: [TypeOrmModule.forFeature([Produto]), CategoriaModule],
    controllers: [ProdutoController],
    providers:[ProdutoService],
    exports:[TypeOrmModule]

})
export class ProdutoModule{}