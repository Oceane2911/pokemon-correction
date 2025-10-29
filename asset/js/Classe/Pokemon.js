import Atck from "./Atck.js";

// création de l'objet pokemon avec toute les caractéristique le composant 

export default class Pokemon {
  static pokemon = [
  {
    name: 'Majaspic',
    health: 225 ,
    maxHealth:225,
    level: 50,
    atcks:[
     {
       nameAttack:'Giga sangsue' ,
       dommage: 75,
       addPv: 35,
       pp:2,
     },
     {
       nameAttack: 'Lame Feuille',
       dommage: 90,
       addPv: 0,
       pp: 5,
     },
     {
       nameAttack: 'Feuille Magik',
       dommage: 60,
       addPv: 0,
       pp:  10,
     },
     {
       nameAttack: 'Souplesse',
       dommage: 80,
       addPv: 0,
       pp: 10,
     }
    ],
    type: 'Plante',
    weakness:'Feu',
    imgfront: '.asset/img/Majaspic_front.webp',
    imgback: '.asset/img/Majaspicback.webp'
  },
   {
    name: 'Amphinobi',
    health: 216 ,
    maxHealth:216,
    level: 50,
    attacks:[
     {
       nameAttack:'Clonage' ,
       dommage: 80,
       addPv: 0,
       pp:2,
     },
     {
       nameAttack: 'Vibraqua',
       dommage: 60,
       addPv: 0,
       pp: 15,
     },
     {
       nameAttack: 'Tranche-Nuit',
       dommage: 70,
       addPv: 0,
       pp:  5,
     },
     {
       nameAttack: 'Vive Attaque',
       dommage: 70,
       addPv: 0,
       pp: 10,
     }
    ],
    type: 'Plante',
    weakness:'Feu',
    imgfront: '.asset/img/Majaspic_front.webp',
    imgback: '.asset/img/Majaspicback.webp'
  },
  ];

  name;
  atcks = [];

  constructor(dataPokemon) {
    this.name = dataPokemon.name;

    dataPokemon.atcks.forEach((atck) => this.atcks.push(new Atck(atck)));
  }
}
