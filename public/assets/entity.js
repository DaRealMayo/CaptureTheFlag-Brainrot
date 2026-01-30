import { worldmap } from '/assets/world.js';
import { hex_to_biome } from './functions.js';
import { images_char,images_play,images_assets} from './images.js';

export class Player{

    constructor(ctx,name,team, gbl_x, gbl_y, image,){
        this.ctx = ctx; // canvas context
        this.name = name;
        this.team = team; // player team
        this.gbl_x = gbl_x; // global x position on the map
        this.gbl_y = gbl_y; // global y position on the map
        this.x = 0; // x position on the map
        this.y = 0; // y position on the map
        this.target_x = this.x + 1; // target x position for attack
        this.target_y = this.y; // target y position for attack
        this.spawnx = gbl_x; // spawn x position
        this.spawny = gbl_y; // spawn y position
        this.orientation = 'right'; // player orientation
        this.image = images_play[image]; // player image
        this.lvl = 1; // player level
        this.exp = 0; // player experience
        this.health = 25; // player health
        this.max_health = 25; // player max health
        this.attack = 5; // player attack power
        this.isAttacking = false; // player attack state
        this.capturedflag = false; // player captured flag state
        
    }

    draw_player(s) {
        this.ctx.drawImage(this.image, s * this.x,  s * this.y, s, s);
        // health bar
        this.ctx.strokeStyle = 'Black';
        this.ctx.lineWidth = 1;
        this.ctx.strokeRect(s * this.x, s * this.y - 2/3 * s, s, s/3);
        this.ctx.fillStyle = 'Red';
        this.ctx.fillRect(s * this.x, s * this.y - 2/3 * s, s, s/3);
        this.ctx.fillStyle = 'Green';
        this.ctx.fillRect(s * this.x, s * this.y - 2/3 * s, this.health/this.max_health*s, s/3);
        // player name
        this.ctx.fillStyle = this.team;
        this.ctx.font = 'bold 12px Arial';
        this.ctx.fillText(`${this.name} (lvl:${this.lvl})`, s * this.x, s * this.y -2/3 *s,s,s/3);
    }

    addexp(exp){
        this.exp += exp; // add experience to player
        if(this.exp >= 14*Math.pow(1.5,this.lvl)){
            this.lvl++;
            this.level_to_stats(this.lvl); // level up player and update stats
        }
    }

    level_to_stats(lvl){
        this.max_health = 20 + (lvl * 5); // max health increases with level
        this.attack = 2 + (lvl * 3); // attack power increases with level
        this.health = this.max_health; // health is reset to max health
        if(lvl != 1){
            this.exp = 14*Math.pow(1.5,lvl-1)}
        else{
            this.exp = 0;
        }
        }


     move(direction,redflag, blueflag,S){
        switch(direction){
            case 'up':
                this.orientation = 'up';
                this.y -= 1;
                this.target_x = this.x;
                this.target_y = this.y - 1;
                // if(this.capturedflag){
                //     if(this.team == 'Red'){
                //         blueflag.y -= 1;
                //     }
                //     else if(this.team == 'Blue'){
                //         redflag.y -= 1;
                //     }
                // }
                break;
            case 'down':
                this.orientation = 'down';
                this.y += 1;
                this.target_x = this.x;
                this.target_y = this.y + 1;
                // if(this.capturedflag){
                //     if(this.team == 'Red'){
                //         blueflag.y += 1;
                //     }
                //     else if(this.team == 'Blue'){
                //         redflag.y += 1;
                //     }
                // }
                break;
            case 'left':
                this.x -= 1;
                this.orientation = 'left';
                this.target_x = this.x - 1;
                this.target_y = this.y;
                // if(this.capturedflag){
                //     if(this.team == 'Red'){
                //         blueflag.x -= 1;
                //     }
                //     else if(this.team == 'Blue'){
                //         redflag.x -= 1;
                //     }
                // }
                break;
            case 'right':
                this.x += 1;
                this.orientation = 'right';
                this.target_x = this.x + 1;
                this.target_y = this.y;
                // if(this.capturedflag){
                //     if(this.team == 'Red'){
                //         blueflag.x += 1;
                //     }
                //     else if(this.team == 'Blue'){
                //         redflag.x += 1;
                //     }
                // }
                break;
        }
    }

    die(){
        this.gbl_x = this.spawnx;
        this.gbl_y = this.spawny;
        this.x = 0;
        this.y = 0;
        if(this.lvl > 1){
            this.lvl /= 2;
        }
        this.level_to_stats(this.lvl);
        this.capturedflag = false; // reset captured flag state
        this.isAttacking = false; // reset attack state

    }

