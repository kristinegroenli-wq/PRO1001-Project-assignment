
//Javascript for the fhiapi.html//

const baseUrl = 'https://statistikk-data.fhi.no/api/open/v1/msis/Table/733/'; 
//From codesamples https://github.com/folkehelseinstituttet/Fhi.Statistikk.OpenAPI/blob/main/Code_samples/React/fhi-open-api-client/src/api.js
//Deklarerer hvilken tabell som skal brukes

const query = {

  "dimensions": [
    {
      "code": "Agens",
      "filter": "all",
      "values": ["*"
      ]
    },
    {
      "code": "xPrøveåruke",
      "filter": "item",
      "values": [
        ""
      ]
    },
    {
      "code": "Geo",
      "filter": "item",
      "values": [
        "0"
      ]
    },
    {
      "code": "Aldersgruppe",
      "filter": "item",
      "values": [
        "Alle"
      ]
    },
    {
      "code": "MEASURE_TYPE",
      "filter": "item",
      "values": [
        "Antall_positive"
      ]
    }
  ],
  "response": {
    "format": "json-stat2",
    "maxRowCount": 50000
  }
};

const loading = document.getElementById("loadingtext");
const error = document.getElementById("errormessage");



//Checking if the overview element exists, if it does the code will run
if (document.getElementById("overview")) {

  loading.style.display = "block";
  loading.textContent = "Loading chart data"
  error.textContent = "";

// denne gir https://statistikk-data.fhi.no/api/open/v1/msis/Table/733/query', slik som i swagger
fetch(baseUrl + "query", { method: 'GET' })
  .then(response => {if (!response.ok) {
        throw new Error(`Trouble with fetching data! status: ${response.status}`)
      } 
      return response.json();
    })
  .then(data => {
    console.log('apidata:', data);
  const uke = data.dimensions[1].values;
  const sisteVerdi = [...uke].sort().at(-1) //Første forsøk fungerte ikke. Sjekket i dag om uken hadde oppdatert seg, men arrayet returnete ikke
  //ukene i kronologisk rekkefølge. Så kunne ikke bruke opprinnelig logikk. Brukte AI til å hjelpe meg med en string sort. Denne gir en ny sortert array der 
  //jeg gjenbruker litt av koden fra første forsøk. Ser ut som dette fungerer fint.
   //const sisteVerdi = data.dimensions[1].values.at(-1); //.at(-1) henter den siste verdien i arrayet. 
   //Brukte JSON pathfinder for å finne dimensions[1].values for lese array fra json
   
   console.log('Siste uke', sisteVerdi);//vises i consol loggen (f12) at riktig uke er hentet
   query.dimensions[1].values[0] = sisteVerdi; //JSON path finder for å finne ut dimensions[1].values[0]. Legger
   //sisteVerdi som value

//denne gir https://statistikk-data.fhi.no/api/open/v1/msis/Table/733/data' som i swagger
    fetch(baseUrl + "data", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify( query) //Module 6.2 og https://github.com/folkehelseinstituttet/Fhi.Statistikk.OpenAPI/blob/main/Code_samples/React/fhi-open-api-client/src/api.js
        })
        .then(response => {if (!response.ok) {
        throw new Error(`Trouble with fetching data! status: ${response.status}`)
      } 
      return response.json()
     })
        .then(data => {
          loading.textContent = "Creating chart";
          console.log('Rådata', data);
            const maxVerdi = Math.max(...data.value); //Finner max verdien i array https://code.mu/en/javascript/manual/math/Math.max/ 
            //håper å kunne bruke denne i y aksen i grafen
            console.log('MaxVerdi: ', maxVerdi); //for å se hva den returnerer

             Highcharts.chart('overview', {
        chart: { type: 'column' },
        title: { text: 'Number of positive tests per pathogen week '+sisteVerdi},
        xAxis: {
          title: { text: 'Pathogen' },
          categories: data.dimension.Agens.category.index,
          labels: { rotation: -45 }
        },
        yAxis: {
          title: { text: 'Number of positive tests' },
          min: 0,
          max: maxVerdi
        },
        accessibility: { enabled: true },
        series: [{
          name: 'Number of positive tests per pathogen week '+sisteVerdi,
          data: data.value
        }]
      });
    });
    loading.style.display = "none";
  })
  
  
