    import { Body, Controller, Post ,Get} from "@nestjs/common";
    import  { ShoppingService } from './shopping.service';
    import type { Shopping } from './shopping.interface';
    

    @Controller('shopping')
    export class ShoppingController {
        constructor (private readonly ShoppingService:ShoppingService)
        {}
        @Post ()
        adicionar (@Body() item: Shopping) {
            return this.ShoppingService.adicionar(item);

        }
        @Get ()
        listar() {
            return this.ShoppingService.listar();

        }
    }