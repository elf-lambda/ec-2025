import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";

async function readLines(filePath: string): Promise<string[]> {
    const lines: string[] = [];

    const fileStream = createReadStream(filePath, { encoding: "utf-8" });

    const rl = createInterface({
        input: fileStream,
        crlfDelay: Infinity, // Recognize all instances of CR LF
    });

    for await (const line of rl) {
        if (line === "") continue;
        lines.push(line);
    }

    return lines;
}

export async function solve_part_one() {
    console.log("-".repeat(5), "Part One", "-".repeat(5));
    const lines = await readLines("inputs/01_one.txt");
    console.log("Read", lines.length, "lines");
    console.log(lines);

    const names = lines[0]?.split(",") ?? [];
    const actions = lines[1]?.split(",") ?? [];
    let index = 0;

    for (const e of actions) {
        if (e[0] === "L") {
            let moveTimes = Number(e[1]);
            if (index - moveTimes < 0) {
                index = 0;
            } else {
                index -= moveTimes;
            }
        } else if (e[0] === "R") {
            let moveTimes = Number(e[1]);
            if (index + moveTimes > names.length - 1) {
                index = names.length - 1;
            } else {
                index += moveTimes;
            }
        }
    }
    console.log("Name: ", names[index]);
}

export async function solve_part_two() {
    console.log("-".repeat(5), "Part two", "-".repeat(5));

    const lines = await readLines("inputs/01_two.txt");
    console.log("Read", lines.length, "lines");
    console.log(lines);

    const names = lines[0]?.split(",") ?? [];
    const actions = lines[1]?.split(",") ?? [];
    let index = 0;

    console.log("Length of name ", names.length);

    const moveLeft = (index: number, length_of_list: number) => {
        if (index === 0) {
            index = length_of_list - 1;
        } else {
            index--;
        }
        return index;
    };
    const moveRight = (index: number, length_of_list: number) => {
        if (index === length_of_list - 1) {
            index = 0;
        } else {
            index++;
        }
        return index;
    };

    for (const e of actions) {
        if (e[0] === "L") {
            let moveTimes = Number(e.slice(1));
            for (let i = 0; i < moveTimes; i++) {
                index = moveLeft(index, names.length);
            }
        } else if (e[0] === "R") {
            let moveTimes = Number(e.slice(1));
            for (let i = 0; i < moveTimes; i++) {
                index = moveRight(index, names.length);
            }
        }
    }
    console.log("Name: ", names[index]);
}

export async function solve_part_three() {
    console.log("-".repeat(5), "Part three", "-".repeat(5));
    const lines = await readLines("inputs/01_three.txt");
    const names = lines[0]?.split(",").map((name) => name.trim()) ?? [];
    const actions = lines[1]?.split(",").map((action) => action.trim()) ?? [];

    const moveLeft = (index: number, length_of_list: number) => {
        if (index === 0) {
            index = length_of_list - 1;
        } else {
            index--;
        }
        return index;
    };

    const moveRight = (index: number, length_of_list: number) => {
        if (index === length_of_list - 1) {
            index = 0;
        } else {
            index++;
        }
        return index;
    };

    for (const e of actions) {
        const direction = e[0];
        const moveTimes = parseInt(e.slice(1), 10);

        let targetIndex = 0;

        if (direction === "L") {
            for (let i = 0; i < moveTimes; i++) {
                targetIndex = moveLeft(targetIndex, names.length);
            }
        } else if (direction === "R") {
            for (let i = 0; i < moveTimes; i++) {
                targetIndex = moveRight(targetIndex, names.length);
            }
        }

        [names[0], names[targetIndex]] = [names[targetIndex]!, names[0]!];
    }

    console.log("Final top name:", names[0]);
    return names[0];
}
