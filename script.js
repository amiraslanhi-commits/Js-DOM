const heartDiv = document.querySelector('.heart');

const img = heartDiv.parentElement.querySelector('img'); 
const cardContent = heartDiv.parentElement.nextElementSibling; 

const cardData = {
  title: cardContent.querySelector('.cardTitle').textContent,
  description: cardContent.querySelector('.cardText').textContent,
  price: cardContent.querySelector('.cardPrice').textContent,
  image: img.src
};

console.log("Elementlər üzərindən:", cardData);


const heartDiv2 = document.querySelector('.heart');


const card = heartDiv2.closest('.card');

const cardData2 = {
  title: card.querySelector('.cardTitle').textContent,
  description: card.querySelector('.cardText').textContent,
  price: card.querySelector('.cardPrice').textContent,
  image: card.querySelector('img').src
};

console.log("closest istifadə edərək:", cardData2);