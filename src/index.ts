import {ERROR_MESSAGES} from "./assets/error-messages";

export function sayHello(name: unknown) {
    if (typeof name !== 'string') {
        throw new Error(ERROR_MESSAGES.stringError);
    }
    return `Hello ${name.toUpperCase()}`;
}

// try {
//     console.log(sayHello('09'));
// } catch (error) {
//     console.error(error);
// }

