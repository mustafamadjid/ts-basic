import type { Manager } from "../src/extending-interface";
import type { Seller } from "../src/seller-interface";

describe("Interface", () => {
  it("should support in typescript", () => {
    const seller: Seller = {
      id: 1,
      name: "eko",
      nib: "123",
      npwp: "123",
    };

    console.info(seller);
  });

//   Function Interfaces
  it("should support function interface", () => {
    interface AddFunction {
      (a: number, b: number): number;
    }

    const add: AddFunction = (a: number, b: number): number => a + b;
    console.info(add(1, 2));

    expect(add(1, 2)).toBe(3);
  });


//   Indexable Interface
  it("should support indexable interface", () => {
    interface StringArray {
      [index: number]: string;
    }

    // Object
    interface StringIndex {
      [index: string]: string;
    }
    
    const names: StringArray = ["eko", "budi"];
    console.info(names);
    expect(names[0]).toBe("eko");

    const stringIndex: StringIndex = {
      "person1": "eko",
      "person2": "budi"
    }

    console.info(stringIndex);
    expect(stringIndex.person1).toBe("eko");
  });

//   Extending Interface
  it("should support extending interface", () => {
    

    const manager: Manager = {
      id: 1,
      name: "eko",
      team: "IT",
      numberOfEmployees: 10
    }

    console.info(manager);
    expect(manager.name).toBe("eko");
  });
    
});
