import Country from "../models/Country.js";
import countryCatalogue from "../data/countries.json" with { type: "json" };

export async function getCountries(_req, res, next) {
  try {
    const stored = await Country.find().lean();
    const overrides = new Map(stored.map((country) => [country.id, country]));
    const countries = countryCatalogue.map((country) => ({
      ...country,
      ...(overrides.get(country.id) || {}),
    }));
    res.json({ countries });
  } catch (error) {
    next(error);
  }
}
