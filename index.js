/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

function getNames(NAMES) {
  const randomNameNumber = Math.floor(Math.random() * NAMES.length);

  return NAMES[randomNameNumber];
}

function getOccupation(OCCUPATIONS) {
  const randomOccNumber = Math.floor(Math.random() * OCCUPATIONS.length);

  return OCCUPATIONS[randomOccNumber];
}

function getRate(PRICE_RANGE) {
  const randomRate =
    Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) +
    PRICE_RANGE.min;

  return randomRate;
}

function getFreelancer() {
  const newObject = {
    name: getNames(NAMES),
    occupation: getOccupation(OCCUPATIONS),
    rate: getRate(PRICE_RANGE),
  };

  return newObject;
}

function populateFreelancers() {
  const freelancers = [];
  for (let i = 0; i < NUM_FREELANCERS; i++) {
    freelancers.push(getFreelancer());
  }

  return freelancers;
}

function averageRate() {
  let total = 0;
  for (let i = 0; i < freelancers.length; i++) {
    total += freelancers[i].rate;
  }
  const totalAverage = total / freelancers.length;

  return totalAverage;
}

//State

const freelancers = populateFreelancers();
const calculatedAverageRate = averageRate();

//Components

function getAverageRate() {
  const rate = document.createElement("p");
  rate.classList.add("rate");
  rate.innerHTML = `
    <p>The average rate for the provided freelancers is $${calculatedAverageRate}</p>
  `;

  return rate;
}

function freelancerComp(freelancer) {
  const card = document.createElement("tr");
  card.classList.add("freelancer");
  card.innerHTML = `
    <td>${freelancer.name}</td>
    <td>${freelancer.occupation}</td>
    <td>$${freelancer.rate}</td>
  `;

  return card;
}

function freelancerTableHeader() {
  const card = document.createElement("tr");
  card.classList.add("tableHead");
  card.innerHTML = `
    <th>Name</th>
    <th>Occupation</th>
    <th>Rate</th>
  `;

  return card;
}

function freelancerTable() {
  const cards = document.createElement("table");
  cards.classList.add("container");
  cards.innerHTML = `
  <thead></thead>
  <tbody></tbody>
  `;

  const allFreelancers = freelancers.map(freelancerComp);

  cards.querySelector("thead").replaceChildren(freelancerTableHeader());
  cards.querySelector("tbody").replaceChildren(...allFreelancers);

  return cards;
}

//Render

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Freelancer Forum</h1>
    <avgrate></avgrate>
    <freelancerdata></freelancerdata>
  `;
  $app.querySelector("avgrate").replaceWith(getAverageRate());
  $app.querySelector("freelancerdata").replaceWith(freelancerTable());
}

render();
