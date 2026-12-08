import { describe, it, expect } from 'vitest';
import ravintola from '../ravintola.js';

describe('Ravintola - Tehtävä 1', () => {
  // Tehtävä 1.1

  it('laskeLasku laskee summan oikein annetuilla boolean-arvoilla', () => {
    expect(ravintola.laskeLasku(true, false, true)).toBe(13);
    expect(ravintola.laskeLasku(true, true, true)).toBe(17);
    expect(ravintola.laskeLasku(false, false, false)).toBe(6);
  });

  // Tehtävä 1.2

  it('palautaTaulukonSatunnainenArvo palauttaa arvon, joka löytyy annetusta taulukosta', () => {
    const alkuruoka = ravintola.palautaTaulukonSatunnainenArvo(ravintola.alkuruoat);
    expect(ravintola.alkuruoat).toContain(alkuruoka);

    const paaruoka = ravintola.palautaTaulukonSatunnainenArvo(ravintola.paaruoat);
    expect(ravintola.paaruoat).toContain(paaruoka);
  });

  // Tehtävä 1.3
  
  it('syoRavintolassa palauttaa oikean tyyppisen arvon (taulukon tilauksista)', () => {
    const tilaukset = ravintola.syoRavintolassa(3);

    expect(Array.isArray(tilaukset)).toBe(true);
    expect(tilaukset).toHaveLength(3);
    expect(typeof tilaukset[0]).toBe('object');
    expect(typeof tilaukset[0].summa).toBe('number');
    expect(Array.isArray(tilaukset[0].ruoat)).toBe(true);
  });
});