    regenerate(){
        if(Math.random() < 0.001){
        if(this.health < this.max_health){
            this.health += 0.1 *this.max_health;
            if(this.health > this.max_health){ this.health = this.max_health;}
        }}
    }


    hit(s,play_list,char_list){

        for(let i = 0; i < char_list.length; i++){
            if((char_list[i].x == this.target_x || char_list[i].x+1 == this.target_x) && (char_list[i].y == this.target_y || char_list[i].y + 1 == this.target_y)){
                char_list[i].health -= this.attack;
                if(char_list[i].health <= 0){
                    this.addexp(char_list[i].level * char_list[i].level)
                    char_list.splice(i, 1);} // remove character from list}
                break;
            }
        }

        for(let i = 0; i < play_list.length; i++){
            if(play_list[i].x == this.target_x && play_list[i].y == this.target_y && play_list[i] != this){
                play_list[i].health -= this.attack;
                if(play_list[i].health <= 0){
                    this.addexp(10*play_list[i].lvl * play_list[i].lvl)
                    play_list.die();} // remove player from list
                break;
            }
        }


        //console.log(this.ctx,img, target_x* s, target_y * s, s,);
        //this.ctx.drawImage(img,  target_x * s,  target_y* s, s, s);
        this.isAttacking = true;
        setTimeout(() => {
            this.isAttacking = false;
        }, 100); // reset attack state after 1 second
    }

    update(s,w,redflag,blueflag,v,W){
        //console.log(this.capturedflag)
        this.draw_player(s)
        this.regenerate();
        if(this.isAttacking){
            this.ctx.globalAlpha = 0.4;
            this.ctx.drawImage(images_assets[0], this.target_x * s, this.target_y * s, s, s);
            this.ctx.globalAlpha = 1;
        }
        if(this.x < 0){
            if(this.gbl_x - w >= 0){
                this.gbl_x -= w;
                this.x = w
            }
            else{
                this.x = 0;
            }
        }
        if(this.x > w){
            if(this.gbl_x + w < worldmap.length){
                this.gbl_x += w;
                this.x = 0;
            }
            else{
                this.x = w;
            }
        }
        if(this.y < 0){
            if(this.gbl_y - 15 >= 0){
                this.gbl_y -= 15;
                this.y = 14;
            }
            else{
                this.y = 0;
            }
        }
        if(this.y > 14){
            if(this.gbl_y + 15 < worldmap[0].length){
                this.gbl_y += 15;
                this.y = 0;
            }
            else{
                this.y = 14;
            }
        }
        if(this.team == 'Red'){
            if(this.gbl_x + this.x == blueflag.x && this.gbl_y + this.y == blueflag.y){
                if(!this.capturedflag){
                    this.capturedflag = true;
                }
            }
            if(this.capturedflag && this.gbl_x + this.x == redflag.x && this.gbl_y + this.y == redflag.y){
                v[0] = 'Red';
                W.innerHTML = 'Victory for Red Team!'; // display victory message
            }}
        else if(this.team == 'Blue'){
            if(this.gbl_x + this.x == redflag.x && this.gbl_y + this.y == redflag.y){
                if(!this.capturedflag){
                    this.capturedflag = true;
                }
            }
            if(this.capturedflag && this.gbl_x + this.x == blueflag.x && this.gbl_y + this.y == blueflag.y){
                v[0] = 'Blue';
                W.innerHTML = 'Victory for Blue Team!'; // display victory message
            }
        }
        if(this.capturedflag){
            if(this.team == 'Red'){
                blueflag.x = this.gbl_x + this.x;
                blueflag.y = this.gbl_y + this.y;
            }
            else if(this.team == 'Blue'){
                redflag.x = this.gbl_x + this.x;
                redflag.y = this.gbl_y + this.y;
            }
        }
    }

}

export class Entity{

    constructor(ctx, gbl_x,gbl_y,x, y){
        this.ctx = ctx; // canvas context
        this.gbl_x = gbl_x; // global x position on the map
        this.gbl_y = gbl_y; // global y position on the map
        this.x = x; // x position on the map
        this.y = y; // y position on the map
        this.image = ''; // entity image
        this.name = ''; // entity name
        this.define_entity(gbl_x,gbl_y); // define entity based on global position
        this.level = Math.floor((Math.random() * 10)) + 1; // entity level
        this.health = 30 + (this.level * 10); // entity attack power
        this.max_health = this.health; // entity max health
        this.attack = 1 + (this.level * 2); // entity attack power
    }

