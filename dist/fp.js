"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setUndefined = exports.setNull = exports.set = exports.value = exports.Thread = exports.Functor = exports.compose2 = void 0;
exports.compose = compose;
exports.composel = composel;
exports.asUpdate = asUpdate;
exports.curry = curry;
function compose(...functions) {
    return (x) => functions.reduceRight((x, f) => f(x), x);
}
function composel(...functions) {
    return (x) => functions.reduce((x, f) => f(x), x);
}
function asUpdate(fn) {
    if (fn.length < 2)
        return fn;
    else
        return (...rest) => (arg1) => fn(arg1, ...rest);
}
function curry(fn) {
    if (fn.length < 2)
        return fn;
    return function curried(...args) {
        if (args.length >= fn.length) {
            return fn(...args);
        }
        else {
            return (...args2) => curried(...args, ...args2);
        }
    };
}
const compose2 = (f1, f2) => value => f2(f1(value));
exports.compose2 = compose2;
class Functor {
    transform;
    constructor(transform) {
        this.transform = transform;
    }
    static of(transform) {
        return new Functor(transform);
    }
    map(transform) {
        return new Functor((0, exports.compose2)(this.transform, transform));
    }
}
exports.Functor = Functor;
class Thread {
    value;
    static of(value) {
        return new Thread(value);
    }
    constructor(value) {
        this.value = value;
    }
    map(transform) {
        return new Thread(transform(this.value));
    }
    out() {
        return this.value;
    }
}
exports.Thread = Thread;
const value = (v) => v;
exports.value = value;
const set = (v) => () => v;
exports.set = set;
const setNull = () => null;
exports.setNull = setNull;
const setUndefined = () => undefined;
exports.setUndefined = setUndefined;
//# sourceMappingURL=fp.js.map