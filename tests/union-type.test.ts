describe('Union type', ()=>{
    it('should support union type', ()=>{
        // Tipe data bisa berbeda di dalam satu variabel
        let name: string | number = 'eko'
        console.info(name);

        name = 100
        console.info(name);
    })

    it('should support typeof operator', ()=>{
        function process(value: number | string | boolean) {
            if(typeof value === 'string') {
                return value.toUpperCase();
            }else if(typeof value === 'number') {
                return value + 2;
            }else {
                return !value;
            }
        }
        expect(process('eko')).toBe('EKO')
        expect(process(100)).toBe(102)
        expect(process(true)).toBe(false)
        
    })
})