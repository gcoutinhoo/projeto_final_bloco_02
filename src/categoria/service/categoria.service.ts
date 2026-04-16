import {  Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Categoria } from "../entities/categoria.entity";
import { ILike, Repository } from "typeorm";

@Injectable()
export class CategoriaService {

    constructor(
        @InjectRepository(Categoria)
        private categoriaRepository: Repository<Categoria>
    ){}

    async findAll(): Promise<any[]> {
        let categorias = await this.categoriaRepository.find();

        return categorias.map(categoria => ({
            ...categoria,
            nivelDescricao:
                categoria.nivelprocura === 1 ? "Alto" :
                categoria.nivelprocura === 2 ? "Médio" :
                "Baixo",
            
                relations: ['produtos'],
        }));
    }

    async findOne(id: number): Promise<any>{
        let categoria = await this.categoriaRepository.findOne({
            where: { id }
        });

        if(!categoria){
            throw new NotFoundException("Categoria não encontrada!");
        }

        return {
            ...categoria,
            nivelDescricao:
                categoria.nivelprocura === 1 ? "Alto" :
                categoria.nivelprocura === 2 ? "Médio" :
                "Baixo",
                relations: ['produtos'],
        };
    }

    async findByName(nome: string): Promise<any[]>{
        let categorias = await this.categoriaRepository.find({
            where: {
                nome: ILike(`%${nome}%`)
            }
        });

        if(categorias.length === 0){
            throw new NotFoundException("Categoria não encontrada!");
        }

        return categorias.map(categoria => ({
            ...categoria,
            nivelDescricao:
                categoria.nivelprocura === 1 ? "Alto" :
                categoria.nivelprocura === 2 ? "Médio" :
                "Baixo",
                relations: ['produtos'],
        }));
    }

    async create(categoria: Categoria): Promise<Categoria>{
        return await this.categoriaRepository.save(categoria);
    }

    async update(id: number, categoria: Categoria): Promise<Categoria>{

        const categoriaExistente = await this.findOne(id);

        categoriaExistente.nome = categoria.nome;
        categoriaExistente.descricao = categoria.descricao;
        categoriaExistente.imagem = categoria.imagem;
        categoriaExistente.nivelprocura = categoria.nivelprocura;

        return await this.categoriaRepository.save(categoriaExistente);
    }

    async delete(id: number): Promise<{ message: string; }>{
        const categoria = await this.findOne(id);
        if (!categoria) {
            return { message: 'Categoria não encontrada!' };
        }
        await this.categoriaRepository.remove(categoria);
        return { message: 'Categoria deletada com sucesso!' };
    }

}