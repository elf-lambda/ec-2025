let input_s = ``;

// Part 1
const count_char = (char: string, input: string, index: number) => {
    let char_count = 0;
    for (let i = index; i < input.length; i++) {
        if (input[i] === char) {
            char_count++;
        }
    }
    return char_count;
};

const get_indices = (char: string, input: string) => {
    let indices = [];
    for (var i = 0; i < input.length; i++) {
        if (input[i] === char) indices.push(i);
    }
    return indices;
};
// console.log(count_char("a", input_s, 0));

let sum = 0;

const A_indices = get_indices("A", input_s);
const B_indices = get_indices("B", input_s);
const C_indices = get_indices("C", input_s);

A_indices.forEach((e) => (sum += count_char("a", input_s, e)));

// Part 2

B_indices.forEach((e) => (sum += count_char("b", input_s, e)));
C_indices.forEach((e) => (sum += count_char("c", input_s, e)));

// console.log(sum);

// Part 3

// const count_mentors_in_range = (
//     novice_char: string,
//     mentor_char: string,
//     input: string,
//     distance: number
// ) => {
//     let count = 0;
//     let novice_indices = get_indices(novice_char, input);
//     let mentor_indices = get_indices(mentor_char, input);

//     for (let novice_i of novice_indices) {
//         for (let mentor_i of mentor_indices) {
//             if (Math.abs(novice_i - mentor_i) <= distance) {
//                 count++;
//             }
//         }
//     }

//     return count;
// };

const count_mentors_in_range = (
    novice_char: string,
    mentor_char: string,
    input: string,
    distance: number,
    repeats: number
) => {
    let count = 0;
    let novice_indices = get_indices(novice_char, input);
    let mentor_indices = get_indices(mentor_char, input);
    let pattern_length = input.length;

    // For each copy of the pattern
    for (let copy = 0; copy < repeats; copy++) {
        let novice_offset = copy * pattern_length;

        for (let novice_i of novice_indices) {
            let actual_novice_pos = novice_offset + novice_i;

            // Check mentors in nearby copies
            for (
                let mentor_copy = Math.max(
                    0,
                    copy - Math.ceil(distance / pattern_length)
                );
                mentor_copy <=
                Math.min(
                    repeats - 1,
                    copy + Math.ceil(distance / pattern_length)
                );
                mentor_copy++
            ) {
                let mentor_offset = mentor_copy * pattern_length;

                for (let mentor_i of mentor_indices) {
                    let actual_mentor_pos = mentor_offset + mentor_i;

                    if (
                        Math.abs(actual_mentor_pos - actual_novice_pos) <=
                        distance
                    ) {
                        count++;
                    }
                }
            }
        }
    }

    return count;
};

sum = 0;
sum += count_mentors_in_range("a", "A", input_s, 1000, 1000);
sum += count_mentors_in_range("b", "B", input_s, 1000, 1000);
sum += count_mentors_in_range("c", "C", input_s, 1000, 1000);

console.log(sum);
