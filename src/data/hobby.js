// Elenco degli hobby: è l'unico posto da modificare per aggiungerne uno.
// Da qui vengono create sia le card nella pagina About Me, sia le rotte /hobby/<id>.
//
// Per aggiungere un hobby:
//   1. crea la sua pagina in src/views/hobby/ (copia una di quelle esistenti)
//   2. aggiungi qui un oggetto con id, titolo, anteprima e pagina
//
// id        -> parte finale dell'indirizzo: /hobby/videogiochi (minuscolo, senza spazi)
// titolo    -> il nome mostrato sulla card e in cima alla pagina
// anteprima -> una frase breve mostrata sulla card
// etichetta -> (facoltativa) testo corto per la bolla in Home; se manca si usa il titolo
// pagina    -> il file .vue della pagina (caricato solo quando qualcuno la apre)

export const hobby = [
  {
    id: 'videogiochi',
    titolo: 'Videogiochi',
    anteprima: 'I giochi che mi hanno segnato.',
    pagina: () => import('../views/hobby/VideogiochiView.vue'),
  },
  {
    id: 'giappone',
    titolo: 'Cultura giapponese',
    etichetta: 'Anime',
    anteprima: 'Anime, manga e il sogno di un viaggio.',
    pagina: () => import('../views/hobby/GiapponeView.vue'),
  },
  {
    id: 'cucina',
    titolo: 'Cucina',
    anteprima: 'Le ricette che preferisco preparare.',
    pagina: () => import('../views/hobby/CucinaView.vue'),
  },
]
