# AuroraChance

<img src="./assets/screenshot.png" width="200"/>

AuroraChance on yksinkertainen React Native / Expo -sovellus, joka ennustaa revontulten näkymisen todennäköisyyttä seuraavan **12 tunnin** aikana.  
Sovellus yhdistää käyttäjän GPS-sijainnin (leveyspiiri) NOAA:n Kp-indeksiennusteeseen ja laskee revontultodatan omaa algoritmia käyttäen.

Sovellus hyödyntää projektissa tehtyä **paikallista npm-pakettia** `@local/use-fetch`, joka tarjoaa kevyen ja uudelleenkäytettävän `useFetch`-hookin API-kyselyitä varten.

### Ominaisuudet
- Hakee NOAA:n Kp-indeksiennusteen
- Laskettu revontulitodennäköisyys seuraaville **12 tunnille**
- Reaktiivinen UI, joka näyttää tason, prosentit ja väripalkin
- Oma kevyt `useFetch`-npm-paketti (tarball .tgz)

### Käytetty npm-paketti
Paikallinen paketti asennetaan projektin juuresta:

```bash
npm install ./npm/local-use-fetch-0.0.1.tgz
