//#region electron/repositories/sync.repository.ts
function e(e, t, n, r, i) {
  return e.syncQueue.create({
    data: {
      entity: t,
      entityId: n,
      operation: r,
      payload: JSON.stringify(i),
    },
  });
}
//#endregion
export { e as t };
