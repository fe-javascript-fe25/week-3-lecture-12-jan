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

// Objects

let pokemon = {
    name : 'Pikachu',
    type : 'Electric',
    index : 26,
    isCute : true,
    habitats : [
        'forest', 
        'city'
    ],
    stats : {
        attack : 45,
        defense : 55,
        hp : 70
    },
    hello : undefined,
    test : null,
    sayPika : (value) => {
        console.log('Pika...');
        console.log('...CHUUUUUUUU!');
        console.log(value);
    }
}

console.log(pokemon);
console.log(pokemon.name);
console.log(pokemon.stats);
console.log(pokemon.stats.defense);
console.log(pokemon.habitats[1]);
pokemon.sayPika('Jag väljer DIG!');

pokemon.isDangerous = false;
console.log(pokemon);

delete pokemon.isDangerous;
console.log(pokemon);

for(let prop in pokemon) {
    console.log(prop);
    console.log(pokemon[prop]);
    
}

let pokemonArray = [
    {
        id: 1,
        name: 'Bulbasaur',
        type: [
            { name: 'Grass', color: 'green' },
            { name: 'Poison', color: 'purple' }
        ],
        image: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/001.png',
        stats: {
            hp: 45,
            attack: 49,
            specialAttack: 65,
            defense: 49,
            specialDefense: 65,
            speed: 45,
            total: 318
        }
    },
    {
        id: 2,
        name: 'Ivysaur',
        type: [
            { name: 'Grass', color: 'green' },
            { name: 'Poison', color: 'purple' }
        ],
        image: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/002.png',
        stats: {
            hp: 60,
            attack: 62,
            specialAttack: 80,
            defense: 63,
            specialDefense: 80,
            speed: 60,
            total: 405
        }
    },
    {
        id: 3,
        name: 'Venusaur',
        type: [
            { name: 'Grass', color: 'green' },
            { name: 'Poison', color: 'purple' }
        ],
        image: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/003.png',
        stats: {
            hp: 80,
            attack: 82,
            specialAttack: 100,
            defense: 83,
            specialDefense: 100,
            speed: 80,
            total: 525
        }
    },
    {
        id: 4,
        name: 'Charmander',
        type: [
            { name: 'Fire', color: 'orange' }
        ],
        image: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/004.png',
        stats: {
            hp: 39,
            attack: 52,
            specialAttack: 60,
            defense: 43,
            specialDefense: 50,
            speed: 65,
            total: 309
        }
    },
    {
        id: 5,
        name: 'Charmeleon',
        type: [
            { name: 'Fire', color: 'orange' }
        ],
        image: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/005.png',
        stats: {
            hp: 58,
            attack: 64,
            specialAttack: 80,
            defense: 58,
            specialDefense: 65,
            speed: 80,
            total: 405
        }
    },
    {
        id: 6,
        name: 'Charizard',
        type: [
            { name: 'Fire', color: 'orange' },
            { name: 'Flying', color: 'blue' }
        ],
        image: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/006.png',
        stats: {
            hp: 78,
            attack: 84,
            specialAttack: 109,
            defense: 78,
            specialDefense: 85,
            speed: 100,
            total: 534
        }
    },
    {
        id: 7,
        name: 'Squirtle',
        type: [
            { name: 'Water', color: 'blue' }
        ],
        image: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/007.png',
        stats: {
            hp: 44,
            attack: 48,
            specialAttack: 50,
            defense: 65,
            specialDefense: 64,
            speed: 43,
            total: 314
        }
    },
    {
        id: 8,
        name: 'Wartortle',
        type: [
            { name: 'Water', color: 'blue' }
        ],
        image: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/008.png',
        stats: {
            hp: 59,
            attack: 63,
            specialAttack: 65,
            defense: 80,
            specialDefense: 80,
            speed: 58,
            total: 405
        }
    },
    {
        id: 9,
        name: 'Blastoise',
        type: [
            { name: 'Water', color: 'blue' }
        ],
        image: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/009.png',
        stats: {
            hp: 79,
            attack: 83,
            specialAttack: 85,
            defense: 100,
            specialDefense: 105,
            speed: 78,
            total: 530
        }
    }
];

console.log(pokemonArray);

let highest = 0;
let leader = '';

for(let pokemon of pokemonArray) {
    if(pokemon.stats.specialAttack > highest) {
        highest = pokemon.stats.specialAttack;
        leader = pokemon.name;
    }
}
console.log(`Vinnaren är ${leader} med ${highest} i special attack`);
