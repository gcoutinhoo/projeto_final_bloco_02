import { IsIn, IsNotEmpty, IsNumber } from "class-validator";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Produto } from "../../produto/entities/produto.entity";


@Entity({name: 'tb_categoria'})
export class Categoria {

    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    @IsNotEmpty({message: "O nome da categoria é obrigatório, ex: Medicamentos, Vitaminas e Suplementos ou Higiene Pessoal!"})
    nome!: string

    @Column()
    @IsNotEmpty({message: "A descrição da categoria é obrigatória!"})
    descricao!: string

    @Column()
    @IsNotEmpty({message: "A imagem da categoria é obrigatória!"})
    imagem!: string

    @Column()
    @IsNumber({}, { message: "O nível de procura deve ser um número!" })
    @IsIn([1, 2, 3], { message: "O nível de procura deve ser 1 (alto), 2 (médio) ou 3 (baixo)!" })
    nivelprocura!: number;

    @OneToMany(() => Produto, (produto) => produto.categoria)
    produto!: Produto[]
}