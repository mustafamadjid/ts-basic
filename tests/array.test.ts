describe('Array',function (){
    it('should same with js',()=>{
        const names: string[] = ['eko','budi']
        const values: number[] = [1,2,3] 
        console.info(names);
        console.info(values);
    })
    it('should support readonly array',()=>{
        // Array yang hanya bisa baca tanpa bisa manipulasi arraynya
        const hobbies: ReadonlyArray<string> = ['coding','sleeping']
        console.info(hobbies);

        // hobbies[0]="gaming"
    })

    it('should support tuple', ()=>{
        const person: readonly [number,string] = [1,'eko']
        console.info(person[0]);
        console.info(person[1]);
    })
})

