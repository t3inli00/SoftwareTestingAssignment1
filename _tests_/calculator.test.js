import { divide } from '../src/calculator.js';

/*describe ('add' , () => {
    it('adds two positive numbers', () => {
        expect(add(2,3)).toBe(5);
    });

    it('adds two nagative numbers', () => {
        expect(add(-2,-3)).toBe(-5);
    });

     it('throws when inputs are not numbers', () => {
        expect(() => add("2", 3)).toThrow("add expects two numbers");
    });

}
);*/

describe ('divide' , () => {
    //positive test 1
    it('divide two  numbers', () => {
        expect(divide(2,1)).toBe(2);
    });
    //Nagative 1
    it('throw a range error when dividing by zero', () => {
        expect(() => divide(2,0)).toThrow(RangeError);
    });
    //negative 2, when 1 is not a number
    it('throw a Type error when dividing 2 by a string 1', () => {
        expect(() => divide(2,"1")).toThrow(TypeError);
    });

    //negative 3, when 2 is not a number
    it('throw a Type error when dividing string 2 by numeric 1', () => {
        expect(() => divide("2",1)).toThrow(TypeError);
    });

    //negative 4, when a numeric 2 is NaN
    it('throw a Type error when dividing number is NaN', () => {
        expect(() => divide(NaN,1)).toThrow(TypeError);
    });

}
);