    draw_entity(s) {
        this.ctx.drawImage(this.image, s * this.x,  s * this.y, 2*s, 2*s);
        this.ctx.strokeStyle = 'Black';
        this.ctx.lineWidth = 1;
        this.ctx.strokeRect(s * this.x, s * this.y - 2/3 * s, 2*s, s/3);
        this.ctx.fillStyle = 'Red';
        this.ctx.fillRect(s * this.x, s * this.y - 2/3 * s, 2*s, s/3);
        //health bar
        this.ctx.fillStyle = 'Green';
        this.ctx.fillRect(s * this.x, s * this.y - 2/3 * s, this.health/this.max_health*2*s, s/3);
        this.ctx.fillStyle = 'Black';
        this.ctx.font = 'bold 12px Arial';
        this.ctx.fillText(`Lvl:${this.level} ${this.name}`, s * this.x, s * this.y -2/3 *s,2*s,s/3);

    }

    define_entity(gbl_x,gbl_y){
        const biome = hex_to_biome(worldmap[gbl_x][gbl_y]);
        switch(biome){
            case 'Rainforest':
                let a1 = Math.random();
                if(a1 < 0.33){
                    this.image = images_char[0];
                    this.name = 'Capuccino Assassino';
                }
                else if(a1 < 0.66){
                    this.image = images_char[2];
                    this.name = 'Bobrito Bandito';
                }
                else{
                    this.image = images_char[9];
                    this.name = 'Brr Brr Patapim';
                }
                break;
            case 'Savanna':
                let a2 = Math.random();
                if(a2< 0.33){
                    this.image = images_char[4];
                    this.name = 'Burbaloni Lulilolli';
                }  
                else if(a2 < 0.66){
                    this.image = images_char[1];
                    this.name = 'Ballerina Cappucina';
                }
                else{
                    this.image = images_char[10];
                    this.name = 'Tung Tung Tung Sahur';
                }
                break;
            case 'Grassland':
                let a3 = Math.random();
                if(a3 < 0.33){
                    this.image = images_char[1];
                    this.name = 'Ballerina Cappucina';
                }
                else if(a3 < 0.66){
                    this.image = images_char[5];
                    this.name = 'Chimpanzini Bananini';
                }
                else{
                    this.image = images_char[10];
                    this.name = 'Tung Tung Tung Sahur';
                }
                break;
            case 'Desert':
                let a4 = Math.random();
                if(a4 < 0.33){
                    this.image = images_char[3];
                    this.name = 'Frigo Camelo';
                }
                else if(a4 < 0.66){
                    this.image = images_char[8];
                    this.name = 'Lirili Larila';
                }
                else{
                    this.image = images_char[11];
                    this.name = 'La Vaca Saturno Saturnita';
                }
                break;
            case 'Forest':
                let a5 = Math.random();
                if(a5 < 0.33){
                    this.image = images_char[9];
                    this.name = 'Brr Brr Patapim';
                }
                else if(a5 < 0.66){
                    this.image = images_char[5];
                    this.name = 'Chimpanzini Bananini';
                }
                else{
                    this.image = images_char[0];
                    this.name = 'Capuccino Assassino';
                }
                break;
            case 'Taiga':
                let a6 = Math.random();
                if(a6 < 0.33){
                    this.image = images_char[11];
                    this.name = 'La Vaca Saturno Saturnita';
                }
                else if(a6 < 0.66){
                    this.image = images_char[3];
                    this.name = 'Frigo Camelo';
                }
                else{
                    this.image = images_char[8];
                    this.name = 'Lirili Larila';
                }
                break;
            case 'Tundra':
                let a7 = Math.random();
                if(a7 < 0.5){
                    this.image = images_char[12];
                    this.name = 'Tralalero Tralala';
                }
                else{
                    this.image = images_char[13];
                    this.name = 'Trippi Troppi';
                }
                break;
            case 'Ice':
                let a8 = Math.random();
                this.name = 'Trippi Troppi';
                this.name = 'Tralalero Tralala';
                if(a8 < 0.5){
                    this.image = images_char[12];
                    this.name = 'Tralalero Tralala';
                }
                else{
                    this.image = images_char[13];
                    this.name = 'Trippi Troppi';
                }
                break;
            case 'Mountain':
                let a9 = Math.random();
                this.name = 'Bombombini Gusini';
                this.name = 'Bombardiro Crocodilo';
                if(a9 < 0.5){
                    this.image = images_char[6];
                    this.name = 'Bombardiro Crocodilo';
                }
                else{
                    this.image = images_char[7];
                    this.name = 'Bombombini Gusini';
                }
                break;
            case 'Ocean':
                let a10 = Math.random();
                if(a10 < 0.5){
                    this.image = images_char[12];
                    this.name = 'Tralalero Tralala';
                }
                else{
                    this.image = images_char[13];
                    this.name = 'Trippi Troppi';
                }
                break;
            case 'Ocean (M)':
                let a11 = Math.random();
                if(a11 < 0.5){
                    this.image = images_char[13];
                    this.name = 'Trippi Troppi';
                }
                else{
                    this.image = images_char[12];
                    this.name = 'Tralalero Tralala';
                }
                break;
            case 'Ocean (S)':
                let a12 = Math.random();
                if(a12 < 0.5){
                    this.image = images_char[12];
                    this.name = 'Tralalero Tralala';
                }
                else{
                    this.image = images_char[13];
                    this.name = 'Trippi Troppi';
                }
                break;
            case 'Swamp':
                let a13 = Math.random();
                if(a13 < 0.5){
                    this.image = images_char[8];
                    this.name = 'Lirili Larila';
                }
                else{
                    this.image = images_char[3];
                    this.name = 'Frigo Camelo';
                }
                break;
            case 'Lake':
                let a14 = Math.random();
                if(a14 < 0.5){
                    this.image = images_char[12];
                    this.name = 'Tralalero Tralala';
                }
                else{
                    this.image = images_char[13];
                    this.name = 'Trippi Troppi';
                }
                break;
            default:
                this.name = 'Tung Tung Tung Sahur';
                this.image = images_char[10];
                break;
        }
        
    }

