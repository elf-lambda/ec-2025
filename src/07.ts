let input_s = `Ny,Nyl,Nyth,Nyss,Nyrix,Vyrl,Glynn,Karth,Xan,Crag,Ryth,Rylar,Wyn,Shael,Ead,Sil,Luth,Urak,Jaer,Zyrix

k > a,z,c,n,i,e,r,k
V > y
i > x,s,n,o,v
z > o,e,i,r
d > z,c,n,i,e,r,k
n > a,n,z,c,i,e,r,k
K > a
J > a
Z > y
C > r
L > u
N > y
t > h
s > i,s,z,c,n,e,r,k
W > y
S > h,i
R > y
U > r
G > l
a > r,e,l,v,g,k
u > v
x > r,z,c,n,i,e,k
r > i,y,a,l,t,v,z,c,n,e,r,k
E > a
o > r,n
y > r,v,x,n
c > o
e > t,l,r
h > z,c,n,i,e,r,k,v
l > z,c,n,i,e,r,k,v,a
X > a
g > z,c,n,i,e,r,k`;

let names = input_s.split("\n")[0]!.split(",");
let u_instructions = input_s
    .split("\n")
    .filter((e) => e !== "")
    .slice(1);

let instructions = new Map();

const parse_input = (input: string[]) => {
    input.forEach((line) => {
        let tmp = line.split(" > ");
        if (tmp[1]?.includes(",")) {
            // Multiple
            let res = instructions.get(tmp[0]);
            if (!res) {
                // If it doesnt exist
                instructions.set(tmp[0], [...tmp[1].split(",")]);
            } else {
                // If it exists
                instructions.get(tmp[0]).push(...tmp[1].split(","));
            }
        } else {
            // Single value
            let res = instructions.get(tmp[0]);
            if (!res) {
                // if it doesnt exit
                instructions.set(tmp[0], [tmp[1]]);
            } else {
                // if it exists
                instructions.get(tmp[0]).push(tmp[1]);
            }
        }
    });
};

parse_input(u_instructions);
console.log(instructions);

const test_names = (names: string[]) => {
    let res: number[] = [];
    names.forEach((name, index) => {
        let valid = true;

        for (let i = 0; i < name.length - 1; i++) {
            let current_letter = name[i];
            let next_letter = name[i + 1];

            // Check if next_letter is allowed after current_letter
            let allowed = instructions.get(current_letter);
            if (!allowed || !allowed.includes(next_letter)) {
                valid = false;
                break;
            }
        }
        if (valid) res.push(index + 1);
    });
    return res;
};

let good_names = test_names(names);

// Part 2
let sum = good_names.reduce((acc, idx) => acc + idx, 0);

console.log(sum);

// Part 3

const get_valid_names = (names: string[]) => {
    let valid_names: string[] = [];
    names.forEach((name, index) => {
        let valid = true;

        for (let i = 0; i < name.length - 1; i++) {
            let current_letter = name[i];
            let next_letter = name[i + 1];

            // Check if next_letter is allowed after current_letter
            let allowed = instructions.get(current_letter);
            if (!allowed || !allowed.includes(next_letter)) {
                valid = false;
                break;
            }
        }
        if (valid) valid_names.push(name);
    });
    return valid_names;
};
let valid_names = new Set(get_valid_names(names));
console.log(valid_names);

const buildNames = (currentName: string, allNames: Set<string>) => {
    if (currentName.length >= 7 && currentName.length <= 11) {
        allNames.add(currentName);
    }

    if (currentName.length >= 11) {
        return;
    }

    let lastLetter = currentName[currentName.length - 1];

    let possibleNext = instructions.get(lastLetter);

    if (!possibleNext) {
        return;
    }

    for (let nextLetter of possibleNext) {
        buildNames(currentName + nextLetter, allNames);
    }
};

let allUniqueNames = new Set<string>();

for (let prefix of valid_names) {
    buildNames(prefix, allUniqueNames);
}

console.log(allUniqueNames.size);
