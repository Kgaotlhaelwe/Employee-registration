// PA0501: MVC model. PA0507: display and edit metadata (annotation equivalent).
const fields = {
 name: {label:'Full name',type:'text',minLength:3,required:true},
 email: {label:'Email address',type:'email',required:true},
 phone: {label:'Phone number',type:'tel',pattern:'[0-9]{10}',required:true},
 age: {label:'Age',type:'number',min:18,max:65,step:1,required:true},
 department: {label:'Department',type:'select',options:['IT','Finance','HR','Operations'],required:true},
 salary: {label:'Monthly salary (R)',type:'number',min:0.01,step:0.01,required:true}
};
const employees=[];
let nextId=1;
// PA0506 / PA0508: server-side validation driven by model metadata.
function validate(input, id) {
 const values={}, errors={};
 for(const [key,rule] of Object.entries(fields)) {
  const value=typeof input[key]==='string'?input[key].trim():'';
  values[key]=value;
  if(rule.required && !value) errors[key]=`${rule.label} is required`;
  else if(rule.minLength && value.length<rule.minLength) errors[key]=`Enter at least ${rule.minLength} characters`;
  else if(rule.type==='email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) errors[key]='Enter a valid email address';
  else if(rule.pattern && !new RegExp(`^(?:${rule.pattern})$`).test(value)) errors[key]='Enter exactly 10 digits';
  else if(rule.options && !rule.options.includes(value)) errors[key]='Choose a valid department';
  else if(rule.type==='number') {
   const n=Number(value);
   if(!Number.isFinite(n)||n<rule.min||(rule.max!==undefined&&n>rule.max)||(rule.step===1&&!Number.isInteger(n))||(key==='salary'&&Math.abs(n*100-Math.round(n*100))>0.000001)) errors[key]='Enter a valid amount within the allowed range';
  }
 }
 // PA0504: business rule — unique employee email.
 if(!errors.email && employees.some(e=>e.id!==id&&e.email.toLowerCase()===values.email.toLowerCase())) errors.email='Email already registered';
 return {values,errors};
}
// PA0504: business logic — annual salary.
function annualSalary(employee){return Number(employee.salary)*12;}
function save(values,id){
 const employee={...values,age:Number(values.age),salary:Number(values.salary),id:id??nextId++};
 if(id===undefined) employees.push(employee); else employees[employees.findIndex(e=>e.id===id)]=employee;
 return employee;
}
module.exports={fields,employees,validate,annualSalary,save};
