console.log('Tjenis');

let pokemons = ['Pikachu', 'Bulbasaur', 'Charmander', 'Squirtle', 'Turtwig'];
console.log(pokemons);

// Returnerar längden på en array
console.log(pokemons.length);

// Kontrollera om någonting är en array
console.log(Array.isArray(pokemons));
console.log(Array.isArray('Jesper'));

// Lägg till ett element sist i en array
pokemons.push('Mewtwo');
console.log(pokemons);

// Ta bort det sista elementet i en array
pokemons.pop();
console.log(pokemons);

// Lägg till ett element först i en array
pokemons.unshift('Caterpie');
console.log(pokemons);

// Ta bort ett element först i en array
pokemons.shift();
console.log(pokemons);

// Ta reda på vilken plats ett element finns på i en array
// Returnerar index, alt. -1 om elementet inte finns
let i = pokemons.indexOf('Bulbasaur');
console.log(i);

// Indexera element från en array innebär att vi plockar fram det
console.log(pokemons[1]);
console.log(pokemons[i]);
console.log(pokemons[pokemons.length - 1]);

// Plocka ut en del av en array
let pokemonSlice = pokemons.slice(1, 3);
console.log(pokemonSlice);
console.log(pokemons);

// Plocka bort en del av en array
let pokemonSplice = pokemons.splice(1, 2);
console.log(pokemons);
console.log(pokemonSplice);

// Loopar

// Vanlig for-loop
for(let i = 0; i < pokemons.length; i++) {
    console.log(`${pokemons[i]} finns på plats ${i}`);
}

// for..of-loop
for(let pokemon of pokemons) {
    console.log(pokemon);
}

// forEach-loop // Higher Order Function
pokemons.forEach((pokemon, index) => {
    console.log(`${pokemon} hittas på index ${index}`);
});

pokemons.forEach((pokemon, index) => console.log(`${pokemon} hittas på index ${index}`));

const test = () => {

}












