import { Injectable } from "@nestjs/common";
import{Shopping}from './shopping.interface';


@Injectable()
export class ShoppingService {
    private itens : Shopping[]=[];
    adicionar (item:Shopping) {
        this.itens.push(item);
        return item;
    }
    listar(){
        return this.itens;
    }
}