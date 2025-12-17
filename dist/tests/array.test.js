describe('Array', function () {
    it('should same with js', () => {
        const names = ['eko', 'budi'];
        const values = [1, 2, 3];
        console.info(names);
        console.info(values);
    });
    it('should support readonly array', () => {
        // Array yang hanya bisa baca tanpa bisa manipulasi arraynya
        const hobbies = ['coding', 'sleeping'];
        console.info(hobbies);
        // hobbies[0]="gaming"
    });
    it('should support tuple', () => {
        const person = [1, 'eko'];
        console.info(person);
    });
});
export {};
//# sourceMappingURL=array.test.js.map