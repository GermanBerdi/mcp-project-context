const cleanUndefinedKeys = <T extends Record<string, any>>(obj: T): Partial<T> => {
  const result: Partial<T> = {};
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const value = obj[key];
      if (value !== undefined) result[key] = value;
    }
  }
  return result;
};

export { cleanUndefinedKeys };
