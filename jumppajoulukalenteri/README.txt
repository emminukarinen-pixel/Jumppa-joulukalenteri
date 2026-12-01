JUMPP AJOULUKALENTERI – MUOKKAUSOHJEET

1. Avaa index.html selaimessa.
2. Vaihda luukkujen takana oleva kuva style.css-tiedoston alusta:
   --taustakuva: url("joulu-tausta.svg");
   Esimerkiksi: --taustakuva: url("oma-joulukuva.jpg");
   Laita oma-joulukuva.jpg samaan kansioon style.css:n kanssa.
3. Vaihda jumppaliikkeiden kuvat script.js-tiedoston alussa:
   image: "kuvat/push.svg"
   Esimerkiksi: image: "kuvat/punnerrus.jpg"
   Laita kuvat kuvat-kansioon. JPG, PNG ja SVG toimivat.
4. Jumppaliikkeen alinta ohjetekstiä ei enää näytetä.
5. Testitila: script.js -> DEMO_MODE = true; muuta falseksi, kun haluat päivärajauksen.
6. Tyylit ovat style.css-tiedostossa, toiminnot script.js-tiedostossa.
