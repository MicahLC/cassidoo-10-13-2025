import {expect} from 'chai';
import { csvToList } from '../index.js';

describe("csvToList", function (){
    it("should return a string", function () {
        expect(csvToList('')).to.be.a('string');
    });

    it("should handle the example from the newsletter", () => {
        const csv = 'name,age,city\n"Ryu, Mi-yeong",30,"Seoul"\nZoey,24,"Burbank"';
        const list = csvToList(csv);
        expect(list).to.equal('\n- Ryu, Mi-yeong, age 30, from Seoul\n- Zoey, age 24, from Burbank');
    });
});