.catch(err => {
  loading.style.display = "none";
  error.textContent = "Failed to fetch data, try again later"
    console.error('Failed to fetch data:', err);
  });
}

//Event listener for form submission
if (document.getElementById("subscriptionform")) {

let form = 
document.getElementById("subscriptionform");

form.addEventListener("submit", function(event){

  let name = document.getElementById("Name").value.trim();
  let email = document.getElementById("Email").value.trim();

  if (name === "") {
    event.preventDefault();
    alert("Name is required")
    return
  }
  
  if (!email.includes ("@")) {
    event.preventDefault();
    alert("Enter a email adress")
    return;
  }
});
}

//Javascript for the diseaseinformation.html//

if (document.getElementById("informationbox")) {

document.getElementById("adenovirus").addEventListener("click", function(){
  document.getElementById("informationbox").innerHTML = 
  `<h2>Adenovirus</h2> 
    <p>A respiratory disease that can cause disease in both humans and animals</p>
    <h3>Symptoms</h3>
    <ul>
      <li>Sore throat</li>
      <li>Fever</li>
      <li>Conjunctivitis</li>
    </ul> 
    <p>Source: NHI,2026</p>
     
    `
   
});

document.getElementById("bordtellapertussis").addEventListener("click", function(){
  document.getElementById("informationbox").textContent = 
  "Bordtella pertussis (also known as whooping cough) is highly contagious and spreads via respiratory droplets. It causes severe cough, and can last 2-3 months or more. The infection is dangerous for small children, and is therefore included in the child vaccination program. Source: FHI,2026  "
});
 

document.getElementById("chlamydiapneumoniae").addEventListener("click", function(){
  document.getElementById("informationbox").textContent = 
  "Chlamydia pneumoniae is a bacterial infection that spreads through respiratory droplets, and often give moderate cold symptoms. But it can develop to more severe infections like myocarditis or meningoencephalitis. Source: FHI,2026  "
});  
 

document.getElementById("influensavirusa").addEventListener("click", function(){
  document.getElementById("informationbox").textContent = 
  "Influensa type A (also known as swine flu) spreads through respiratory droplets. Symptoms include fever, muscle pain, sore throat and headache. Can cause disease in both humans and animals. Source: FHI,2026 "
});

document.getElementById("influensavirusb").addEventListener("click", function(){
  document.getElementById("informationbox").textContent = 
  "Influensa type B spreads through respiratory droplets, and symptoms include fever, muscle pain, sore throat and headache. Source: FHI,2026"
});   

document.getElementById("metapneumovirus").addEventListener("click", function(){
  document.getElementById("informationbox").textContent = 
  "Metapneumovirus is closely related to RS-virus, and spreads through respiratory droplets. Symptoms include fever, cough and runny nose. Can cause severe illness like pneumonia in children and elderly people. Source: FHI,2026"
}); 

document.getElementById("mycoplasma").addEventListener("click", function(){
  document.getElementById("informationbox").textContent = 
  "Mycoplasma pneumoniae spreads through respiratory droplets, and symptoms include long-lasting cough that gets worse in the night. About 3-10% develop pneumonia. Source: FHI,2026"
}); 

document.getElementById("parainfluensavirus").addEventListener("click", function(){
  document.getElementById("informationbox").textContent = 
  "Parainfluensa spreads through respiratory droplets, and symptoms include mild cold symptoms, severe pneumonia and croup in children. Source: FHI,2026"
}); 

document.getElementById("sarscovid").addEventListener("click", function(){
  document.getElementById("informationbox").textContent = 
  "SARS-CoV-2 (covid-19) spreads through respiratory droplets or aerorols in the air. Symptoms can range from nothing to severe ilness. Most commonly runny nose, cough, sore throat, fever and muscle pain. Source: FHI,2026"
}); 

document.getElementById("rhinovirus").addEventListener("click", function(){
  document.getElementById("informationbox").textContent = 
  "Rhinovirus spreads through respiratory droplets or aerorols in the air. Symptoms include common cold symptoms and hoarseness. Usually no or low fever. Source: FHI,2026"
}); 

document.getElementById("rsvirus").addEventListener("click", function(){
  document.getElementById("informationbox").textContent = 
  "RS-virus spreads through respiratory droplets. Upper airway symptoms are common, like cough and fever. In children under 1-2 years RS-virus can give symptoms like rapid breathing and fatigue. Source: FHI,2026"
}); 
}