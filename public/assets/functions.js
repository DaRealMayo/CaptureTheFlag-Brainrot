import { worldmap } from '/assets/world.js';

//converts hex color to biome name
export function hex_to_biome(hex){
  // Convert HEX to RGB
  const r = (hex >> 16) & 0xFF;
  const g = (hex >> 8) & 0xFF;
  const b = hex & 0xFF;

  // RGB → XYZ
  const [rn, gn, bn] = [r, g, b].map(v => {
    v /= 255;
    return v > 0.04045 ? Math.pow((v + 0.055) / 1.055, 2.4) : v / 12.92;
  });

  const x = (rn * 0.4124 + gn * 0.3576 + bn * 0.1805) * 100;
  const y = (rn * 0.2126 + gn * 0.7152 + bn * 0.0722) * 100;
  const z = (rn * 0.0193 + gn * 0.1192 + bn * 0.9505) * 100;

  // XYZ → LAB
  const ref = { x: 95.047, y: 100.0, z: 108.883 };
  const fx = x / ref.x > 0.008856 ? Math.cbrt(x / ref.x) : (7.787 * x / ref.x) + 16 / 116;
  const fy = y / ref.y > 0.008856 ? Math.cbrt(y / ref.y) : (7.787 * y / ref.y) + 16 / 116;
  const fz = z / ref.z > 0.008856 ? Math.cbrt(z / ref.z) : (7.787 * z / ref.z) + 16 / 116;

  const lab = {
    l: (116 * fy) - 16,
    a: 500 * (fx - fy),
    b: 200 * (fy - fz)
  };

  // Define LAB biome centroids (previously given, tweak as needed)
  const biomeCentroids = {
    "Grasslands": { l: 50, a: -30, b: 30 },
    "Savanna": { l: 70, a: -10, b: 50 },
    "Rainforest": { l: 80, a: -15, b: 40 },
    "Desert": { l: 90, a: 5, b: 40 },
    "Forest": { l: 60, a: -20, b: 20 },
    "Taiga": { l: 40, a: -10, b: 10 },
    "Tundra": { l: 85, a: 0, b: 5 },
    "Ice": { l: 95, a: 0, b: 0 },
    "Mountain": { l: 55, a: 0, b: 0 },
    "Ocean": { l: 20, a: -5, b: -30 },
    "Ocean (M)": { l: 35, a: -5, b: -25 },
    "Ocean (S)": { l: 60, a: -10, b: -15 },
    "Swamp": { l: 65, a: -5, b: -10 },
    "Lake": { l: 40, a: -5, b: -20 },
    //"oof idk": { l: 60, a: 0, b: 0 }
  };

  // Find closest biome by Euclidean distance
  let closestBiome = null;
  let minDist = Infinity;
  for (const [biome, centroid] of Object.entries(biomeCentroids)) {
    const d = Math.sqrt(
      Math.pow(lab.l - centroid.l, 2) +
      Math.pow(lab.a - centroid.a, 2) +
      Math.pow(lab.b - centroid.b, 2)
    );
    if (d < minDist) {
      minDist = d;
      closestBiome = biome;
    }
  }

  return closestBiome;
}


export function max_biome(x,y,w){
    var biome = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
    for(let i = 0; i < w; i++){
        for(let j = 0; j < 15; j++){
            try{
            if(hex_to_biome(worldmap[x+i][y+j]) == 'Rainforest'){biome[0]++;}
            else if(hex_to_biome(worldmap[x+i][y+j]) == 'Savanna'){biome[1]++;}
            else if(hex_to_biome(worldmap[x+i][y+j]) == 'Grassland'){biome[2]++;}
            else if(hex_to_biome(worldmap[x+i][y+j]) == 'Desert'){biome[3]++;}
            else if(hex_to_biome(worldmap[x+i][y+j]) == 'Forest'){biome[4]++;}
            else if(hex_to_biome(worldmap[x+i][y+j]) == 'Taiga'){biome[5]++;}
            else if(hex_to_biome(worldmap[x+i][y+j]) == 'Tundra'){biome[6]++;}
            else if(hex_to_biome(worldmap[x+i][y+j]) == 'Ice'){biome[7]++;}
            else if(hex_to_biome(worldmap[x+i][y+j]) == 'Mountain'){biome[8]++;}
            else if(hex_to_biome(worldmap[x+i][y+j]) == 'Ocean'){biome[9]++;}
            else if(hex_to_biome(worldmap[x+i][y+j]) == 'Ocean (M)'){biome[10]++;}
            else if(hex_to_biome(worldmap[x+i][y+j]) == 'Ocean (S)'){biome[11]++;}
            else if(hex_to_biome(worldmap[x+i][y+j]) == 'Swamp'){biome[12]++;}
            else if(hex_to_biome(worldmap[x+i][y+j]) == 'Lake'){biome[13]++;}
            else {biome[14]++;}}
            catch (e){
            }
        }
    }
    var max = 0;
    var max_idx = 0;
    for (let i = 0; i < biome.length; i++){
        if(biome[i] > max){
            max = biome[i];
            max_idx = i;
        }
    }
    switch(max_idx){
        case 0: return 'Rainforest';
        case 1: return 'Savanna';
        case 2: return 'Grassland';
        case 3: return 'Desert';
        case 4: return 'Forest';
        case 5: return 'Taiga';
        case 6: return 'Tundra';
        case 7: return 'Ice';
        case 8: return 'Mountain';
        case 9: return 'Ocean';
        case 10: return 'Ocean (M)';
        case 11: return 'Ocean (S)';
        case 12: return 'Swamp';
        case 13: return 'Lake';
        case 14: return 'oof idk';
    }

}

//draw single tile
export function draw_tile(ctx,x,y,hex,s){
    ctx.fillStyle = "#" + hex.toString(16).padStart(6, '0');
    ctx.fillRect(x, y, s, s);
    if(false){ //draw texture
    const image = new Image();
    ctx.globalAlpha = 0.33;
    image.src = '/assets/texture.png'
    ctx.drawImage(image, x, y, s, s);
    ctx.globalAlpha = 1.0;}
}

//draws world
export function draw_world(ctx,x,y,w,s){
    for (let i = 0; i < w; i++){
        for (let j = 0; j < 15; j++){
            try {draw_tile(ctx,i * s, j * s, worldmap[x+i][y+j],s);}
            catch (e){
                draw_tile(ctx,i* s, j * s, '#FFFFFF', s);
            }
        }
    }}