import {sum,cap,backwards,calc,caesarCipher,analyzeArray} from './main.js';

test('1+1=2',()=>{
    expect(sum(1,1)).toBe(2);
})
test('first letter capitalized',()=>{
    expect(cap('test')).toBe('Test') ;
})
test('backwards word',() =>{
    expect(backwards('welcome')).toBe('emoclew') ;
})
test('calculator',() =>{
    
    expect((new calc(1,2)).add()).toBe(3);
    expect((new calc(2,2)).divide()).toBe(1) ;
    expect((new calc(2,1)).subtract()).toBe(1);
    expect((new calc(1,2)).multiply()).toBe(2) ;
})
test('cypher',()=>{
    expect((caesarCipher('Hello World', 3))).toBe('Khoor Zruog');
})
test('arr',()=>{
    expect(analyzeArray([1,8,3,4,2,6])).toBe({
   average: 4,
   min: 1,
   max: 8,
   length: 6
});
})