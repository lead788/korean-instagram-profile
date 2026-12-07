'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	getInstagramProfile: { path: "/rest/instagram_profile", method: "POST" },
	getInstagramPost: { path: "/rest/instagram_post", method: "POST" },
};

/** 인스타그램 프로필 조회 */
function getInstagramProfile(input, options) {
	return request(OPS.getInstagramProfile, input, options);
}

/** 인스타그램 게시물·릴스 조회 */
function getInstagramPost(input, options) {
	return request(OPS.getInstagramPost, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		getInstagramProfile: bind(getInstagramProfile),
		getInstagramPost: bind(getInstagramPost),
	};
}

module.exports = getInstagramProfile;
module.exports.default = getInstagramProfile;
Object.assign(module.exports, { getInstagramProfile, getInstagramPost, createClient, ApickError });
