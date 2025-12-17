describe('optional', () => {
    it('should support null and undefined', () => {
        function sayHello(name?: string | null){
            if(name){
                console.info(`Hello ${name}`);
            }else{
                console.info('Hello');
            }
        }

        sayHello('eko');
        
        const name: string | undefined = undefined
        sayHello(name);
    })
})