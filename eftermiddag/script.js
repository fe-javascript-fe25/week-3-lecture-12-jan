console.log(pokemons);

for(let i = 0; i < pokemons.length; i++) {
    // console.log(`${pokemons[i].name}`);
}

for(let pokemon of pokemons) {
    console.log(pokemon.name);
}

// HOF forEach()
pokemons.forEach((pokemon, index) => {
    console.log(`På plats ${index + 1} hittar vi ingen mindre än ${pokemon.name}`); 
});

let pokemonNames = pokemons.map(pokemon => pokemon.name);
console.log(pokemonNames);

let saurPokemons = pokemons.filter(pokemon => pokemon.name.includes('saur'));

console.log(saurPokemons);

let weakPokemons = pokemons.filter(pokemon => pokemon.stats.hp < 50);
let strongPokemons = pokemons.filter(pokemon => pokemon.stats.hp > 100);

console.log(weakPokemons);
console.log(strongPokemons);

pokemonNames.sort();
console.log(pokemonNames);

let numbers = [3, 1, 900, 1000];
numbers.sort();
console.log(numbers);

numbers.sort((a, b) => a - b);
console.log(numbers);

let users = [
    {
        username : 'jesper',
        password : 'hejsan'
    },
    {
        username : 'stefan',
        password : 'tjoho'
    }
];

let usernameInput = 'Jesper';

if(users.some(user => user.username === usernameInput)) {
    console.log('User logged in successfully');
} else {
    console.log('App app app');
}

// let newPokemons = [
//     {
//         name : 'Turtwig' 
//     },
//     {
//         name : 'Fuecocco'
//     }
// ]

// let pokemonsTemp = pokemons;
// console.log(pokemonsTemp);


// pokemons.push(...newPokemons);
// console.log(pokemons);

// pokemons.splice(100, 0, ...newPokemons);

let trainers = [
    {
        name : 'Jesper',
        age : 34,
        address : {
            street : 'Anjalagatan',
            city : 'Grums'
        },
        catchPhrase : (pokemon) => {
            return `${pokemon.name}, jag väljer dig!`
        }
    },
    {
        name : 'Ash Ketchum',
        age : 10,
        address : {
            street : 'Main Street',
            city : 'Pallett Town'
        },
        catchPhrase : (pokemon) => {
            return `${pokemon.name}, jag väljer dig!`
        }
    },
    {
        name : 'Super Mario',
        age : 45,
        address : {
            street : 'Mushroom Strees',
            city : 'Mushroom Kingdom'
        },
        catchPhrase : (pokemon) => {
            return `${pokemon.name}, jag väljer dig!`
        }
    }
];

console.log(trainers);

for(let trainer of trainers) {
    trainer.pokemons = [];
    for(let i = 0; i < 6; i++) {
        let random = Math.floor(Math.random() * pokemons.length)
        trainer.pokemons.push(pokemons[random]);
    }
}
console.log(trainers);


let activeTrainer = trainers[Math.floor(Math.random() * trainers.length)];

console.log(activeTrainer);

console.log(`Èn dag när den ${activeTrainer.age}-årige pokemontränaren ${activeTrainer.name} var ute och spatserade i skogen tillammans med sina pokemons träffade han på en annan tränare. Omedelbart gjorde de sig redo för strid! ${activeTrainer.name} ropade högt: ${activeTrainer.catchPhrase(activeTrainer.pokemons[Math.floor(Math.random() * activeTrainer.pokemons.length)])}, och den andra tränaren svarade med att skicka ut sin egen pokemon. Efter att ha mosat sin motståndare så sa ${activeTrainer.name}: "jag skall bli världens störste pokemonmästare", innan han fortsatte sin resa genom ${activeTrainer.address.city}, för att ta sig fram till sin slutdestination ${activeTrainer.address.street}. Slut.`);