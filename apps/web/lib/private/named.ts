// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/** An error with a stable reason code the UI can act on. `retry` says whether trying again can help. */
export class Named extends Error {
  constructor(readonly reason: string, message: string, readonly retry = true) {
    super(message);
  }
}
