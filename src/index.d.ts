export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface GetInstagramProfileInput {
	/** 인스타그램 사용자명 (username 또는 url 중 하나 필수). 영문·숫자·마침표·밑줄 30자 이하, 앞의 @는 붙여도 됩니다. 예: natgeo */
	username?: string;
	/** 인스타그램 프로필 주소 (예: https://www.instagram.com/natgeo/) */
	url?: string;
}
/** 인스타그램 프로필 조회 */
export function getInstagramProfile(input: GetInstagramProfileInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetInstagramPostInput {
	/** 게시물·릴스 주소 (예: https://www.instagram.com/p/코드/, https://www.instagram.com/reel/코드/) */
	url: string;
}
/** 인스타그램 게시물·릴스 조회 */
export function getInstagramPost(input: GetInstagramPostInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	getInstagramProfile(input: GetInstagramProfileInput, options?: ApickOptions): Promise<ApickResponse>;
	getInstagramPost(input: GetInstagramPostInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof getInstagramProfile;
export default main;
