let token="";

async function add(){
const form=new FormData();
form.append("title",title.value);
form.append("price",price.value);
form.append("location",location.value);
form.append("image",image.files[0]);

await fetch("/api/listings",{
method:"POST",
headers:{Authorization:token},
body:form
});
load();
}

async function load(){
const res=await fetch("/api/listings");
const data=await res.json();
list.innerHTML=data.map(x=>`
<div>
<h3>${x.title}</h3>
<p>${x.price}</p>
<p>${x.location}</p>
${x.image?`<img src='/uploads/${x.image}' width='120'>`:""}
</div>
`).join("");
}
load();