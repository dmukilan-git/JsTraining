class EmployeeData 
{
    EmpId;
    EmpName;

    constructor(EmpId, EmpName)
    {
        this.EmpId = EmpId;
        this.EmpName = EmpName;
    }

    getdata()
    {
        console.log("Employee Id: " + this.EmpId);
        console.log("Employee Name: " + this.EmpName);
    }

}

let emp1 = new EmployeeData(1001, "Mukilan");
emp1.getdata(); 


let priceData = ['$10.99', '$20.99', '$30.99', '$400.99', '$500.99'];
console.log("Price Data: " + priceData);

priceData = priceData.map((price) => parseFloat(price.replace('$', '')));
console.log("Price Data after removing $ sign: " + priceData);
