let show = document.getElementById('show');
let txtsearch=document.getElementById('txtsearch');
let btnseach= document.getElementById('btnseach');
let btnfav= document.getElementById('btnfav');

let apiKey = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/'; 
let k='XHKSSCDRQSB4CK9YZ94CRQCVW';
// btnfav.addEventListener('click',function(e){
//     e.preventDefault();
//     let city= txtsearch.value;
//     let favCities= localStorage.getItem('favCities') ? JSON.parse(localStorage.getItem('favCities')) : [];
//     if(city!="" && !favCities.includes(city)){
//         favCities.push(city);
//         localStorage.setItem('favCities',JSON.stringify(favCities));
//         alert(`${city} added to favorites`);
//     } else{
//         alert(`${city} is already in favorites or invalid input`);
//     }
// });
btnseach.addEventListener('click',function(e){
    e.preventDefault();
    let city= txtsearch.value;
    let xhr= new XMLHttpRequest();
   
    xhr.open('GET',apiKey+city+'?key='+k,true);
    xhr.onload=function(){
        if(this.status===200 && city!=""&& this.readyState===4){
            let data= JSON.parse(xhr.responseText);
            let output=`
            <h1> ${city} </h1>
            <h2> Weather in ${data.resolvedAddress} </h2>
            <h3> Current Conditions: ${data.currentConditions.conditions} </h3>
            <h3> Temperature: ${data.currentConditions.temp} °F </h3>
            <h3> Humidity: ${data.currentConditions.humidity} % </h3>
            <h3> Wind Speed: ${data.currentConditions.windspeed} mph </h3>
            `;
            show.innerHTML=output;
        }
    };
    xhr.send();
    btnfav.addEventListener('click',function(){
        let favCities= localStorage.getItem('favCities') ? JSON.parse(localStorage.getItem('favCities')) : [];
        if(city!="" && !favCities.includes(city)){
            favCities.push(city);
            localStorage.setItem('favCities',JSON.stringify(favCities));
            alert(`${city} added to favorites`);
        } else{
            alert(`${city} is already in favorites or invalid input`);
        }
    });
});




let favlist= document.getElementById('favlist');
window.onload=function(){
    let favCities=  JSON.parse(localStorage.getItem('favCities')) || [];
    favlist.innerHTML='<h2> Favorite Cities </h2>';
    favCities.forEach(function(city){
        favlist.innerHTML+=`<li><input type="checkbox" value="${city}" class="list">${city}</li>`;
    });
}

let compare= document.getElementById('compare');
let comparebtn= document.getElementById('comparebtn');
comparebtn.addEventListener('click',function(){
    let favCities=  document.querySelectorAll('.list:checked');
    favCities= Array.from(favCities).filter(inp => inp.checked).map(inp => inp.value);
    if(favCities.length<2){
        alert('Add at least two favorite cities to compare');
        return;
    }
    compare.innerHTML='<h2> Comparison of Favorite Cities </h2>';
   
   
    favCities.forEach(function(al){
        let xhr= new XMLHttpRequest();
        xhr.open('GET',apiKey+al+'?key='+k,true);
        xhr.onload=function(){
            if(this.status===200 && this.readyState===4){
                let data= JSON.parse(xhr.responseText);
                compare.innerHTML+=`
                <h3> ${al} </h3>
                <p> Temperature: ${data.currentConditions.temp} °F </p>
                <p> Humidity: ${data.currentConditions.humidity} % </p>
                <p> Wind Speed: ${data.currentConditions.windspeed} mph </p>
                <hr>
                `;
            }
        };
        xhr.send();
    });
});

