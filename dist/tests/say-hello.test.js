import { sayHello } from "../src/say-hello";
describe('sayHello', () => {
    it('should return hello eko', () => {
        const name = 'eko';
        expect(sayHello(name)).toBe('Hello eko');
    });
});
//# sourceMappingURL=say-hello.test.js.map