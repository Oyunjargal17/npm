import chalk from "chalk";

console.log(chalk.blue("Hello world!"));

const args = process.argv;
const name = args[2];
console.log(chalk.green(name));
