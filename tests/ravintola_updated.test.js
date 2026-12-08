import { describe, test, expect, beforeEach } from 'vitest';
import ravintola from '../ravintola_updated.js';

describe('Ravintola (updated) yksikkötestit', () => {
  beforeEach(() => {
    ravintola.paikat = undefined;
  });

  // Testitapaus 1: Paikkojen varaaminen ja tilan loppuminen
  test('varaaPaikat varaa paikkoja kunnes tila loppuu ja palauttaa lopuksi false', () => {
    expect(ravintola.varaaPaikat(10)).toBe(true);
    expect(ravintola.varaaPaikat(5)).toBe(true);
    expect(ravintola.varaaPaikat(1)).toBe(false);
  });

  // Testitapaus 2: syoRavintolassa heittää virheen, kun paikat loppuvat kesken
  test('syoRavintolassa heittää virheen, kun paikkoja ei ole enää riittävästi', () => {
    ravintola.syoRavintolassa(10); 
    expect(() => ravintola.syoRavintolassa(6)).toThrowError();
  });

  // Testitapaus 3: laskeLasku laskee ruokataulukon hintojen summan oikein
  test('laskeLasku laskee annetun ruokataulukon hinnat oikein yhteen', () => {
    const tilatutRuoat = [
      { ruoka: 'Tomaattikeitto', hinta: 4 },
      { ruoka: 'Kalakeitto', hinta: 4 },
      { ruoka: 'Pulla', hinta: 2 },
    ];
    expect(ravintola.laskeLasku(tilatutRuoat)).toBe(10);
    expect(() => ravintola.laskeLasku('ei taulukko')).toThrowError(TypeError);
  });
});