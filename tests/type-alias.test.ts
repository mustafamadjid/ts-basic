import type { Category, Product, User } from "../src/type-alias"

describe('Type Allias', function (){
    it('should support type alias', function () {
        const category: Category = {
            id: 1,
            name: 'Laptop'
        }

        const product: Product = {
            id: 1,
            name: 'Asus',
            price: 100000,
            category
        }

        const user: User = {
            id: 1,
            name: 'eko'
        }
        console.info(user);
        console.info(product);

    })
})