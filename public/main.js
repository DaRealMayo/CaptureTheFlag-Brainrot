import { worldmap } from '/assets/world.js';
import { hex_to_biome, draw_world,max_biome } from './assets/functions.js';
import { images_char, images_play,images_assets } from './assets/images.js';
import {Player , entityhandler,flag} from './assets/entity.js';

const canvas = document.getElementById('canvas');
const coordinates = document.getElementById('coordinates');
const coordinates2 = document.getElementById('coordinates2');
const win = document.getElementById('win');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const ctx = canvas.getContext('2d');
ctx.fillStyle = 'black';

var tile_size = Math.floor(window.innerHeight / 15)
var width = Math.floor(canvas.width/tile_size); 

const playerlist = []
const entitylist = []
const id = 0;

var name = prompt("Enter your name: ");
var location_x = 0;
var location_y = 0;
while(name == null || name == ''|| name.length > 15) {
    name = prompt("Please enter a valid name (max 15 characters): ");
}
var team = prompt("Enter your team (Red/Blue)")
while(team != 'Red' && team != 'Blue') {
    team = prompt("Please enter a valid team (Red/Blue): ");
}

if(team == 'Red'){
    var location = prompt("Enter starting location (1-8)")
    while(location < 1 || location > 8 || isNaN(location)) {
        location = prompt("Please enter a valid starting location (1-8): ");
    }
}
else if(team == 'Blue'){
    var location = prompt("Enter starting location (9-16)")
    while(location < 9 || location > 16 || isNaN(location)) {
        location = prompt("Please enter a valid starting location (9-16): ");
    }
}

while(location < 1 || location > 16 || isNaN(location)) {
    location = prompt("Please enter a valid starting location (1-16): ");
}
if(true){
if(location == 1){
    location_x = 200
    location_y = 400
}
else if(location == 2){
    location_x = 300
    location_y = 900
}
else if(location == 3){
    location_x = 450
    location_y = 600
}
else if(location == 4){
    location_x = 600
    location_y = 1300
}
else if(location == 5){
    location_x = 700
    location_y = 700
}
else if(location == 6){
    location_x = 800
    location_y = 500
}
else if(location == 7){
    location_x = 850
    location_y = 1000
}  
else if(location == 8){
    location_x = 950
    location_y = 800
}
else if(location == 9){
    location_x = 1100
    location_y = 500
}
else if(location == 10){
    location_x = 1200
    location_y = 300
}
else if(location == 11){
    location_x = 1300
    location_y = 700
}
else if(location == 12){
    location_x = 1400
    location_y = 1100
}
else if(location == 13){
    location_x = 1500
    location_y = 600
}
else if(location == 14){
    location_x = 1600
    location_y = 1000
}
else if(location == 15){
    location_x = 1750
    location_y = 1200
}
else if(location == 16){
    location_x = 1900
    location_y = 800
}} 

var icon = prompt("Enter your icon (1-8): ");
while(icon < 1 || icon > 8 || isNaN(icon)) {
    icon = prompt("Please enter a valid icon (1-8): ");
}


playerlist.push(new Player(ctx,name,team, location_x, location_y, icon-1))

var location1 = Math.floor(Math.random() * 8) + 1;
var location1_x = 0;
var location1_y = 0;
if(true){
if(location1 == 1){
    location1_x = 200
    location1_y = 400
}
else if(location1 == 2){
    location1_x = 300
    location1_y = 900
}
else if(location1 == 3){
    location1_x = 450
    location1_y = 600
}
else if(location1 == 4){
    location1_x = 600
    location1_y = 1300
}
else if(location1 == 5){
    location1_x = 700
    location1_y = 700
}
else if(location == 6){
    location1_x = 800
    location1_y = 500
}
else if(location1 == 7){
    location1_x = 850
    location1_y = 1000
}  
else{
    location1_x = 950
    location1_y = 800
}} 
const redflag = new flag(ctx,location1_x, location1_y, 'Red',images_assets[1]);

var location2 = Math.floor(Math.random() * 8) + 9;
var location2_x = 0;
var location2_y = 0;

if(true){
if(location2 == 9){
    location2_x = 1100
    location2_y = 500
}
else if(location2 == 10){
    location2_x = 1200
    location2_y = 300
}
else if(location2 == 11){
    location2_x = 1300
    location2_y = 700
}
else if(location2 == 12){
    location2_x = 1400
    location2_y = 1100
}
else if(location2 == 13){
    location2_x = 1500
    location2_y = 600
}
else if(location2 == 14){
    location2_x = 1600
    location2_y = 1000
}
else if(location2 == 15){
    location2_x = 1750
    location2_y = 1200
}
else if (location2 == 16){
    location2_x = 1900
    location2_y = 800
}} 

const blueflag = new flag(ctx,location2_x, location2_y, 'Blue',images_assets[2]);




addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    tile_size = Math.floor(window.innerWidth / 15);});
    width = Math.floor(canvas.width/tile_size);

addEventListener('keydown', (event) => {
    if(event.key == 'ArrowUp') {
        playerlist[id].move('up');
    }
    else if(event.key == 'ArrowDown') {
        playerlist[id].move('down');
    }
    else if(event.key == 'ArrowLeft') {
        playerlist[id].move('left');
    }
    else if(event.key ==='ArrowRight') {
        playerlist[id].move('right');
    }
    else if(event.key == " ") {
        playerlist[id].hit(tile_size, playerlist, entitylist);
    }
    // else if(event.key == "w"){
    //     playerlist[id].gbl_x -= 100;
    // }
    // else if(event.key == "s"){
    //     playerlist[id].gbl_x += 100;
    // }
    // else if(event.key == "a"){
    //     playerlist[id].gbl_y -= 100;
    // }
    // else if(event.key == "d"){
    //     playerlist[id].gbl_y += 100;
    // }

});

const victory = ["N/A"];
 function main(){
    if(victory[0] == "N/A"){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    coordinates.innerHTML =  `Team: ${playerlist[id].team}, Name: ${playerlist[id].name}, RedFlag: (${redflag.x}, ${redflag.y}), BlueFlag: (${blueflag.x}, ${blueflag.y})`;
    coordinates2.innerHTML = `Coordinates: (${playerlist[id].x+playerlist[id].gbl_x},${playerlist[id].y+playerlist[id].gbl_y}) Biome:${max_biome(playerlist[id].gbl_x, playerlist[id].gbl_y,width)},  Lvl:${playerlist[id].lvl} Health:${playerlist[id].health}, Exp:${playerlist[id].exp}`;
    win.innerHTML = `Victory: ${victory[0]}`;
    draw_world(ctx,playerlist[id].gbl_x, playerlist[id].gbl_y, width, tile_size);
    entityhandler(ctx,entitylist, playerlist, tile_size,width);
    redflag.update(playerlist,0, tile_size,width);
    blueflag.update(playerlist,0, tile_size,width);
    entitylist.forEach((entity) => {entity.update(tile_size, entitylist, playerlist);});
    playerlist.forEach((player) => {player.update(tile_size,width,redflag,blueflag,victory,win);});}
    if(victory[0] != "N/A"){
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = victory;
        ctx.font = '50px Arial';
        ctx.fillText(`Victory for ${victory[0]}!`, canvas.width, canvas.height);
    }
    requestAnimationFrame(main);}

 main()