
//#region src/test.ts
const hello = () => {
	console.log(echo("Hello, world!"));
};
const echo = (name) => name;

//#endregion
exports.echo = echo;
exports.hello = hello;