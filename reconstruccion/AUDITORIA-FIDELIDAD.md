# Cerro del Villar: revisión de fidelidad visual

16 de noviembre de 2026. Documento de trabajo; no validado por el equipo excavador.

## Resultado

Las imágenes y el vídeo actuales no cumplen el nuevo requisito de representar únicamente elementos respaldados y contrastados. Son ilustraciones interpretativas, no restituciones arqueológicas. La existencia del asentamiento insular sí está documentada; nuestra silueta, el parcelario completo y la apariencia detallada no están verificados.

Esta revisión abarca los archivos locales de reconstrucción y generación, el contenido visible del visor y de la página publicada, el índice de 33 referencias/canales, las imágenes disponibles y muestras visuales del vídeo Gemini. No equivale a haber leído todas las publicaciones, visto íntegros todos los documentales, cotejado todas las láminas o accedido al archivo del equipo. El código completo del visor remoto no está disponible en la copia local examinada.

## Inventario y decisiones

| Recurso | Comprobación | Decisión |
|---|---|---|
| `assets/vista-isla-650ac.png` | Imagen examinada; orilla y poblado sin geometría documental trazable | No reutilizar como referencia geométrica para nuevas imágenes o vídeo |
| `assets/calle-almacenes-650ac.png` | Calle y actividad interpretativas; sin plano de una estancia concreta ni ficha cerámica asociada | Sustituir cuando exista una escena documentada; no llamar restitución a escala |
| Tres imágenes recientes de calle, desembarco y telar | Generaciones con medidas y elementos añadidos por plausibilidad | Descartadas como entregables arqueológicos; el telar no cuenta con evidencia local contrastada en esta revisión |
| Vídeo publicado `vuelo-gemini.mp4` | Reproducción comprobada en web, duración 10,03 s; muestras del paisaje con casas, barcos y vegetación no justificados individualmente | No aprobar como fiel. Pendiente análisis temporal completo; no es simulación hidráulica |
| MP4 local `cerro-del-villar-650ac.mp4` | Montaje anterior de imágenes; distinto del vídeo publicado | Archivo histórico, no versión que deba redesplegarse |
| Guion de seis planos / 30 s | Permitía recursos de ambientación sin referencia individual | Sustituido por un guion condicionado a evidencia, sin prompt genérico de producción |
| Visor de relieve | Datos modernos; 3D con exageración vertical ×6 según su rotulación | No convertir este relieve en topografía antigua ni en edificios enterrados |
| Punto del mapa y recinto BIC | Referencia elegida y protección administrativa | Ninguno define el centro científico o la orilla antigua |
| `build.py`, HTML y README | Versiones locales desincronizadas respecto al vídeo publicado | Corregir presentación local; no publicar el paquete antiguo completo |

## Evidencia que cambia la reconstrucción

