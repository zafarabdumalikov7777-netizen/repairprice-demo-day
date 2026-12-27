const services={screen:['Telefon ekrani',180000,350000],battery:['Batareya',90000,200000],laptop:['Noutbuk servisi',120000,280000],diagnostic:['Diagnostika',40000,80000],keyboard:['Klaviatura',100000,220000],audio:['Audio qurilma',60000,160000]};
const form=document.querySelector('#estimate');
const service=document.querySelector('#service');
const complexity=document.querySelector('#complexity');
const diagnostics=document.querySelector('#diagnostics');
const format=n=>Math.round(n).toLocaleString('uz-UZ');
function calculate(){
 const [name,min,max]=services[service.value];
 const factor=Number(complexity.value), extra=Number(diagnostics.value);
 document.querySelector('#total').textContent=format(min*factor+extra)+' – '+format(max*factor+extra)+' so‘m';
 document.querySelector('#result-name').textContent=name;
}
const initial=new URLSearchParams(location.search).get('service');
if(Object.hasOwn(services,initial))service.value=initial;
form.addEventListener('submit',e=>{e.preventDefault();calculate();});
form.addEventListener('change',calculate);
calculate();
