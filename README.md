# TypeScript – Inheritance & Polymorphism (Day 7)

Implementation of the given class diagrams using TypeScript classes, interfaces,
constructors, `extends`, `implements`, `super()`, method overriding and runtime polymorphism.
No external libraries are used (TypeScript is only the compiler).

## Project structure
```
TypeScript-OOP/
├── inheritance/
│   ├── multilevel.ts      Person -> Student -> GraduateStudent
│   ├── hierarchical.ts    BankAccount -> SavingsAccount, CurrentAccount
│   ├── multiple.ts        SmartPhone (Camera, MusicPlayer), Payment (Printable, Refundable)
│   └── hybrid.ts          University Management System, E-Commerce Application
├── polymorphism/
│   └── method-overriding.ts   Online Payment App, Food Delivery App
├── package.json
├── tsconfig.json
└── README.md
```

## Concepts covered
| File | Concepts |
|------|----------|
| multilevel.ts | `extends`, `super()`, 3-level chain |
| hierarchical.ts | One parent, two children |
| multiple.ts | Interfaces + `implements A, B` (TypeScript classes cannot extend two classes) |
| hybrid.ts | Hierarchical + multilevel + interfaces combined |
| method-overriding.ts | `override`, parent-type reference holding child objects, runtime polymorphism |

## How to run
Requirements: [Node.js](https://nodejs.org) installed.

```bash
npm install          # installs the TypeScript compiler
npm run build        # compiles .ts files into the dist/ folder
```

Run each program with Node.js:
```bash
npm run multilevel
npm run hierarchical
npm run multiple
npm run hybrid
npm run polymorphism
```

Or build and run everything at once:
```bash
npm start
```

Without npm scripts:
```bash
npx tsc
node dist/inheritance/multilevel.js
```
