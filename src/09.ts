let input_s = ``;
let input = input_s.split("\n");

// Part 1
let subject_1 = input[0]!.split(":")[1];
let subject_2 = input[1]!.split(":")[1];
let subject_3 = input[2]!.split(":")[1];

let is_child = (subject_1: string, subject_2: string, subject_3: string) => {
    let foundChild = false;
    for (let i = 0; i < subject_1?.length!; i++) {
        if (
            subject_1![i] !== subject_2![i] &&
            subject_1![i] !== subject_3![i]
        ) {
            break;
        }
        if (i === subject_1?.length! - 1) {
            foundChild = true;
        }
    }
    return foundChild;
};

let child = "";
let parent1 = "";
let parent2 = "";

let foundChild = is_child(subject_1!, subject_2!, subject_3!);

if (foundChild) {
    // subject_1 is child
    child = subject_1!;
    parent1 = subject_2!;
    parent2 = subject_3!;
} else {
    foundChild = is_child(subject_2!, subject_1!, subject_3!);
    if (foundChild) {
        // Subject 2 is child
        child = subject_2!;
        parent1 = subject_1!;
        parent2 = subject_3!;
    } else {
        // subject_3 is child
        child = subject_3!;
        parent1 = subject_2!;
        parent2 = subject_1!;
    }
}

const find_matches = (first: string, second: string) => {
    let matches = 0;
    for (let i = 0; i < first.length; i++) {
        if (first[i] === second[i]) {
            matches++;
        }
    }
    return matches;
};

let res1 = find_matches(child, parent1);
let res2 = find_matches(child, parent2);

console.log(res1 * res2);

// Part 2

let totalSum = 0;

for (let i = 0; i < input.length; i++) {
    let potentialChild = input[i]?.split(":")[1];

    for (let j = 0; j < input.length; j++) {
        if (j === i) continue; // Skip self
        let potentialParent1 = input[j]?.split(":")[1];

        for (let k = j + 1; k < input.length; k++) {
            if (k === i) continue; // Skip self
            let potentialParent2 = input[k]?.split(":")[1];

            // Test if i is child of j and k
            if (
                is_child(potentialChild!, potentialParent1!, potentialParent2!)
            ) {
                let match1 = find_matches(potentialChild!, potentialParent1!);
                let match2 = find_matches(potentialChild!, potentialParent2!);
                totalSum += match1 * match2;
            }
        }
    }
}

console.log(totalSum);

// Part 3

let connections = [];
for (let i = 0; i < input.length; i++) {
    let potentialChild = input[i]?.split(":")[1];

    for (let j = 0; j < input.length; j++) {
        if (j === i) continue; // Skip self
        let potentialParent1 = input[j]?.split(":")[1];

        for (let k = j + 1; k < input.length; k++) {
            if (k === i) continue; // Skip self
            let potentialParent2 = input[k]?.split(":")[1];

            // Test if i is child of j and k
            if (
                is_child(potentialChild!, potentialParent1!, potentialParent2!)
            ) {
                // let match1 = find_matches(potentialChild!, potentialParent1!);
                // let match2 = find_matches(potentialChild!, potentialParent2!);
                // totalSum += match1 * match2;
                connections.push([i, j, k]);
            }
        }
    }
}

let families: Set<any>[] = [];

for (let [child, parent1, parent2] of connections) {
    let involvedFamilies = families.filter(
        (f) => f.has(child!) || f.has(parent1!) || f.has(parent2!)
    );

    let mergedFamily = new Set([child, parent1, parent2]);

    for (let family of involvedFamilies) {
        family.forEach((member) => mergedFamily.add(member));
    }

    families = families.filter((f) => !involvedFamilies.includes(f));

    families.push(mergedFamily);
}

let biggestFamily: Set<any>;
let maxSize = 0;

for (let family of families) {
    if (family.size > maxSize) {
        maxSize = family.size;
        biggestFamily = family;
    }
}
let sum = 0;

for (let index of biggestFamily!) {
    let scaleId = Number(input[index]?.split(":")[0]);
    sum += scaleId;
}

console.log(sum);
