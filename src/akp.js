'use strict';

const WHITESPACE_OR_EMPTY = /^\s*$/;

module.exports = function getAkpBaseAlgorithms(jwk) {
	if ('string' !== typeof jwk.alg) {
		throw new TypeError('Expected "jwk.alg" to be a String');
	}

	if (WHITESPACE_OR_EMPTY.test(jwk.alg)) {
		throw new TypeError('Expected "jwk.alg" to be a non-empty String');
	}

	return [jwk.alg];
};
