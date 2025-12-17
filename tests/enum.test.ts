import { CustomerType, type Customer } from "../src/enum"

describe('enum',()=>{
    it('should support enum',()=>{
       const customer: Customer = {
           id: 1,
           name: 'eko',
           type: CustomerType.VIP
       }

       console.info(customer);
    })
})