| Elemento | Evidencia y localizador | Aplicación y límite |
|---|---|---|
| Entorno insular | [T08, fase I del PGI](https://www.juntadeandalucia.es/cultura/tabula/handle/20.500.11947/36785): entorno estuarino y una isla de aproximadamente 9 ha | La superficie orienta el orden de magnitud; no proporciona por sí sola un polígono ni una cota de agua |
| Evolución del paisaje | [T05, actividad 1991, pp. 347–349](https://www.juntadeandalucia.es/cultura/tabula/bitstream/20.500.11947/8246/1/AAA_1991_050_aubetsemmler_malaga.pdf): revisa el modelo de ensenada abierta con datos de marisma, cauces y barra aluvial | No dibujar una isla rocosa ni una playa circular decorativa. La propuesta histórica requiere cotejo con estudios posteriores |
| Orillas y cauces | García Alfonso, 2017, *Aproximación a los fondeaderos fenicios…*, figura 3, p. 354 impresa / 355 del PDF municipal; [T07, geofísica 2017](https://www.juntadeandalucia.es/cultura/tabula/handle/20.500.11947/28766) | Figura cotejada visualmente. Separa marismas plausibles, barras fluviales antiguas y dunas, e incluye referencias actuales. Su intervalo IX–III a. C. no fija una orilla en 650 a. C. |
| Posición de sectores | [T09, fase II, conclusiones p. 19](https://www.juntadeandalucia.es/cultura/tabula/handle/20.500.11947/37825): corrección de la localización del antiguo sector 8 | Cotejar el plano actualizado antes de superponer excavaciones, geofísica y paisaje |
| Anchuras y fases | T09, pp. 13–16, fig. 8: subfases 2b y 2a; esta última atribuida a la segunda mitad del VII. Calle II provisional, unos 1,4 m de ancho y 8,5 m documentados | No extender la calle de 5 m descrita en otro sector a todo el poblado. La función del corredor es todavía una interpretación |
| Cerámica | T09, pp. 14–15, fig. 9: ánfora T.10.1.2.1 fragmentada en un contexto de la subfase 2b; [estudio de materiales 1990](https://www.juntadeandalucia.es/cultura/tabula/bitstream/20.500.11947/16251/1/AAA_1990_087_aubetsemmeler_cerrodelvillar_malaga.pdf), figuras 1–4 | Falta ver los perfiles a escala y seleccionar ejemplares compatibles con cada contexto; no basta escribir «ánfora fenicia» en un prompt |
| Construcciones | [T04, actividad 1989](https://www.juntadeandalucia.es/cultura/tabula/handle/20.500.11947/9845), descripción de sectores 2 y 3/4 | Hay dimensiones de edificios y una hipótesis de cubierta a dos aguas para un edificio concreto. No imponer la misma cubierta a toda la ciudad |
| Alfarería | [T06, actividad 1992, p. 303 y fig. 1](https://www.juntadeandalucia.es/cultura/tabula/bitstream/20.500.11947/8368/1/AAA_1992_035_barcelo_malaga.pdf): sector 3/4 de la primera mitad del VI, con base de torno y útiles | Puede fundamentar una escena propia del siglo VI; no introducirla como contemporánea de 650 a. C. El texto no basta para reconstruir el mecanismo completo del torno |
| Acceso al agua | [UMA 2025, hallazgos al norte](https://www.uma.es/sala-de-prensa/noticias/la-iv-campana-de-la-uma-en-el-cerro-del-villar-confirma-la-importancia-de-la-produccion-alfarera-del-asentamiento-en-epoca-punica/): escalones y posible zona de atraque; edificios con fases del VII y posibles plantas superiores | No autoriza un muelle de madera, ni un tipo de barco, ni reconstruir todas las casas con una sola planta |
| Almacenamiento | [UMA 2026, estructura arquitectónica](https://www.uma.es/sala-de-prensa/noticias/la-v-campana-del-cerro-del-villar-finaliza-esta-semana-con-hallazgos-ineditos-y-tan-solo-un-10-de-la-superficie-desenterrada/): habitación incendiada con ánforas y madera interpretada como estanterías | Hay indicio de estanterías, pero falta su forma, dimensiones y asociación precisa para dibujarlas. No confundir existencia de evidencia con apariencia conocida |
| Plantas y árboles | [T03, estudio de materiales de 1987, análisis polínico](https://www.juntadeandalucia.es/cultura/tabula/handle/20.500.11947/8722); T05, p. 348 | Separar polen regional, restos de combustible y ubicación de vegetación viva. No justifican palmeras decorativas o una arboleda concreta dentro de la isla |
| Avenidas | T08, discusión sedimentaria; T09, conclusiones p. 19, actualización de la interpretación de un evento | Distinguir depósitos, fases e interpretaciones. No representar como hecho demostrado una ola, fecha, velocidad, altura de agua o destrucción total |
| Telar | No se ha contrastado aquí una pieza local, contexto, cronología y restitución del mecanismo | Omitirlo de las nuevas escenas. Esto no demuestra que nunca hubiera actividad textil |

Las cotas actuales, el espesor de rellenos modernos, la altura conservada de muros, la superficie de ocupación y el nivel del agua son magnitudes distintas. Las estimaciones históricas de superficie y altura no deben promediarse ni convertirse en una malla exacta. El estudio de 1987 describe alteraciones agrícolas y del ferrocarril; el MDT actual no recupera automáticamente el paleorrelieve.

## Cobertura documental real

| Referencias del índice | Estado de esta revisión |
|---|---|
| T01 | Localizada y consultada selectivamente; modelo antiguo, no contorno validado |
| T02–T04 | Pasajes técnicos consultados; pendiente cotejo visual integral de planos, secciones y materiales |
| T05 | Texto del informe breve consultado; fotografías y láminas no cotejadas visualmente |
| T06 | Secciones iniciales consultadas; análisis completo y perfiles pendientes |
| T07 | Texto y bibliografía consultados; la página 16 del PDF descargado contiene el pie de la figura 1, sin el mapa. No dar esa figura por vista |
| T08 | Pasajes relevantes consultados; cotejo gráfico pendiente |
| T09 | Texto arquitectónico y figuras 2 y 8 cotejados visualmente. Sin digitalización ni georreferenciación de sus geometrías |
| U01–U05, U07 | Inventariadas como comunicaciones de campañas; no equivalen a memorias técnicas ni se da por hecha una nueva lectura integral |
| U06, U08 | Balances oficiales 2025 y 2026 leídos y usados para revisar elementos de las escenas |
| U09 | Capítulo CEDMA localizado bibliográficamente; texto íntegro pendiente |
| J01–J02 | Protección y convenio: contexto administrativo, no geometría antigua |
| C01 | PDF recuperado. Capítulo de Schloen y López-Ruiz, pp. 11–15 impresas / 12–16 del PDF, leído. Figuras 1–6 cotejadas visualmente; figura 7 pendiente de inspección visual |
| C02, A01 | Comunicación institucional y convocatoria; no sustituyen documentación gráfica de excavación |
| B01 | Monografía de 1999 localizada; lectura integral y anexos pendientes |
| R01 | Repositorio, no un documento. No se ha demostrado cobertura completa |
| P01–P03 | Prensa como pista; no base para fijar dimensiones u orillas. Acceso íntegro limitado en parte |
| S01–S02 | Canales sociales; cobertura incompleta, no archivo técnico exhaustivo |
| V01–V03 | RTVE y Canal Sur sin visionado directo completo; la transcripción secundaria no verifica las imágenes |

Fuentes adicionales consultadas: [UPF, proyecto](https://www.upf.edu/es/web/larq/projecte-cerro-del-villar); [póster alfarero UPF](https://www.upf.edu/documents/163262092/163629847/poster2.pdf/76493985-c662-23e3-2cda-f645ec5f521a); [PGI Junta, resumen 2023](https://www.juntadeandalucia.es/sites/default/files/inline-files/2023/12/Cerro%20del%20Villar%20naturaleza%20y%20temporalidad%20del.pdf); [ficha municipal 019](https://urbanismo.malaga.eu/pgouai/catalogos/arq/Ficha%20019%20Yacimiento%20Cerro%20del%20Villar.pdf). Lectura de texto no equivale a comprobación visual de figuras.

## Reglas para las nuevas imágenes y el vídeo

1. Cada escena necesita sector, fase cronológica, fuente, página/figura y lista de elementos visibles. Una actividad documentada no autoriza todos los objetos necesarios para escenificarla.
2. Separar lo medido, lo inferido por los investigadores y lo desconocido. Los desconocidos se omiten o se muestran incompletos; no se rellenan con objetos plausibles.
3. Construir la geometría sobre planos medidos y comprobar escala y orientación. No estimar metros mirando personas generadas. El contorno insular exige una reconstrucción paleogeográfica contrastada y su incertidumbre.
4. Escoger una fase concreta, no todo «lo fenicio». El rótulo «650 a. C.» no debe dar una precisión que las fuentes no aportan; usar el intervalo documentado cuando corresponda.
5. Un modelo de imagen o vídeo puede alterar puertas, calles, cerámicas y costa aunque el prompt diga «fiel». Su resultado se coteja contra la geometría, no se usa como evidencia.
6. Para un vuelo continuo, utilizar la misma escena 3D controlada. Revisar inicio, mitad y final de cada plano, y continuidad entre ellos. Mantener escala vertical real; no heredar el ×6 del visor moderno.
7. Las avenidas requieren un apartado separado con sus fuentes. Sin paleotopografía y condiciones hidráulicas no se presentará una simulación física ni se animará una destrucción precisa como suceso comprobado.
8. «Fiel a lo documentado» no significa reproducción completa demostrada. La incertidumbre debe afectar a lo que se dibuja, no quedar escondida únicamente en un pie de foto.

## Avance del cotejo gráfico

Se añade [evidencias.html](evidencias.html), un cuaderno navegable con enlaces a las páginas originales y decisiones de producción. Sus datos están en [evidencias-verificadas.json](evidencias-verificadas.json); no sustituye ni marca como leídas las 33 entradas del índice anterior.

- **Chicago:** la figura 4 muestra el sector excavado con escala; la 5, cerámica fragmentada en posición de hallazgo. La figura 6 se identifica expresamente como reconstrucción artística. No convierte cada detalle dibujado en un hallazgo. El informe también documenta escaneos 3D de materiales durante 2025; su disponibilidad pública queda por comprobar.
- **Plano actualizado:** T09, figura 8, relaciona los sectores 8 y 13. Es la referencia de enlace que faltaba; no resuelve por sí sola todas las fases y alturas.
- **Paleogeografía:** comprobadas las figuras 3 y 8 de García Alfonso (2017), pp. 354 y 366 impresas. La segunda reproduce un plano de Delgado (2008), anterior a la corrección de sectores de T09. No usarlo como plano actualizado sin contraste. [PDF municipal original](https://www.mazarron.es/export/sites/mazarron/es/ayuntamiento/.content/documentos/LIBRO-MAZARRON_LR.pdf).
- **Edificio 2:** localizada la publicación de 2014, pp. 900–905, en el [registro UAB](https://portalrecerca.uab.cat/es/publications/arquitectura-dom%C3%A9stica-en-en-cerro-del-villar-uso-y-funci%C3%B3n-del-e/). El texto de autor accesible en Academia tiene paginación y edición distintas. Sus siete espacios y materiales hacen de esta vivienda una candidata para la escena doméstica, pero todavía falta cotejar su planta y la versión final. No se ha aprobado una restitución.

Corrección bibliográfica: T07 cita **García Alfonso (2012), «La arqueología fenicia en la provincia de Málaga en los albores del siglo XXI. Breve balance de una década (2001–2010)», pp. 25–48**. No es el mismo capítulo que *Varar y comerciar en la marisma…*, pp. 137–170, relacionado pero citado antes sin suficiente distinción.

## Trabajo pendiente necesario

- Digitalizar y contrastar las figuras ya recuperadas de T09 y Chicago; resolver por fases la posición y geometría de los sectores 8/13. No repetir la búsqueda de estos PDF como si siguieran inaccesibles.
- Consultar el libro de 1999, el capítulo de 2024, los informes adicionales citados por T07 y la bibliografía paleogeográfica. Registrar las revisiones de interpretaciones antiguas.
- Obtener un plano paleogeográfico georreferenciable para la fase escogida, con puntos de control, escala, orientación e incertidumbre. Si no está publicado, solicitar la versión que el equipo pueda compartir.
- Cotejar la planta del edificio 2 y seleccionar perfiles cerámicos, fotografías, secciones y medidas de una estancia concreta. Consultar si pueden compartirse los escaneos 3D mencionados por Chicago. No comenzar con una ciudad completa cuya mayor parte no está reconstruida documentalmente.
- Ver directamente los tramos pertinentes de RTVE y Canal Sur; separar la voz del especialista de las recreaciones del programa.
- Solicitar con cortesía disponibilidad de cartografía y posibles revisiones del equipo, sin presuponer acceso a datos inéditos. No se ha enviado ninguna solicitud en esta revisión.

## Corrección técnica preparada

Las dos imágenes tienen 1672 × 941 píxeles. La web las mostraba con ancho reducido pero altura fija de 941 píxeles: 1180 × 941 en la cabecera y 1124 × 941 en la galería, según inspección del navegador. Esto las estira verticalmente. La corrección local añade `height:auto` a ambas reglas de imagen. No corrige errores dentro de la imagen generada.

La copia HTML local aún apunta al montaje antiguo, mientras el generador y la web apuntan a Gemini. No se ha ejecutado una regeneración ni se ha desplegado esta revisión. Se conserva el índice original y se añade esta auditoría sin marcar sus 33 entradas como íntegramente revisadas.
