//step 2
class Employee {
    constructor(name,department){
        this.name = name;
        this.department = department;
    }
    
    describe(){
        return `${this.name} works in the ${this.department} department`;
    }
}


//step 3
class Manager extends Employee{
    constructor(name, department, teamSize){
        super(name, department);
        this.teamSize = teamSize;
    }

    describe(){
        return `${super.describe()} They manage a team of ${this.teamSize}`;
    }
}

//step 4
const e1 = new Employee("Eren", "Psychology");
const e2 = new Employee("Mikasa", "Physics");
const m1 = new Manager("Hange", "Chemisty", 5);
const m2 = new Manager("Levi", "Mathematics", 19);

//step 5
class Company {
  constructor() {
    this.employees = []; 
  }

  addEmployee(employee) {
    this.employees.push(employee); 
  }

  listEmployees() {
    this.employees.forEach(emp => {
      console.log(emp.describe());
    });
  }
}

//step 6
const myCompany = new Company();

myCompany.addEmployee(e1);
myCompany.addEmployee(e2);
myCompany.addEmployee(e3);
myCompany.addEmployee(e4);

myCompany.listEmployees();


