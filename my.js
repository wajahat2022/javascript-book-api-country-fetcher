function getCountryData(country) {



// fetch json placeholder todos
fetch('https://jsonplaceholder.typicode.com/todos')


const btn =  document.querySelector('.btn-country');
const countiesContainer = document.querySelector('.countries');

//////////////

const request = new XMLHttpRequest(); 
request.open('GET' , `https://restcountries.com/v3.1/name/${country}`);
request.send(); 
console.log('working');
request.addEventListener('load', function(){
  const [data] = JSON.parse(this.responseText);
  console.log(data);

  const languages = Object.values(data.languages).join(', ');
  console.log('this is languages'); 
  console.log((Object.values(data.languages)).join(', '));
  const currencies = Object.values(data.currencies)[0].name;

  const html = `
  <article class="country">
    <img class="country__img" src="${data.flags.png}" />
    <div class="country__data">
      <h3 class="country__name">${data.name.common}</h3>
      <h4 class="country__region">${data.region}</h4>
      <p class="country__row"><span>👫</span>${(
        +data.population / 1_000_000
      ).toFixed(1)}M people</p>
      <p class="country__row"><span>🗣️</span>${languages}</p>
      <p class="country__row"><span>💰</span>${currencies}</p>
    </div>
  </article>
  `; 
  countiesContainer.insertAdjacentHTML('beforeend', html);
  countiesContainer.style.opacity = 1;
});

}

getCountryData('portugal');
getCountryData('usa'); 
getCountryData('germany'); 
getCountryData('pakistan');
getCountryData('india'); 
getCountryData('canada');
