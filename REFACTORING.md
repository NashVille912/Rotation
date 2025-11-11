# Refactorización del Código - Volleyball Rotation App

## 🎯 Objetivo de la Refactorización

Se ha refactorizado el código siguiendo las mejores prácticas de React para mejorar:

- **Legibilidad**: Separación clara de responsabilidades
- **Mantenibilidad**: Código más fácil de modificar y extender
- **Reusabilidad**: Componentes independientes y reutilizables
- **Testabilidad**: Lógica aislada en hooks y utilidades

## 📁 Nueva Estructura de Archivos

```
src/
├── components/
│   ├── GameHeader.tsx        # Encabezado con marcador y equipos
│   ├── Court.tsx              # Cancha con jugadores (lado izquierdo/derecho)
│   ├── Player.tsx             # Componente individual de jugador
│   ├── GameControls.tsx       # Botones de control (puntos, rotación, cambio)
│   └── VictoryModal.tsx       # Modal de victoria al finalizar partido
├── hooks/
│   └── useVolleyballGame.ts   # Lógica del juego (estado, rotaciones, puntos)
├── utils/
│   └── colorUtils.ts          # Funciones de manipulación de colores
└── pages/
    └── CourtPage.tsx          # Página principal (orquestación)
```

## 🧩 Componentes Creados

### 1. **GameHeader** (`components/GameHeader.tsx`)

**Responsabilidad**: Mostrar información del partido (equipos, scores, sets)

**Props**:

- `leftTeamName`, `leftTeamColor`, `leftTeamScore`, `leftTeamSets`
- `rightTeamName`, `rightTeamColor`, `rightTeamScore`, `rightTeamSets`
- `currentSet`, `totalSets`, `points`
- `leftTeamKey`, `rightTeamKey` (para animaciones)

### 2. **Player** (`components/Player.tsx`)

**Responsabilidad**: Renderizar un jugador individual con su número

**Props**:

- `number`: Número del jugador
- `position`: Posición (1-6)
- `isServer`: Si es el sacador
- `teamType`: 'home' | 'away'
- `style`: Estilos dinámicos (color del equipo)
- `onClick`: Callback para editar número

### 3. **Court** (`components/Court.tsx`)

**Responsabilidad**: Renderizar la cancha completa con los 6 jugadores

**Props**:

- `players`: Array de jugadores
- `teamType`: 'home' | 'away'
- `side`: 'left' | 'right'
- `hasServe`: Si el equipo tiene el saque
- `playerStyle`: Estilos para los jugadores
- `onPlayerClick`: Callback al hacer clic en un jugador

**Características**:

- Layout automático según el lado (izquierdo/derecho)
- Gestión de posiciones P1-P6 según reglas de volleyball

### 4. **GameControls** (`components/GameControls.tsx`)

**Responsabilidad**: Renderizar todos los botones de control

**Props**:

- `leftTeamKey`, `leftTeamName`, `leftTeamStyle`
- `rightTeamKey`, `rightTeamName`, `rightTeamStyle`
- `onLeftPoint`, `onRightPoint`: Callbacks para puntos
- `onLeftRotate`, `onRightRotate`: Callbacks para rotaciones
- `onCourtSwap`: Callback para cambio de cancha

**Layout**: [↻ Rotar] [Punto] [⇄] [Punto] [↻ Rotar]

### 5. **VictoryModal** (`components/VictoryModal.tsx`)

**Responsabilidad**: Mostrar modal de victoria al finalizar el partido

**Props**:

- `winner`: Nombre del equipo ganador
- `homeTeam`, `awayTeam`: Nombres de equipos
- `homeSetsWon`, `awaySetsWon`: Sets ganados
- `homeColor`, `awayColor`: Colores de equipos

## 🎣 Hooks Personalizados

### **useVolleyballGame** (`hooks/useVolleyballGame.ts`)

**Responsabilidad**: Gestionar toda la lógica del juego

**Estado que maneja**:

- Posiciones de jugadores (home y away)
- Marcador (homeScore, awayScore)
- Saque (homeHasServe)
- Estado del juego (gameOver, matchWinner)
- Intercambio manual (manualSwap)

**Funciones que expone**:

- `handlePointScored(team)`: Anotar punto y gestionar rotaciones
- `handleCourtSwap()`: Cambiar equipos de lado manualmente
- `handleManualRotation(team)`: Rotar equipo manualmente
- `handlePlayerClick(team, position)`: Editar número de jugador

**Lógica incluida**:

- Rotación automática al recuperar saque
- Detección de ganador de set (puntos + diferencia de 2)
- Detección de ganador de partido (sets)
- Validación de números de jugadores (1-99)

