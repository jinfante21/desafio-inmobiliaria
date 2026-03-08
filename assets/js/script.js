// PROPIEDADES EN VENTA

const propiedadesVenta = [

{
nombre:"Apartamento de lujo en zona exclusiva",
src:"https://fotos.perfil.com/2018/09/21/trim/950/534/nueva-york-09212018-366965.jpg",
descripcion:"Este apartamento de lujo está ubicado en una exclusiva zona residencial",
ubicacion:"123 Luxury Lane, Prestige Suburb",
habitaciones:4,
banos:4,
costo:5000,
smoke:false,
pets:false
},

{
nombre:"Apartamento acogedor en la montaña",
src:"https://cdn.bioguia.com/embed/3d0fb0142790e6b90664042cbafcb1581427139/furgoneta.jpg",
descripcion:"Apartamento con hermosa vista a la montaña",
ubicacion:"789 Mountain Road",
habitaciones:2,
banos:1,
costo:1200,
smoke:true,
pets:true
},

{
nombre:"Penthouse de lujo con terraza",
src:"https://resizer.glanacion.com/resizer/fhK-tSVag_8UGJjPMgWrspslPoU=/768x0/filters:quality(80)/cloudfront-us-east-1.images.arcpublishing.com/lanacionar/CUXVMXQE4JD5XIXX4X3PDZAVMY.jpg",
descripcion:"Penthouse con terraza panorámica",
ubicacion:"567 Skyline Avenue",
habitaciones:3,
banos:3,
costo:4500,
smoke:false,
pets:true
},

{
nombre:"Casa moderna",
src:"https://images.unsplash.com/photo-1572120360610-d971b9d7767c",
descripcion:"Casa moderna en barrio residencial",
ubicacion:"456 Modern Street",
habitaciones:5,
banos:4,
costo:6000,
smoke:true,
pets:true
}

]

// PROPIEDADES EN ALQUILER

const propiedadesAlquiler=[

{
nombre:"Apartamento en el centro de la ciudad",
src:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
descripcion:"Apartamento de 2 habitaciones en el centro",
ubicacion:"123 Main Street",
habitaciones:2,
banos:2,
costo:2000,
smoke:false,
pets:true
},

{
nombre:"Apartamento luminoso con vista al mar",
src:"https://images.unsplash.com/photo-1669071192880-0a94316e6e09",
descripcion:"Hermoso apartamento con vista al mar",
ubicacion:"456 Ocean Avenue",
habitaciones:3,
banos:3,
costo:2500,
smoke:true,
pets:true
},

{
nombre:"Condominio moderno",
src:"https://images.unsplash.com/photo-1567496898669-ee935f5f647a",
descripcion:"Condominio moderno en zona residencial",
ubicacion:"123 Main Street",
habitaciones:2,
banos:2,
costo:2200,
smoke:false,
pets:false
},

{
nombre:"Loft moderno",
src:"https://images.unsplash.com/photo-1505691723518-36a5ac3be353",
descripcion:"Loft moderno minimalista",
ubicacion:"789 Loft Street",
habitaciones:1,
banos:1,
costo:1800,
smoke:true,
pets:false
}

]


function render(lista,contenedor,limite=lista.length){

let html=""

for(let i=0;i<limite;i++){

let p=lista[i]

let smoke=p.smoke
? `<p class="text-success">Permitido fumar</p>`
: `<p class="text-danger">No se permite fumar</p>`

let pets=p.pets
? `<p class="text-success">Mascotas permitidas</p>`
: `<p class="text-danger">No se permiten mascotas</p>`

html+=`

<div class="col-md-4 mb-4">

<div class="card">

<img src="${p.src}" class="card-img-top">

<div class="card-body">

<h5>${p.nombre}</h5>

<p>${p.descripcion}</p>

<p>${p.ubicacion}</p>

<p>${p.habitaciones} Habitaciones | ${p.banos} Baños</p>

<p>$ ${p.costo}</p>

${smoke}
${pets}

</div>

</div>

</div>
`
}

contenedor.innerHTML=html

}

const venta=document.querySelector("#venta")
const alquiler=document.querySelector("#alquiler")

if(venta){render(propiedadesVenta,venta,3)}
if(alquiler){render(propiedadesAlquiler,alquiler,3)}