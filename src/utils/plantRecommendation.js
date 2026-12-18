function hasPreference(value) {
  return (
    typeof value === 'string' &&
    value !== '' &&
    value !== 'any'
  );
}

export function recommendPlants(
  products,
  preferences = {}
) {
  if (!Array.isArray(products)) {
    return [];
  }

  const {
    space = 'any',
    light = 'any',
    care = 'any',
    maxBudget = 1000,
  } = preferences;

  const budget = Number(maxBudget);

  if (
    !Number.isFinite(budget) ||
    budget < 0
  ) {
    return [];
  }

  const results = products
    .filter((product) => {
      if (
        !product ||
        product.isPlant !== true ||
        product.stock <= 0 ||
        !Number.isFinite(product.price) ||
        product.price < 0 ||
        product.price > budget
      ) {
        return false;
      }

      // Sunlight is a required match when selected.
      if (
        hasPreference(light) &&
        !product.lightLevels?.includes(light)
      ) {
        return false;
      }

      return true;
    })
    .map((product) => {
      const matches = {
        space: hasPreference(space)
          ? Boolean(product.spaces?.includes(space))
          : null,

        light: hasPreference(light)
          ? Boolean(product.lightLevels?.includes(light))
          : null,

        care: hasPreference(care)
          ? product.careLevel === care
          : null,
      };

      let score = 0;

      if (matches.space) {
        score += 3;
      }

      if (matches.light) {
        score += 3;
      }

      if (matches.care) {
        score += 2;
      }

      const selectedPreferences =
        Object.values(matches).filter(
          (value) => value !== null
        ).length;

      const matchedPreferences =
        Object.values(matches).filter(
          (value) => value === true
        ).length;

      return {
        product,
        score,
        matches,
        selectedPreferences,
        matchedPreferences,
      };
    });

  return results.sort(
    (first, second) =>
      second.score - first.score ||
      first.product.price - second.product.price ||
      first.product.name.localeCompare(
        second.product.name
      )
  );
}