    update(s,char_list, player_list,img){
        //move entity randomly
        if(Math.random() < 0.01){ // chance to move
            let direction = Math.floor(Math.random() * 4); // random direction
            switch(direction){
                case 0: // up
                    this.y -= 1;
                    break;
                case 1: // down
                    this.y += 1;
                    break;
                case 2: // left
                    this.x -= 1;
                    break;
                case 3: // right
                    this.x += 1;
                    break;
            }
        }

        this.draw_entity(s)

        //death check
        if(this.health <= 0){
            char_list.splice(char_list.indexOf(this), 1); // remove entity from list 
        }
        //attack check
        for(let i = 0; i < player_list.length; i++){
            if((player_list[i].x -1 <= this.x && player_list[i].x+2 >= this.x) && (player_list[i].y -1 <= this.y && player_list[i].y + 2 >= this.y)){
                if(Math.random() < 0.01){ //chance to attack player
                player_list[i].health -= this.attack;}
                if(player_list[i].health <= 0){
                    player_list[i].die(); // remove player from list
                }
            }
        }
    }
}

export function entityhandler(ctx,entitylist, playerlist, s,w,){
    // entity spawn
    for(let i = 0; i < playerlist.length; i++){
        let count = 0;
        for(let j = 0; j < entitylist.length; j++){
            if(playerlist[i].gbl_x == entitylist[j].gbl_x && playerlist[i].gbl_y == entitylist[j].gbl_y){count++;}
        }
        if(count < 6){
            if(Math.random() < 0.005){ // chance to spawn entity
            entitylist.push(new Entity(ctx,playerlist[i].gbl_x, playerlist[i].gbl_y, Math.floor(Math.random() * w), Math.floor(Math.random() * 15)));
        }}
    }

    //entity despawn
    for(let i = 0; i < entitylist.length; i++){
        let despawn = true;
        for(let j = 0; j < playerlist.length; j++){
            if(entitylist[i].gbl_x == playerlist[j].gbl_x && entitylist[i].gbl_y == playerlist[j].gbl_y){
                despawn = false;
                break;
            }
        }
        if(despawn){
            entitylist.splice(i, 1); // remove entity from list
            i--;
        }
    }
    
}
      
export class flag{
    constructor(ctx, x, y, type,image) {
        this.ctx = ctx; // canvas context
        this.x = x; // global x position on the map
        this.y = y; // global y position on the map
        this.image = image; // flag image
    }

    draw(x,y,s){
        this.ctx.drawImage(this.image, x*s,y*s , s, s);
    }

    update(playlist,play_id,s,w){
        if((playlist[play_id].gbl_x <= this.x && playlist[play_id].gbl_x + w >= this.x) && (playlist[play_id].gbl_y <= this.y && playlist[play_id].gbl_y + 15 >= this.y)){
            this.draw(Math.abs(playlist[play_id].gbl_x - this.x), Math.abs(playlist[play_id].gbl_y - this.y), s);
        }
    }
}

