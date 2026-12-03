'use strict';

const { describe, it } = require('node:test');

const expect = require('chai').expect;

const allowedAlgorithms = require('../');

describe('akp', function() {
	['ML-DSA-44', 'ML-DSA-65', 'ML-DSA-87', 'foozleberries'].forEach(function(alg) {
		it('should allow "' + alg + '"', function() {
			function fn() {
				return allowedAlgorithms({ kty: 'AKP', alg: alg });
			}

			expect(fn).not.to.throw;
			expect(fn()).to.deep.equal([alg]);
		});
	});

	describe('should throw for', function() {
		it('missing alg', function() {
			function fn() {
				return allowedAlgorithms({ kty: 'AKP' });
			}

			expect(fn).to.throw(TypeError);
		});

		it('empty alg', function() {
			function fn() {
				return allowedAlgorithms({ kty: 'AKP', alg: '' });
			}

			expect(fn).to.throw(TypeError);
		});

		it('non-string alg', function() {
			function fn() {
				return allowedAlgorithms({ kty: 'AKP', alg: {} });
			}

			expect(fn).to.throw(TypeError);
		});
	});
});
