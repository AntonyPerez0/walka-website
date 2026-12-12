// Plain text for a name the diary or USDA may show. One function: the copy
// that used to live in supabase/functions/usda/handle.ts drifted, and a food
// list anybody can edit could still turn a line backwards there.

/** No control characters, no marks that turn the direction of the text, one space between words, not longer than the database takes. */
export function clean(text: unknown, max: number): string {
	const plain = String(text ?? '')
		// eslint-disable-next-line no-control-regex
		.replace(/[\u0000-\u001f\u007f-\u009f]+/g, ' ')
		// marks that turn the direction of the text, and letters nobody can see
		.replace(/[\u00ad\u061c\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g, '')
		.replace(/\s+/g, ' ')
		.trim();
	// (cut by characters, as the database counts them - never through the middle of one)
	const letters = Array.from(plain);
	return letters.length > max ? letters.slice(0, max).join('').trim() : plain;
}
