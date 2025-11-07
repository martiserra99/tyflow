import { tyflow, type Refine } from "tyflow";

interface Person {
  name: string;
  age: number;
  vehicle: Vehicle;
}

type Vehicle = Car | Bike;

interface Car {
  details: {
    type: "car";
    fuel: "electric" | "gas";
    model: string;
    year: number;
  };
  performance: {
    horsepower: number;
    topSpeed: number; // in km/h
  };
}

interface Bike {
  details: {
    type: "bike";
    gear: "fixed" | "multi";
    brand: string;
  };
  specifications: {
    weight: number; // in kg
    frameMaterial: string;
  };
}

type PersonWithCar = Refine<{
  object: Person;
  nested: ["vehicle"];
  filter: ["details", "type"];
  narrow: "car";
}>;

type PersonWithBike = Refine<{
  object: Person;
  nested: ["vehicle"];
  filter: ["details", "type"];
  narrow: "bike";
}>;

interface Tyflow {
  object: Person;
  nested: ["vehicle"];
  filter: ["details", "type"];
  params: [];
  return: string;
}

const dispatch = tyflow<Tyflow>(["vehicle"], ["details", "type"], {
  car(person: PersonWithCar) {
    return `This person drives a ${person.vehicle.details.fuel} car.`;
  },
  bike(person: PersonWithBike) {
    return `This person rides a ${person.vehicle.details.gear} bike.`;
  },
});

function generateMessage(person: Person): string {
  return dispatch(person);
}

const personWithCar: PersonWithCar = {
  name: "John",
  age: 25,
  vehicle: {
    details: {
      type: "car",
      fuel: "gas",
      model: "Toyota Corolla",
      year: 2020,
    },
    performance: {
      horsepower: 132,
      topSpeed: 180,
    },
  },
};

console.log(generateMessage(personWithCar)); // This person drives a gas car.