## 🎨 Utilidades

### **colorUtils** (`utils/colorUtils.ts`)

**Funciones puras para manipulación de colores**:

- `hexToRgb(hex)`: Convierte hex a objeto RGB
- `rgbToHex(r, g, b)`: Convierte RGB a hex
- `shade(hex, percent)`: Aclara/oscurece un color
- `gradientFor(color)`: Genera gradiente CSS
- `playerStyleFor(color)`: Genera estilos para jugadores
- `buttonStyleFor(color)`: Genera estilos para botones

## 🏗️ Arquitectura

### **Flujo de Datos (Unidireccional)**

```
CourtPage (Orquestador)
    ├── useVolleyballGame (Estado + Lógica)
    ├── GameHeader (Presentación)
    ├── Court × 2 (Presentación)
    │   └── Player × 6 (Presentación)
    ├── GameControls (Interacción)
    └── VictoryModal (Presentación)
```

### **Separación de Responsabilidades**

1. **Componentes de Presentación** (Components):

   - Solo reciben props
   - No tienen estado propio (stateless)
   - Emiten eventos vía callbacks
   - Fáciles de testear

2. **Lógica de Negocio** (Hooks):

   - Maneja todo el estado del juego
   - Implementa reglas de volleyball
   - Aislada y testeable

3. **Utilidades** (Utils):

   - Funciones puras
   - Sin efectos secundarios
   - Reutilizables

4. **Orquestador** (CourtPage):
   - Conecta todo
   - Pasa props a componentes
   - Usa el hook de lógica
   - Calcula qué equipo va en qué lado

## ✅ Mejoras Implementadas

### **Antes de la Refactorización**

❌ CourtPage.tsx: ~500 líneas monolíticas
❌ Lógica mezclada con presentación
❌ Funciones helper dentro del componente
❌ JSX repetitivo y difícil de seguir
❌ Difícil de testear

### **Después de la Refactorización**

✅ CourtPage.tsx: ~165 líneas (67% reducción)
✅ 5 componentes reutilizables
✅ 1 hook personalizado con lógica de negocio
✅ 1 archivo de utilidades
✅ Código modular y testeable
✅ Fácil de extender y mantener

## 🧪 Beneficios para Testing

```typescript
// Testear lógica de negocio (hook)
test('should rotate team when recovering serve', () => {
  const { result } = renderHook(() => useVolleyballGame(...));
  act(() => result.current.handlePointScored('home'));
  expect(result.current.homePlayers[0].position).toBe(6);
});

// Testear componente de presentación
test('Player should display number', () => {
  render(<Player number={5} position={1} ... />);
  expect(screen.getByText('5')).toBeInTheDocument();
});

// Testear utilidades
test('shade should darken color', () => {
  expect(shade('#ffffff', -0.5)).toBe('#808080');
});
```

## 📚 Buenas Prácticas Aplicadas

1. **Single Responsibility Principle**: Cada componente tiene una única responsabilidad
2. **DRY (Don't Repeat Yourself)**: Código reutilizable en componentes y funciones
3. **Separation of Concerns**: Lógica separada de presentación
4. **Composition over Inheritance**: Componentes pequeños que se componen
5. **Props Drilling Prevention**: Hook centraliza el estado
6. **Pure Functions**: Utilidades sin efectos secundarios
7. **TypeScript Strict**: Tipado fuerte en toda la aplicación

## 🚀 Cómo Extender la Aplicación

### Agregar nueva funcionalidad (ej: Timeouts)

```typescript
// 1. Agregar estado al hook
const [homeTimeouts, setHomeTimeouts] = useState(2);

// 2. Agregar función al hook
const handleTimeout = (team: "home" | "away") => {
  // lógica...
};

// 3. Exponer desde el hook
return { ...otherState, homeTimeouts, handleTimeout };

// 4. Crear componente si es necesario
<TimeoutButton onClick={handleTimeout} remaining={homeTimeouts} />;
```

## 📖 Próximos Pasos Sugeridos

- [ ] Agregar tests unitarios para componentes
- [ ] Agregar tests para el hook useVolleyballGame
- [ ] Implementar Context API si se agregan más niveles de componentes
- [ ] Agregar Storybook para documentar componentes
- [ ] Implementar lazy loading para componentes grandes
- [ ] Agregar error boundaries
- [ ] Implementar persistencia de datos (localStorage)

---

**Fecha de Refactorización**: Noviembre 2025
**Versión**: 2.0
**Estado**: ✅ Completo y funcional
