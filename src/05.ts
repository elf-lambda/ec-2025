import { get } from "http";

let input_s = ``;
// let input = input_s.split("\n").split(":")[1]!.split(",").map(Number);

type SpineType = { left: number | null; value: number; right: number | null }[];

// Part 1
const get_sword_number = (input: number[], spine: SpineType) => {
    for (let num of input) {
        let placed = false;

        for (let shelf of spine) {
            // Left
            if (num < shelf.value && shelf.left === null) {
                shelf.left = num;
                placed = true;
                break;
            }
            // Right
            if (num > shelf.value && shelf.right === null) {
                shelf.right = num;
                placed = true;
                break;
            }
        }

        // New
        if (!placed) {
            spine.push({ left: null, value: num, right: null });
        }
    }

    let quality = spine.map((shelf) => shelf.value).join("");
    return quality;
};

// Part 2

let input = input_s.split("\n");

let sword_numbers: number[] = [];
input.forEach((line) => {
    let i = line.split(":")[1]!.split(",").map(Number);
    let spine: { left: number | null; value: number; right: number | null }[] =
        [];
    let res = get_sword_number(i, spine);
    sword_numbers.push(Number(res));
});

let min = Math.min(...sword_numbers);
let max = Math.max(...sword_numbers);
let res = max - min;
console.log(res);

// Part 3
const get_levels = (spine: SpineType): string[] => {
    return spine.map((shelf) => {
        let level = "";
        if (shelf.left !== null) level += shelf.left;
        level += shelf.value;
        if (shelf.right !== null) level += shelf.right;
        return level;
    });
};

type Sword = {
    id: number;
    quality: string;
    levels: string[];
};

const compareSwords = (a: Sword, b: Sword): number => {
    if (a.quality !== b.quality) {
        return Number(b.quality) - Number(a.quality);
    }

    for (let i = 0; i < Math.max(a.levels.length, b.levels.length); i++) {
        let aLevel = Number(a.levels[i] || 0);
        let bLevel = Number(b.levels[i] || 0);
        if (aLevel !== bLevel) {
            return bLevel - aLevel;
        }
    }

    return b.id - a.id;
};

let swords: Sword[] = [];

input.forEach((line) => {
    let [idStr, numsStr] = line.split(":");
    let id = Number(idStr);
    let nums = numsStr?.split(",").map(Number);

    let spine: SpineType = [];
    let quality = get_sword_number(nums!, spine);
    let levels = get_levels(spine);

    swords.push({ id, quality, levels });
});

swords.sort(compareSwords);

let checksum = swords.reduce((sum, sword, index) => {
    return sum + sword.id * (index + 1);
}, 0);

console.log(checksum);
