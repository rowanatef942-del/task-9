

const employees = [
  { id: 1, name: "Ahmed", department: "Sales", salary: 8500, experience: 5, performance: 4.7, isActive: true },
  { id: 2, name: "Fatma", department: "Engineering", salary: 12000, experience: 8, performance: 4.2, isActive: false },
  { id: 3, name: "Omar", department: "IT", salary: 12500, experience: 6, performance: 4.8, isActive: true },
  { id: 4, name: "Hassan", department: "Sales", salary: 9000, experience: 3, performance: 4.1, isActive: true },
  { id: 5, name: "Mostafa", department: "IT", salary: 14000, experience: 8, performance: 4.9, isActive: true },
  { id: 6, name: "Aisha", department: "HR", salary: 7500, experience: 2, performance: 4.6, isActive: false },
  { id: 7, name: "Khaled", department: "Marketing", salary: 10200, experience: 7, performance: 4.6, isActive: true },
  { id: 8, name: "Mona", department: "HR", salary: 8000, experience: 5, performance: 4.5, isActive: true },
];



// اظهار الموظفيين النشيطين فقط بإستخدام filter
// و هنستخرج فقط الموظفيين اللي أداؤهم  

const activeEmployees = employees.filter( employee => employee.isActive === true && employee.performance >= 4.5);
console.log(activeEmployees);





//متوسط الرواتب الموظفين

const totalSalary = activeEmployees.reduce ((sum , employee) => sum + employee.salary ,0);
console.log(totalSalary);
    



// عرض الاسماء و الاقسام و المرتب الجديد زيادة 10 %

const newSalary = activeEmployees.map (employee  => {
    const newSalary = employee.salary * 1.10;
    return {
        name: employee.name,
        department: employee.department,
        newSalary: newSalary,

    };
});

console.log(newSalary);



// ايجاد الموظف الاعلى اداء في الشركة 

const maxPerformance = Math.max(...employees.map (employee => employee.performance));

const topPerformance = employees.find(employee => employee.performance === maxPerformance);

console.log(topPerformance);









