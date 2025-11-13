# Rotation Mobile (Expo / React Native)

Versión móvil (Expo) de la app de rotaciones de Vóley. Esta implementación porta la lógica del proyecto web React a componentes nativos y file-based routing con Expo Router.

## Funcionalidades Portadas

| Módulo                                          | Estado | Notas                                                                         |
| ----------------------------------------------- | ------ | ----------------------------------------------------------------------------- |
| Lógica de rotación / sets (`useVolleyballGame`) | ✅     | Misma lógica; reemplazo de `prompt` por API `setPlayerNumber` pendiente de UI |
| Court y layout jugadores                        | ✅     | Distribución posiciones: 5-6-1 / 4-3-2 y espejo en lado derecho               |
| Controles (puntos / rotar / swap cancha)        | ✅     | Mismos handlers que web                                                       |
| Header (marcador y sets)                        | ✅     | Simplificado                                                                  |
| Transición de set                               | ✅     | Overlay simple, se puede animar más adelante                                  |
| Modal de victoria                               | ✅     | Usa `Modal` React Native                                                      |
| Cambio de número jugador                        | ⏳     | Falta interfaz (actualmente placeholder en `onPlayerPress`)                   |

## Estructura Relevante

```
app/(tabs)/rotation.tsx         // Pantalla principal de juego
hooks/useVolleyballGame.ts      // Hook portado
components/rotation/*           // Componentes RN específicos
utils/colorUtils.ts             // Helpers de color adaptados
```

## Requisitos Previos

- Node 18+
- Expo CLI (opcional) o usar `npx expo`
- Dispositivo físico con Expo Go o emuladores configurados

## Instalación

```bash
npm install
```

## Ejecutar

```bash
npm run start
```

Luego abre:

- iOS: pulsa `i` en la terminal (simulador) o escanea el QR con la cámara.
- Android: pulsa `a` (emulador) o escanea el QR con Expo Go.
- Web: pulsa `w`.

## Uso Rápido

1. Ve a la pestaña "Rotation" en la barra inferior.
2. Pulsa "Punto" para cada equipo para ver: incremento de score, rotación si corresponde, lógica de sets.
3. Usa ↻ para rotación manual.
4. Usa ⇄ para swap de cancha manual (además se alterna automáticamente cada set par, replicando lógica web).
5. Al finalizar el set aparece overlay de transición durante ~2s.
6. Al ganar el partido aparece modal con botón "Nuevo Partido" que reinicia estado.

## Cómo Cambiar Números de Jugador (pendiente)

La función `setPlayerNumber(team, position, newNumber)` está disponible en el hook. Próximo paso: mostrar un pequeño input modal al tocar un jugador.

Ejemplo de integración futura:

```tsx
// onPlayerPress
onPlayerPress={(pos) => setPlayerNumber(leftTeamKey, pos, 12)}
```

## Próximas Mejoras

1. UI para edición de número (ActionSheet / Modal).
2. Gradientes usando `expo-linear-gradient` para emular estilo web.
3. Animaciones (Reanimated) para transición de set y entrada/salida jugadores.
4. Persistencia: guardar último estado del partido (AsyncStorage) para continuar tras cerrar la app.
5. Internacionalización (i18n) si se requiere multi-idioma.

## Scripts

```bash
npm run start       # Inicia Metro/Expo
npm run ios         # Inicia en iOS
npm run android     # Inicia en Android
npm run web         # Inicia versión web
```

## Lógica Clave Resumida

Rotación: posición 1 -> 6, resto -1 (cíclico). Se rota sólo cuando equipo que anota no tenía el saque.

Ganador de set: alcanzar `points` con diferencia >= 2.

Ganador de partido: mejor de `sets` (2 de 3, 3 de 5).

## Licencia

Uso interno del proyecto. Adaptar según necesidades si se publica.
