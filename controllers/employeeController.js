const model=require('../models/employee');
exports.index=(req,res)=>res.render('index',{employees:model.employees,annualSalary:model.annualSalary});
// PA0502 / PA0505: display registration and edit forms.
function form(res,values={},errors={},id, status=200){return res.status(status).render('form',{fields:model.fields,values,errors,id});}
exports.create=(req,res)=>form(res);
exports.edit=(req,res)=>{const e=model.employees.find(e=>e.id===Number(req.params.id));return e?form(res,e,{},e.id):res.sendStatus(404);};
// PA0503 / PA0506: validate submissions before saving.
function submit(req,res,id){const {values,errors}=model.validate(req.body,id);if(Object.keys(errors).length)return form(res,values,errors,id,422);model.save(values,id);res.redirect('/employees');}
exports.store=(req,res)=>submit(req,res);
exports.update=(req,res)=>{const id=Number(req.params.id);if(!model.employees.some(e=>e.id===id))return res.sendStatus(404);return submit(req,res,id);};
