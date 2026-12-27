/** Company contacts — the only place to change them. */

/** Calls */
export const PHONE = "+996 500 128 549";
/** Orders, questions and payment receipts */
export const WHATSAPP = "+996 502 94 42 42";

const digits = (phone: string) => phone.replace(/\D/g, "");

export const PHONE_HREF = `tel:+${digits(PHONE)}`;
export const WHATSAPP_NUMBER = digits(WHATSAPP);
