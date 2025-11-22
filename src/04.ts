let input = `997
983
978
958
935
923
917
893
885
874
858
834
821
796
789
785
783
769
768
764
754
725
720
719
696
672
666
665
643
635
613
598
584
569
558
544
538
511
494
480
472
455
440
419
393
371
354
329
313
287`
    .split("\n")
    .map((e) => Number(e));

// console.log(input);

// Part 1
let tmp: number[] = [];
let res = input.reduce((acc, curr, index, arr) => {
    if (!arr[index + 1]) return acc;
    acc = acc * (curr / arr[index + 1]!);
    tmp.push(acc);
    // console.log(acc);
    return acc;
}, 1);
res = Math.floor(res * 2025);
console.log(res);
console.log(tmp);

// Part 2
console.log(Math.ceil(10_000_000_000_000 / tmp.at(-1)!));

// Part 3
let input2 = `538
522|522
513|1539
509|509
504|1008
495|495
491|491
483|483
478|956
472|472
469|469
468|468
466|466
459|459
440|1320
439|439
432|1296
429|429
416|1664
400|400
393|1179
381|381
379|758
373|373
361|722
350|350
336|1008
333|333
319|1276
304|304
300|1200
293|293
289|289
276|276
262|1048
246|246
229|916
224|224
219|438
211|211
198|594
184|184
183|549
168|168
152|456
145|145
131|393
122|122
103|206
79`;
let gears = input2.split("\n");
let ratio = 1;
let current = Number(gears[0]);

for (let i = 1; i < gears.length; i++) {
    if (gears[i]?.includes("|")) {
        let [left, right] = gears[i]!.split("|").map(Number);
        ratio *= current / left!;
        current = right!;
    } else {
        ratio *= current / Number(gears[i]);
    }
}

console.log(Math.floor(ratio * 100));
