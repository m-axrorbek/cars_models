
let elSearch = document.getElementById("search");

let elementsArray = [];
fetch("https://json-api.uz/api/project/fn44-amaliyot/cars")
.then(
    (res)=>{
        return res.json();
    }
).then(
    (res)=>{
        res.data.forEach(el => {
            elementsArray.push(el);
        });
    }
)
.finally(
    (res)=>{
        uiWrite(elementsArray);
    }
)

function searchUiWrite(val) {
    let filteredArray = [];
    elementsArray.filter(el => {
        if(el.name.toLowerCase().includes(val.toLowerCase())) {
            return filteredArray.push(el);
        }
    });
    uiWrite(filteredArray);
};


function uiWrite(arr) {
     elementsArray[3].image="https://di-uploads-pod7.dealerinspire.com/kearnymesahyundai/uploads/2024/10/2025-Hyundai-Elantra.png";
    document.getElementById("container").innerHTML=null;
    arr.forEach((el)=>{
let htmlElements = 
`<div class="card bg-base-100 w-96 lg:w-115 shadow-sm bg-[#f4f4f4] border-1 border-[#0002]">
<figure>
<img
src="${el.image}"
alt="${el.name}" class="bg-[#f1f1f1] h-[285px] w-full border-[#0001] border-b-1" />
</figure>
<div class="card-body">
<h2 class="text-[20px] card-title">
${el.name}
</h2>
<div class="text-[15px]">
<p>Fuel:    <span class="font-[550]">${el.details.fuel}</span></p>
<p>Gearbox: <span class="font-[550]">${el.details.gearbox}</span></p>
<p>Drive:   <span class="font-[550]">${el.drive}</span></p>
<p>Seats:   <span class="font-[550]">${el.details.seats}</span></p>
</div>
<div class="card-actions justify-end">
<div class="badge badge-outline">${el.type}</div>
</div>
</div>
</div>`;
        document.getElementById("container").innerHTML+=htmlElements;
    });
}

function searchUiWrite(val) {
    let filteredArray = []
    elementsArray.filter(el=>{
        if(el.name.toLowerCase().includes(val.toLowerCase())) return filteredArray.push(el);
    });
    uiWrite(filteredArray);
};

elSearch.addEventListener("input",(evt)=>searchUiWrite(evt.target.value));



fetch("https://json-api.uz/api/project/fn44-amaliyot/cars")
  .then(res => res.json())
  .then(res => {
    ui(res.data);
  })
  .catch(() => {
    console.log("xatob bor qara");
  })
  .finally(() => {});
