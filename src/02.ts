import type { CommonExecOptions } from "child_process";
import { createReadStream } from "fs";
import { createInterface } from "readline";
import fs from "fs/promises";

class ComplexNumber {
    X: number;
    Y: number;

    constructor(X: number, Y: number) {
        this.X = X;
        this.Y = Y;
    }

    add(input: ComplexNumber): ComplexNumber {
        // [X1,Y1] + [X2,Y2] = [X1 + X2, Y1 + Y2]
        return new ComplexNumber(this.X + input.X, this.Y + input.Y);
    }
    mult(input: ComplexNumber): ComplexNumber {
        // [X1,Y1] * [X2,Y2] = [X1 * X2 - Y1 * Y2, X1 * Y2 + Y1 * X2]
        return new ComplexNumber(
            this.X * input.X - this.Y * input.Y,
            this.X * input.Y + this.Y * input.X
        );
    }
    divide(input: ComplexNumber): ComplexNumber {
        //[X1,Y1] / [X2,Y2] = [X1 / X2, Y1 / Y2]

        return new ComplexNumber(
            Math.trunc(this.X / input.X),
            Math.trunc(this.Y / input.Y)
        );
    }

    toString(): string {
        return `[${this.X},${this.Y}]`;
    }
}

export const solve_part_one = () => {
    let A = new ComplexNumber(164, 57);
    let R = new ComplexNumber(0, 0);

    const do_a_cycle = (R: ComplexNumber, A: ComplexNumber) => {
        R = R.mult(R);
        R = R.divide(new ComplexNumber(10, 10));
        R = R.add(A);

        return R;
    };

    let result = do_a_cycle(R, A);
    result = do_a_cycle(result, A);
    result = do_a_cycle(result, A);
    console.log(result.toString());
};

export const solve_part_two = () => {
    let A = new ComplexNumber(-4501, -68892);
    let OppositeCorner = A.add(new ComplexNumber(1000, 1000));
    let step = 1000 / (101 - 1);

    let result = "";
    let count = 0;

    for (let row = 0; row < 101; row++) {
        for (let col = 0; col < 101; col++) {
            const point = new ComplexNumber(A.X + col * step, A.Y + row * step);
            let R = new ComplexNumber(0, 0);
            let engrave = true;

            for (let cycle = 0; cycle < 100; cycle++) {
                R = R.mult(R)
                    .divide(new ComplexNumber(100000, 100000))
                    .add(point);

                if (Math.abs(R.X) > 1000000 || Math.abs(R.Y) > 1000000) {
                    engrave = false;
                    break;
                }
            }

            result += engrave ? "x" : ".";
            if (engrave) count++;
        }
        result += "\n";
    }

    console.log(result);
    console.log(`Engraved points ${count}`);
};

export const solve_part_three = () => {
    let A = new ComplexNumber(-4501, -68892);
    let OppositeCorner = A.add(new ComplexNumber(1000, 1000));
    let step = 1000 / (1001 - 1);

    let result = "";
    let count = 0;

    for (let row = 0; row < 1001; row++) {
        for (let col = 0; col < 1001; col++) {
            const point = new ComplexNumber(A.X + col * step, A.Y + row * step);
            let R = new ComplexNumber(0, 0);
            let engrave = true;

            for (let cycle = 0; cycle < 100; cycle++) {
                R = R.mult(R)
                    .divide(new ComplexNumber(100000, 100000))
                    .add(point);

                if (Math.abs(R.X) > 1000000 || Math.abs(R.Y) > 1000000) {
                    engrave = false;
                    break;
                }
            }

            result += engrave ? "x" : ".";
            if (engrave) count++;
        }
        result += "\n";
    }

    (async () => {
        try {
            await fs.writeFile("output.txt", result, "utf-8");
            console.log(`File has been successfully written.`);
        } catch (error: any) {
            console.error(`Error writing to file: ${error.message}`);
        }
    })();

    console.log(`Engraved points ${count}`);
};
